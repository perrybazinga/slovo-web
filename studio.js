const studio = (() => {
  const modal = document.createElement('dialog');
  modal.className = 'scene-modal';
  modal.setAttribute('aria-label', 'Практика английского');
  document.body.append(modal);
  let state = {};
  try {
    state = JSON.parse(learnerStore.getItem('slovo.scene.1')) || {};
  } catch {}
  const esc = (s) => escapeHTML(s);
  const shuffle = (a) => {
    const arr = [...a];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[.!?,:;…«»“”"]/g, '')
      .trim()
      .replace(/\s+/g, ' ');
  function sound(line, slow = false) {
    return `<button type="button" class="voice-key" data-voice="${esc(line)}" data-slow="${slow}" aria-label="${slow ? 'Медленнее' : 'Прослушать'}" title="${slow ? 'Медленнее' : 'Прослушать'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14"/></svg>${slow ? '0,7×' : ''}</button>`;
  }
  function phrase(line) {
    return line
      .split(/([a-zA-Z]+(?:['’–-][a-zA-Z]+)*)/g)
      .map((w, i) =>
        i % 2
          ? `<button class="fc-word" data-voice="${esc(w)}" title="Прослушать слово">${esc(w)}</button>`
          : esc(w),
      )
      .join('');
  }
  function shelf() {
    return `<section class="film-club"><div class="fc-title"><h2>Английский в историях</h2><span>5 заданий в каждой истории</span></div><div class="tickets">${episodes.map(({ lesson: l, title, photo, tasks }) => `<button class="ticket" data-episode="${l.id}"><span class="fc-photo" style="--x:${(photo % 3) * 50}%;--y:${Math.floor(photo / 3) * 100}%"><b>${l.level}</b></span><strong>${title}</strong><small>${l.title}</small><span class="fc-foot" data-score="${l.id}">${label(l.id, tasks.length)}</span></button>`).join('')}</div></section>`;
  }
  function label(id, n) {
    const s = state[id];
    return s?.miss?.length
      ? 'Повторить ошибки · ' + s.miss.length + ' →'
      : s?.best === n
        ? '✓ ' + n + '/' + n + ' · Ещё раз'
        : s?.best != null
          ? 'Рекорд ' + s.best + '/' + n + ' →'
          : 'Начать →';
  }
  function finished(id) {
    return !!grammarProgress[id] || state['build-' + id]?.best != null || grammarMemory.finished(id);
  }
  function grammarLink(l) {
    const ep = episodes.find((e) => e.lesson === l);
    return `<div class="fc-links"><button class="secondary" data-build="${l.id}">Практика · <span data-score="build-${l.id}">${label('build-' + l.id, 1 + l.examples.length + (cinemaExamples[l.id]?.length || 0))}</span></button>${ep ? `<button class="secondary" data-episode="${l.id}">История «${ep.title}» →</button>` : ''}</div>`;
  }
  let tasks,
    lesson,
    key,
    title,
    queue,
    wrong,
    step,
    selected,
    bank,
    choices,
    retry;
  function open(l, episode) {
    lesson = l;
    key = episode ? l.id : 'build-' + l.id;
    title = episode?.title || l.title;
    tasks =
      episode?.tasks ||
      [...l.examples, ...(cinemaExamples[l.id] || [])].map(([en, ru], i) => ({
        type: i % 2 ? 'Соберите на слух' : 'Соберите фразу',
        order: true,
        prompt: i % 2 ? 'Прослушайте и восстановите реплику' : ru,
        audio: i % 2 ? en : null,
        answer: en,
        note: i % 2 ? ru : l.pattern,
      }));
    if (!episode) tasks.push(editingTask(l));
    modal.showModal();
    run(state[key]?.miss?.filter((i) => Number.isInteger(i) && tasks[i]));
  }
  function run(ids) {
    retry = !!ids?.length;
    queue = retry ? [...ids] : tasks.map((_, i) => i);
    wrong = [];
    step = 0;
    paint();
  }
  function save(miss, score) {
    const old = state[key] || {};
    state[key] = {
      miss,
      best: score == null ? old.best : Math.max(old.best || 0, score),
    };
    try {
      learnerStore.setItem('slovo.scene.1', JSON.stringify(state));
    } catch {
      modal.insertAdjacentHTML(
        'beforeend',
        '<small>Результат сохранён только до перезагрузки.</small>',
      );
    }
    const foot = document.querySelector('[data-score="' + key + '"]');
    if (foot) foot.textContent = label(key, tasks.length);
  }
  function paint() {
    window.speechSynthesis?.cancel();
    const t = tasks[queue[step]];
    modal.innerHTML = `<div class="fc-bar"><span>${lesson.level} · ${esc(title)}</span><button data-act="exit" aria-label="Закрыть">×</button></div><div class="fc-track">${queue.map((id, i) => `<i class="${i >= step ? '' : wrong.includes(id) ? 'miss' : 'pass'}"></i>`).join('')}</div><div class="fc-body"></div>`;
    const body = modal.querySelector('.fc-body');
    if (!t) {
      body.innerHTML = `<div class="eyebrow">${retry ? 'ПОВТОРЕНИЕ' : 'ИТОГ'} · ${queue.length - wrong.length} ИЗ ${queue.length}</div><h2>${wrong.length ? 'Закрепим сложные места?' : retry ? 'Все ошибки исправлены!' : 'Отличная работа!'}</h2>${queue.map((id) => `<div class="fc-line">${wrong.includes(id) ? '↻' : '✓'} <span>${esc(sentence(tasks[id]))}</span>${sound(sentence(tasks[id]))}</div>`).join('')}<div class="fc-links"><button class="primary" data-act="${wrong.length ? 'repeat' : 'exit'}">${wrong.length ? 'Повторить ошибки · ' + wrong.length : 'Готово'}</button><button class="secondary" data-act="restart">С начала</button><button class="secondary" data-act="rule">${lesson.id.startsWith('editor-') ? 'Разобрать тему' : 'К правилу'}</button></div>`;
    } else {
      selected = [];
      choices = t.options ? shuffle(t.options) : [];
      body.innerHTML = `<div class="eyebrow">${retry ? 'ПОВТОР · ' : ''}${step + 1} / ${queue.length} · ${t.type}</div><h2>${esc(t.prompt)}</h2>${t.translation ? `<p>${esc(t.translation)}</p>` : ''}
${t.audio ? `<div class="fc-listen">${sound(t.audio)}${sound(t.audio, true)}<details><summary>Показать текст</summary>${esc(t.audio)}</details></div>` : t.type === 'Ответьте собеседнику' ? sound(t.prompt) : ''}
<div class="fc-question">${t.order ? '<div class="fc-tokens"></div>' : choices.length ? choices.map((o, i) => `<button class="fc-option" data-act="pick" data-i="${i}">${esc(o)}</button>`).join('') : '<form><input required aria-label="Пропущенное слово" placeholder="Ответ на английском" spellcheck="false" autocomplete="off"><button class="primary">Проверить</button></form>'}
<button class="fc-skip" data-act="skip">Не помню</button>${retry ? '<button class="fc-skip" data-act="restart">Все задания</button>' : ''}</div><p role="status" class="fc-status"></p>`;
      if (t.order) {
        const parts = t.answer.trim().split(/\s+/);
        bank = shuffle(parts);
        if (bank.join(' ') === t.answer) bank.push(bank.shift());
        tokens();
      }
    }
    modal.scrollTop = 0;
    modal
      .querySelector(
        'input,.fc-option,.fc-listen button,.fc-bank button,.primary',
      )
      ?.focus({ preventScroll: true });
  }
  function tokens() {
    const chip = (i, act) =>
      `<button data-act="${act}" data-i="${i}" ${act === 'add' && selected.includes(i) ? 'disabled' : ''}>${esc(bank[i])}</button>`;
    modal.querySelector('.fc-tokens').innerHTML =
      `<div class="fc-slots">${selected.map((i) => chip(i, 'remove')).join('') || 'Нажимайте на слова по порядку'}</div><div class="fc-bank">${bank.map((_, i) => chip(i, 'add')).join('')}</div><button class="primary" data-act="check" ${selected.length === bank.length ? '' : 'disabled'}>Проверить</button>`;
  }
  const sentence = (t) =>
    t.audio ||
    (t.prompt.includes('___') ? t.prompt.replace('___', t.answer) : t.answer);
  function answer(value) {
    window.speechSynthesis?.cancel();
    const id = queue[step],
      t = tasks[id];
    const ok = [t.answer, ...(t.aliases || [])].some(
      (a) => norm(a) === norm(value),
    );
    if (!ok) wrong.push(id);
    const last = step + 1 === queue.length;
    modal.querySelector('.fc-question').innerHTML =
      `<div class="fc-feedback ${ok ? 'pass' : 'miss'}" role="status"><b>${ok ? 'Верно!' : value ? 'Ваш ответ — ' + esc(value) : 'Запомним вместе'}</b><div>${esc(t.translation ? sentence(t) : t.answer)} ${sound(sentence(t))}</div>${esc(t.note)}</div><button class="primary" data-act="next">${last ? 'Результат' : 'Дальше'} →</button>`;
    modal.querySelectorAll('.fc-track i')[step].className = ok
      ? 'pass'
      : 'miss';
    save(
      retry ? [...wrong, ...queue.slice(step + 1)] : wrong,
      last && !retry ? queue.length - wrong.length : null,
    );
    modal.querySelector('[data-act=next]').focus();
  }
  modal.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = e.target.querySelector('input').value.trim();
    if (v) answer(v);
  });
  modal.addEventListener('close', () => window.speechSynthesis?.cancel());
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const { episode, build, voice, act, i } = b.dataset;
    if (voice)
      study.speak({ word: voice }, b.dataset.slow === 'true' ? 0.7 : 1);
    if (episode) {
      const ep = episodes.find((ep) => ep.lesson.id === episode);
      open(ep.lesson, ep);
    }
    if (b.dataset.editor) {
      const topics = grammarLessons.filter((l) => l.level === b.dataset.editor);
      open(
        { id: 'editor-' + b.dataset.editor, level: b.dataset.editor },
        {
          title: 'Редактор',
          tasks: topics.map((l) => ({ ...editingTask(l), lesson: l })),
        },
      );
    }
    if (build) open(grammarLessons.find((l) => l.id === build));
    if (!modal.contains(b)) return;
    switch (act) {
      case 'exit':
        modal.close();
        break;
      case 'rule':
        modal.close();
        showGrammarLesson(
          tasks[wrong[0] ?? queue[step] ?? queue[0]].lesson?.id || lesson.id,
        );
        break;
      case 'next':
        step++;
        paint();
        break;
      case 'repeat':
        run(wrong);
        break;
      case 'restart':
        run();
        break;
      case 'pick':
        answer(choices[i]);
        break;
      case 'skip':
        answer('');
        break;
      case 'check':
        answer(selected.map((j) => bank[j]).join(' '));
        break;
      case 'add':
      case 'remove':
        if (act === 'add') selected.push(+i);
        else selected = selected.filter((j) => j !== +i);
        tokens();
        modal
          .querySelector(
            '.fc-bank button:not(:disabled),[data-act=check]:enabled',
          )
          ?.focus();
        break;
    }
  });
  return { shelf, grammarLink, sound, phrase, finished, label };
})();
