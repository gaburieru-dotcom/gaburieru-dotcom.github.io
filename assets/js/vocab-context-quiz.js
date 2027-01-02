// Progressive enhancement: the full questions and answer details remain usable without JS.
(() => {
  'use strict';
  for (const root of document.querySelectorAll('[data-context-quiz]')) {
    const cards = Array.from(root.querySelectorAll('[data-cq-question]'));
    const progress = root.querySelector('[data-cq-progress]');
    const result = root.querySelector('[data-cq-result]');
    const score = root.querySelector('[data-cq-score]');
    const review = root.querySelector('[data-cq-review]');
    const perfect = root.querySelector('[data-cq-perfect]');
    const retry = root.querySelector('[data-cq-retry]');
    if (!cards.length || !progress || !result || !score || !review || !perfect || !retry) continue;
    const questions = cards.map(card => ({
      card,
      prompt: card.querySelector('[data-cq-prompt]'),
      staticChoices: card.querySelector('[data-cq-static]'),
      options: card.querySelector('[data-cq-options]'),
      buttons: Array.from(card.querySelectorAll('[data-cq-choice]')),
      feedback: card.querySelector('[data-cq-feedback]'),
      answer: card.querySelector('[data-cq-answer]'),
      next: card.querySelector('[data-cq-next]'),
      key: Number(card.dataset.key)
    }));
    if (questions.some(q => !q.prompt || !q.staticChoices || !q.options || !q.feedback ||
        !q.answer || !q.next || q.buttons.length !== 4 || !Number.isInteger(q.key) ||
        q.key < 0 || q.key > 3)) continue;

    let index = 0, answers = [];
    function updateProgress() {
      progress.textContent = `${answers.length} / ${questions.length} 問 回答済み`;
    }
    function showQuestion(focus) {
      questions.forEach((q, i) => { q.card.hidden = i !== index; });
      if (focus) questions[index].prompt.focus();
    }
    function reset(focus) {
      index = 0;
      answers = [];
      result.hidden = true;
      review.replaceChildren();
      progress.hidden = false;
      for (const q of questions) {
        q.staticChoices.hidden = true;
        q.options.hidden = false;
        q.feedback.textContent = '';
        q.answer.open = false;
        q.answer.hidden = true;
        q.next.hidden = true;
        for (const button of q.buttons) {
          button.disabled = false;
          button.classList.remove('ok', 'ng');
        }
      }
      updateProgress();
      showQuestion(focus);
    }
    function choose(q, i, selected) {
      if (i !== index || answers.length !== i) return;
      const correct = selected === q.key;
      answers.push({ selected, correct });
      q.buttons.forEach((button, j) => {
        button.disabled = true;
        if (j === q.key) button.classList.add('ok');
        if (j === selected && !correct) button.classList.add('ng');
      });
      q.feedback.textContent = correct
        ? '正解！ 日本語訳と理由を確認しましょう。'
        : `不正解。正解は ${q.buttons[q.key].textContent} です。`;
      q.answer.hidden = false;
      q.answer.open = true;
      q.next.hidden = false;
      updateProgress();
      q.feedback.focus();
    }
    function finish() {
      for (const q of questions) q.card.hidden = true;
      const numCorrect = answers.filter(a => a.correct).length;
      score.textContent = `${numCorrect} / ${questions.length} 問 正解`;
      perfect.hidden = numCorrect !== questions.length;
      questions.forEach((q, i) => {
        if (answers[i].correct) return;
        const li = document.createElement('li');
        const choice = document.createElement('p');
        choice.textContent = `あなたの答え：${q.buttons[answers[i].selected].textContent} ／ 正解：${q.buttons[q.key].textContent}`;
        li.append(choice);
        for (const p of q.answer.querySelectorAll('p')) li.append(p.cloneNode(true));
        review.append(li);
      });
      result.hidden = false;
      score.focus();
    }
    questions.forEach((q, i) => {
      q.buttons.forEach((button, j) => button.addEventListener('click', () => choose(q, i, j)));
      q.next.addEventListener('click', () => {
        if (i !== index || answers.length !== i + 1) return;
        index++;
        if (index === questions.length) finish();
        else showQuestion(true);
      });
    });
    retry.addEventListener('click', () => reset(true));
    reset(false);
  }
})();
