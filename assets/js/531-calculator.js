(() => {
  'use strict';
  const weeks = [
    { name:'第1週', percents:[65,75,85], reps:['5','5','5+'] },
    { name:'第2週', percents:[70,80,90], reps:['3','3','3+'] },
    { name:'第3週', percents:[75,85,95], reps:['5','3','1+'] },
    { name:'第4週', percents:[40,50,60], reps:['5','5','5'] }
  ];
  const clean = value => Number(value.toFixed(3));
  function calculate(value, mode, step) {
    if (!Number.isFinite(value) || value < 0.1 || value > 2000 || !['rm','tm'].includes(mode) || ![2.5,1,0.5,0.1].includes(step)) return null;
    const tm = mode === 'rm' ? value * 0.9 : value;
    const rows = weeks.map(week => ({name:week.name, sets:week.percents.map((percent,i) => ({percent, reps:week.reps[i], kg:clean(Math.round((tm * percent / 100 / step) + 1e-10) * step)}))}));
    return {tm:clean(tm),rows};
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = {calculate}; return; }
  const form = document.getElementById('weight-calc-form');
  if (!form) return;
  form.hidden=false;
  const mode = document.getElementById('weight-mode'), value = document.getElementById('weight-value'), step = document.getElementById('weight-step');
  const result = document.getElementById('weight-result'), message = document.getElementById('weight-message'), tmLabel = document.getElementById('weight-tm'), tbody = document.getElementById('weight-rows');
  function clear() {result.hidden=true;tbody.replaceChildren();tmLabel.textContent='';message.textContent='';}
  form.addEventListener('input',clear);
  form.addEventListener('reset',clear);
  form.addEventListener('submit',event => {
    event.preventDefault();clear();
    const run = calculate(value.value.trim()==='' ? NaN : Number(value.value),mode.value,Number(step.value));
    if (!run) {message.textContent='0.1〜2000kgの数値を入力してください。';value.focus();return;}
    if (run.rows.some(row => row.sets.some(set => set.kg <= 0))) {message.textContent='この重量に対して丸めの刻みが大きすぎます。より細かい刻みを選択してください。';step.focus();return;}
    tmLabel.textContent='計算基準 TM：'+run.tm+' kg'+(mode.value==='rm'?'（1RM × 90%）':'（直接入力）');
    for (const row of run.rows) {
      const tr=document.createElement('tr'),th=document.createElement('th');th.scope='row';th.textContent=row.name;tr.append(th);
      for (const set of row.sets) {
        const td=document.createElement('td'),weight=document.createElement('strong'),detail=document.createElement('span');
        weight.textContent=set.kg+' kg';detail.textContent=set.percent+'% × '+set.reps+'回';td.append(weight,detail);tr.append(td);
      }
      tbody.append(tr);
    }
    result.hidden=false;message.textContent='4週間の重量を計算しました。';
  });
})();
