(() => {
  const card = document.querySelector('.flash');
  const words = [['habit', '習慣'], ['focus', '集中する'], ['improve', '上達する']];
  const content = document.createElement('span');
  content.setAttribute('aria-live', 'polite');
  content.setAttribute('aria-atomic', 'true');
  content.append(card.querySelector('strong'), card.querySelector('.meaning'));
  card.querySelector('.next').before(content);
  let i = 0;
  card.hidden = false;
  card.addEventListener('click', () => {
    i = (i + 1) % words.length;
    card.querySelector('.serial').textContent = 'WORD　0' + (i + 1) + ' / 03';
    card.querySelector('strong').textContent = words[i][0];
    card.querySelector('.meaning').textContent = words[i][1];
  });
})();
