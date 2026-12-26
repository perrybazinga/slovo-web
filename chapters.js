// The folder strip stays scrollable on phones. A native picker exposes every chapter.
const chapters = (() => {
  slovoVoice.settings(document.querySelector('.voice-open'));
  const tabs = [...document.querySelectorAll('.top-categories [data-page]')];
  const picker = document.querySelector('#chapter-picker');
  for (const tab of tabs) {
    const name = [...tab.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    picker.add(new Option(name, tab.dataset.page));
  }
  picker.onchange = () => tabs.find(t => t.dataset.page === picker.value)?.click();
  function sync() {
    const tab = document.querySelector('.top-categories .active');
    if (!tab) return;
    picker.value = tab.dataset.page;
    const strip = tab.parentElement;
    const active = tab.getBoundingClientRect(), box = strip.getBoundingClientRect();
    if (active.right > box.right || active.left < box.left)
      strip.scrollLeft += active.left - box.left - (box.width - active.width)/2;
  }
  window.addEventListener('resize', sync);
  document.fonts.ready.then(sync);
  const completed = level => grammarLessons.filter(l => l.level === level && studio.finished(l.id)).length;
  function grammarIndex() {
    const current = grammarLevels.find(l => l.id === grammarLevel);
    const lessons = grammarLessons.filter(l => l.level === grammarLevel);
    const next = lessons.find(l => !studio.finished(l.id));
    const total = lessons.length, n = completed(grammarLevel);
    return `<section class="chapters">
      ${heading('ГРАММАТИКА · ' + grammarLessons.length + ' ТЕМ','Грамматика по шагам','Выберите уровень или найдите правило по названию и примеру.')}
      <div class="grammar-levels" aria-label="Уровни грамматики">${grammarLevels.map(level => {
        const done = completed(level.id), count = grammarLessons.filter(l => l.level === level.id).length;
        return `<button class="level-button ${level.id === grammarLevel ? 'active' : ''}" data-grammar-level="${level.id}" aria-pressed="${level.id === grammarLevel}">
          <strong>${level.id}</strong><span>${level.name}</span><small>${done} / ${count}</small>
          <progress value="${done}" max="${count}" aria-label="Пройдено тем ${level.id}"></progress></button>`;
      }).join('')}</div>
      ${grammarMemory.directory()}
      <div class="chapter-layout">
        <div class="chapter-side">
          <div class="chapter-route"><small>МОЙ МАРШРУТ · ${current.id}</small>
            <h2>${current.name}</h2><p>${current.description}</p>
            <strong>${Math.round(100*n/total)}% · пройдено ${n} из ${total}</strong>
            ${next ? `<button class="primary" data-next-topic="${next.id}">${n ? 'Продолжить' : 'Начать'} · ${escapeHTML(next.title)} →</button>` : '<p>Все темы уровня пройдены.</p>'}
            <button class="secondary" data-editor="${current.id}">Исправить ошибки в тексте · <span data-score="editor-${current.id}">${studio.label('editor-'+current.id,total)}</span></button>
          </div>${grammarMemory.bar()}
          <p class="notice">Чтобы пройти тему, самостоятельно заполните оба пропуска, завершите тренировку или соберите все фразы. Уровни служат ориентиром.</p>
        </div>
        <div class="grammar-list">${lessons.map((t,i) => {
          const done = studio.finished(t.id);
          return `<button class="grammar-row" data-grammar-open="${t.id}">
            <span class="grammar-number">${done ? '✓' : String(i+1).padStart(2,'0')}</span>
            <span class="grammar-row-main"><strong>${escapeHTML(t.title)}</strong><small>${escapeHTML(t.explanation)}</small></span>
            <span class="grammar-row-status">${done ? '✓ ПРОЙДЕНО' : 'ИЗУЧИТЬ'} <b>↗</b></span></button>`;
        }).join('')}</div>
      </div>
      <p class="notice grammar-source">Материалы для самостоятельной работы по мотивам
        <a href="https://www.teachingenglish.org.uk/sites/teacheng/files/pub-british-council-eaquals-core-inventoryv2.pdf" target="_blank" rel="noopener noreferrer">British Council и EAQUALS</a>,
        <a href="https://grammarway.com/ru/" target="_blank" rel="noopener noreferrer">GrammarWay</a> и
        <a href="https://dictionary.cambridge.org/grammar/british-grammar/" target="_blank" rel="noopener noreferrer">Cambridge Grammar</a>.</p>
    </section>`;
  }
  document.addEventListener('click', e => {
    const next = e.target.closest('[data-next-topic]');
    if (next) showGrammarLesson(next.dataset.nextTopic);
  });
  return {sync, grammarIndex};
})();
