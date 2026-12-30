// Render the same topic data used by the browser's search and practice controls.
const fs = require('node:fs');
const path = require('node:path');
const {topics, topicList, articleHtml, escapeHtml} = require('../assets/js/grammar.js');
const root = process.argv[2];
const hub = path.join(root, 'english-grammar.html');
const template = fs.readFileSync(hub, 'utf8');
const sitemap = path.join(root, 'sitemap.xml');
const entries = [];
fs.mkdirSync(path.join(root, 'grammar'), {recursive: true});

function render(shell, id, body) {
  return shell.replace('data-topic=""', 'data-topic="' + id + '"')
    .replace('class="topic-list"></ul>', () => 'class="topic-list">' + topicList(id) + '</ul>')
    .replace('aria-live="polite"></article>', () => 'aria-live="polite">' + body + '</article>');
}

const groups = new Map();
for (const [id, topic] of Object.entries(topics)) {
  if (!/^[a-z0-9-]+$/.test(id)) throw Error(id);
  const url = 'https://sbmgtech.com/grammar/' + id + '.html';
  const body = articleHtml(id);
  for (const [, target] of body.matchAll(/href="\/grammar\/([^"]+)\.html"/g)) {
    if (!Object.hasOwn(topics, target)) throw Error(id + ' links to ' + target);
  }
  const shell = template
    .replace(/(href|src)="(?!https?:|\/|#)/g, '$1="/')
    .replace('https://sbmgtech.com/english-grammar.html', url)
    .replace(/<title>.*?<\/title>/, '<title>' + escapeHtml(topic.title) + 'の使い方と例文 | 英文法Wiki | 暗記無双</title>')
    .replace(/name="description" content="[^"]*"/, 'name="description" content="' + escapeHtml(topic.lead.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1')) + '"')
    .replace(/<section class="grammar-hero">.*?<input/, '<section class="grammar-hero"><a class="wiki-link" href="/english-grammar.html">← 英文法一覧</a><a class="wiki-link" href="/vocab-lists.html">英単語一覧</a><input');
  fs.writeFileSync(path.join(root, 'grammar', id + '.html'), render(shell, id, body));
  entries.push('  <url><loc>' + url + '</loc></url>');
  if (!groups.has(topic.category)) groups.set(topic.category, []);
  groups.get(topic.category).push('<a href="/grammar/' + id + '.html">' + escapeHtml(topic.title) + '</a>');
}
const overview = Array.from(groups, ([category, links]) =>
  '<h2>' + escapeHtml(category) + '</h2><div class="related">' + links.join('') + '</div>').join('\n');
fs.writeFileSync(hub, render(template, '', overview));
fs.writeFileSync(sitemap, fs.readFileSync(sitemap, 'utf8')
  .replace('</urlset>', entries.join('\n') + '\n</urlset>'));
console.log('Rendered ' + entries.length + ' grammar pages');
