const grammarMemory = (() => {
  const esc = s => escapeHTML(String(s));
  const sources = {
    'this-that':'this-that-these-and-those', 'too-enough':'too-enough',
    causative:'have-something-done', 'word-order':'word-order-structures',
    'present-simple':'present-simple-i-work', 'perfect-continuous':'present-perfect-simple-or-present-perfect-continuous',
    conditionals:'conditionals-if', 'zero-first':'conditionals-if', 'mixed-conditionals':'conditionals-if',
    passive:'passive-forms', 'advanced-passive':'passive-forms', relative:'relative-clauses-defining-and-non-defining',
    cleft:'cleft-sentences', 'used-to':'used-to',
    articles:'/a1-a2-grammar/articles-a-an-the', 'present-continuous':'/english-grammar-reference/present-continuous',
    'past-simple':'/a1-a2/past-continuous-past-simple', 'past-continuous':'/a1-a2/past-continuous-past-simple',
    comparison:'/a1-a2/comparative-adjectives', 'past-perfect':'/english-grammar-reference/past-perfect',
    'future-perfect':'/b1-b2/future-continuous-future-perfect', reported:'/b1-b2/reported-speech-statements',
    gerunds:'/b1-b2/verbs-followed-ing-or-infinitive-change-meaning', wish:'/b1-b2/wishes-wish-if-only',
    inversion:'/c1/inversion-after-negative-adverbials', participle:'/c1/participle-clauses'
  };
  function source(id) {
    const slug = sources[id];
    if (!slug) return '';
    const british = slug.startsWith('/');
    const base = british ? 'https://learnenglish.britishcouncil.org/free-resources/grammar' : 'https://dictionary.cambridge.org/grammar/british-grammar/';
    return `<a href="${base + slug}" target="_blank" rel="noopener noreferrer">${british ? 'British Council' : 'Cambridge Grammar'} ↗</a>`;
  }
  const key = 'slovo-grammar-recall-v1';
  let history;
  try { history = JSON.parse(localStorage.getItem(key)); } catch {}
  if (!history || typeof history !== 'object' || Array.isArray(history)) history = {};
  const tasks = new Map();
  for (const lesson of grammarLessons) {
    const id = lesson.id;
    if (!memoryCards[id]) continue;
    const [, , ...lines] = memoryCards[id];
    for (let i = 0; i < 2; i++) {
      const [line, cue] = lines[2*i].split(' (');
      const [before, answer, after] = line.split(/\[([^\]]+)\]/);
      const code = id + ':' + i;
      tasks.set(code, {code, lesson, before, answer, after, cue:cue?.slice(0,-1),
        en: before + answer + after, ru:lines[2*i+1]});
    }
    lesson.questions.forEach((q,i) => {
      const code = id + ':q' + i;
      tasks.set(code, {...q, lesson, code});
    });
  }
  const sets = contrasts.map(([title, feedback, first, ru1, second, ru2]) => {
    const options = [first, second].map(line => line.match(/\[(.*?)\]/)[1]).sort();
    const id = 'pair-' + options.join('-');
    const examples = [first, second].map((line,i) => {
      const [before,answer,after] = line.split(/\[([^\]]+)\]/);
      const code = id + ':' + i;
      const task = {code, lesson:{title,id}, answer, before, after, options, feedback,
        prompt:before+'___'+after, en:before+answer+after, ru:i ? ru2 : ru1};
      tasks.set(code,task);
      return task;
    });
    return {title,feedback,id,examples};
  });
  function contrastShelf() {
    return `<section class="contrast-shelf"><div class="mem-actions"><div><small>СЛОВА, КОТОРЫЕ ЛЕГКО ПЕРЕПУТАТЬ</small>
      <h3>Borrow или lend?</h3><p>18 пар · Выберите подходящее слово по смыслу.</p></div>
      <button class="primary" data-mem-start="contrast">Тренировка · 6 фраз →</button></div>
      <details><summary>Посмотреть все пары</summary><div class="contrast-list">${sets.map(({title,id,examples}) =>
        `<button data-mem-start="${id}"><strong>${examples.map(t=>t.answer).join(' / ')}</strong><br>${esc(title)}</button>`).join('')}</div></details></section>`;
  }
  function due() {
    return [...tasks.values()].filter(t => history[t.code]?.due <= Date.now())
      .sort((a,b) => history[a.code].due - history[b.code].due);
  }
  function record(code, ok) {
    const old = history[code];
    if (ok && old?.due > Date.now()) return;
    const step = ok ? Math.min((old?.step || 0) + 1, 4) : 0;
    history[code] = {step, solved:ok || !!old?.solved, due:ok ? Date.now() + [0,1,3,7,14][step]*86400000 : 0};
    try { localStorage.setItem(key, JSON.stringify(history)); }
    catch { flash('Не удалось сохранить повторение'); }
  }
  function quiz(q) {
    const code = q.lessonId + ':q' + q.index;
    if (!tasks.has(code)) return;
    const ok = tasks.get(code).answer === q.selected;
    if (!ok || history[code]) record(code, ok);
  }
  const pair = id => [tasks.get(id+':0'),tasks.get(id+':1')];
  function finished(id) {
    return pair(id).every(t => t && (history[t.code]?.solved || history[t.code]?.step > 0));
  }
  function saveButton(t) {
    const saved = words.some(w => w.word === t.en && w.translation === t.ru);
    return `<button class="mem-save" data-mem-save="${t.code}" ${saved ? 'disabled' : ''}>${saved ? '✓ В словаре' : '＋ В словарь'}</button>`;
  }
  function example(t) {
    return `<div class="mem-example"><strong lang="en">${esc(t.before)}<mark>${esc(t.answer)}</mark>${esc(t.after)}</strong>
      <span>${esc(t.ru)}</span><div>${studio.sound(t.en)}${studio.sound(t.en,true)}${saveButton(t)}</div>
      </div>`;
  }
  function note(id) {
    if (!memoryCards[id]) return '';
    const [title, body] = memoryCards[id];
    return `<section class="mem-note"><small>КАК ЗАПОМНИТЬ</small><h3>${esc(title)}</h3><p>${esc(body)}</p>
      <div class="mem-pair">${pair(id).map(example).join('')}</div>
      <div class="mem-actions"><button class="primary" data-mem-start="${id}">Разминка · 2 фразы →</button>${source(id)}</div></section>`;
  }
  function bar() {
    const n = due().length;
    const later = Object.values(history).filter(item => item.due > Date.now()).map(item => item.due);
    const date = later.length && new Date(Math.min(...later)).toLocaleDateString('ru-RU',{day:'numeric', month:'long'});
    return `<div class="mem-bar"><div><small>ГРАММАТИКА И СЛОВА · A1–C1</small><h3>${n ? 'К повторению · '+n : 'Вспомнить без подсказки'}</h3>
      <p>${n ? 'Сначала ошибки, затем знакомые фразы. До пяти заданий за раз.' : date ? 'Ближайшее повторение — '+date+'. Можно продолжить с новой темой.' : 'Впишите пропущенные слова в пяти коротких фразах.'}</p></div>
      <button class="primary" data-mem-start="${n ? 'due' : 'mix'}">${n ? 'Повторить' : 'Разминка · '+grammarLevel} →</button></div>`;
  }
  function directory() {
    return `<div class="mem-directory"><input type="search" aria-label="Найти правило на всех уровнях" placeholder="Поиск A1–C1 · wish, артикли…"><div class="mem-hits"></div></div>`;
  }
  document.addEventListener('input', e => {
    if (!e.target.matches('.mem-directory input')) return;
    const query = e.target.value.trim().toLowerCase();
    const matches = grammarLessons.filter(l => [l.title,l.level,l.explanation,l.pattern,...(memoryCards[l.id] || [])].join(' ').toLowerCase().includes(query));
    e.target.nextElementSibling.innerHTML = !query ? '' : matches.map(l =>
      `<button data-grammar-open="${l.id}"><b>${l.level}</b> ${esc(l.title)} ↗</button>`).join('') || '<p>Тем не найдено. Попробуйте другое слово.</p>';
  });
  const modal = document.createElement('dialog');
  modal.className = 'mem-dialog';
  modal.setAttribute('aria-labelledby','mem-title');
  document.body.append(modal);
  let queue, index, misses, answered, helped;
  const normalize = s => s.trim().replace(/[.!?]+$/, '').replace(/\s+/g,' ').toLowerCase().replace(/’/g,"'");
  function start(items) {
    if (!items.length) return;
    queue = items;
    index = 0;
    misses = [];
    if (!modal.open) modal.showModal();
    paint();
  }
  function paint() {
    helped = answered = false;
    const t = queue[index];
    const top = `<div class="mem-actions"><small>ПРАКТИКА · ${Math.min(index+1,queue.length)} / ${queue.length}</small><button data-mem-close aria-label="Закрыть">×</button></div>`;
    if (!t) {
      modal.innerHTML = top + `<h2 id="mem-title">Самостоятельно · ${index-misses.length} из ${index}</h2>
        <p>${misses.length ? 'Повторите фразы с ошибками и те, где понадобилась подсказка.' : 'Получилось! Фразы вернутся через 1, 3, 7 и затем каждые 14 дней.'}</p>
        <div class="mem-actions">${misses.length ? '<button class="primary" data-mem-retry>Повторить сложные · '+misses.length+'</button>' : ''}<button class="secondary" data-mem-close>Готово</button></div>`;
      modal.querySelector('.primary,.secondary').focus();
      return;
    }
    modal.innerHTML = top + `<h2 id="mem-title">${esc(t.lesson.title)}</h2>
      <progress value="${index}" max="${queue.length}" aria-label="Выполнено"></progress>
      <div class="mem-prompt">${t.options ? esc(t.prompt) : esc(t.before)+'<mark>___</mark>'+esc(t.after)}</div>
      ${t.options && t.ru ? '<p>'+esc(t.ru)+'</p>' : ''}
      ${t.options ? t.options.map((o,i)=>`<button class="secondary" data-mem-option="${i}">${esc(o)}</button>`).join(' ') :
        `<p>${esc(t.ru)}</p><form><label for="mem-answer">Впишите пропуск${t.cue ? ' · '+esc(t.cue) : ''}</label>
        <input id="mem-answer" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" required>
        <div class="mem-actions"><button class="primary">Проверить</button><button type="button" class="secondary" data-mem-hint>Подсказка</button></div></form>`}
      <div class="mem-feedback" aria-live="polite"></div>`;
    modal.querySelector('input,[data-mem-option]').focus();
    modal.scrollTop = 0;
  }
  function check(value) {
    if (!value.trim() || answered) return;
    answered = true;
    const t = queue[index];
    const ok = normalize(value) === normalize(t.answer);
    if (!ok || helped) misses.push(t);
    record(t.code, ok && !helped);
    modal.querySelectorAll('input, form button, [data-mem-option]').forEach(el => el.disabled = true);
    modal.querySelector('.mem-feedback').innerHTML = `<h3>${ok ? helped ? 'Верно с подсказкой' : 'Верно!' : 'Сравните с образцом'}</h3>
      ${!t.en ? '<p>Ваш ответ — '+esc(value)+'</p><strong>'+esc(t.answer)+'</strong>' : example(t)}
      <p>${esc(t.feedback || memoryCards[t.lesson.id][1])}</p>
      <button class="primary" data-mem-next>${index + 1 === queue.length ? 'Результат' : 'Следующая фраза'} →</button>`;
    modal.querySelector('[data-mem-next]').focus();
  }
  modal.addEventListener('submit', e => {
    e.preventDefault();
    check(modal.querySelector('input').value);
  });
  modal.addEventListener('close', () => {
    if (document.querySelector('.chapters')) {
      const current = document.querySelector('.mem-directory input').value;
      document.querySelector('.chapters').outerHTML = chapters.grammarIndex();
      const search = document.querySelector('.mem-directory input');
      search.value = current;
      if (current) search.dispatchEvent(new Event('input'));
    } else {
      document.querySelectorAll('.mem-bar').forEach(el => el.outerHTML = bar());
      const status = document.querySelector('[data-topic-status]');
      if (status && !grammarProgress[grammarLessonId] && finished(grammarLessonId))
        status.textContent = 'ПРАКТИКА ПРОЙДЕНА';
    }
    modal.innerHTML = '';
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.memSave) {
      const t = tasks.get(d.memSave);
      if (!words.some(w => w.word === t.en && w.translation === t.ru)) {
        words.push({word:t.en, translation:t.ru, context:t.en});
        saveWords();
      }
      document.querySelectorAll('[data-mem-save="'+t.code+'"]').forEach(el => el.outerHTML = saveButton(t));
    }
    if (d.memStart === 'due') start(due().slice(0,5));
    else if (d.memStart === 'contrast') {
      const items = sets.map(({examples}) => {
        const a = history[examples[0].code]?.due || 0;
        const b = history[examples[1].code]?.due || 0;
        return examples[a === b ? Math.floor(Math.random()*2) : Number(a > b)];
      });
      for (let i=items.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [items[i],items[j]]=[items[j],items[i]];
      }
      const priority = t => history[t.code]?.due ?? 1;
      start(items.sort((a,b)=>priority(a)-priority(b)).slice(0,6));
    }
    else if (d.memStart === 'mix') {
      const pool = grammarLessons.filter(l => l.level === grammarLevel && memoryCards[l.id]).flatMap(l => pair(l.id));
      start(pool.sort((a,b) => (history[a.code]?.due || 0) - (history[b.code]?.due || 0)).slice(0,5));
    } else if (d.memStart) start(pair(d.memStart));
    if ('memClose' in d) modal.close();
    if ('memRetry' in d) start(misses);
    if ('memNext' in d) { index++; paint(); }
    if ('memOption' in d) check(queue[index].options[d.memOption]);
    if ('memHint' in d) {
      helped = true;
      modal.querySelector('.mem-feedback').textContent = memoryCards[queue[index].lesson.id][1];
      modal.querySelector('input').focus();
    }
  });
  return {note, bar, directory, quiz, due, finished, contrastShelf};
})();
