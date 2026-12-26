// Activities share the vocabulary and audio controls of the thematic lessons.
const course = (() => {
  const material = {
    meeting: {
      groups: ['Вопрос', 'Рассказ о себе'],
      sort: [
        ['Where do you live?', 0],
        ['I’m from Leeds.', 1],
        ['What do you do?', 0],
        ['I work in a café.', 1],
      ],
      dialog: [
        'Hi, I’m Jo. What’s your name?',
        'I’m Alex. Nice to meet you, Jo.',
        'Nice to meet you too, Alex. Where are you from?',
        'I’m from Dublin.',
      ],
      gaps: [
        'Nice to ___ you, Sam.',
        'Where are you ___?',
        'In my ___ time, I play chess.',
        'What do you ___ for a living?',
      ],
      bank: ['meet', 'from', 'free', 'do'],
      recording:
        'Hi, I’m Sam. I’m from York, but I live in Leeds now. I teach music. In my free time, I play chess with my sister.',
      facts: [
        [
          'Sam lives in York now.',
          false,
          'Из Йорка Сэм родом, а живёт в Лидсе.',
        ],
        ['Sam teaches music.', true, 'I teach music — я преподаю музыку.'],
        ['Sam plays chess alone.', false, 'Сэм играет с сестрой.'],
      ],
      writing: [
        ['Where ___ you from?', 'are', 'В вопросе с you нужна форма are.'],
        [
          'What do you ___? — I’m a nurse.',
          'do',
          'Первое do помогает задать вопрос. Второе означает «заниматься».',
        ],
        ['I read in my ___ time.', 'free', 'Free time — свободное время.'],
      ],
    },
    work: {
      groups: ['Уточнить задачу', 'Предложить решение'],
      sort: [
        ['Let’s try a different file.', 1],
        ['Which report do you mean?', 0],
        ['We could use a backup.', 1],
        ['When is the deadline?', 0],
      ],
      dialog: [
        'Have you finished the report yet?',
        'Not yet. I can’t open the file.',
        'Try the backup copy instead.',
        'That worked! I’ll finish it now.',
      ],
      gaps: [
        'Could you ___ the task?',
        'The ___ is Friday at noon.',
        'The app is broken, but we have a temporary ___.',
        'Let’s ___ the numbers before we send them.',
      ],
      bank: ['clarify', 'deadline', 'workaround', 'check'],
      recording:
        'Our deadline was Thursday, but the client gave us one more day. Please send me the draft on Thursday morning. I’ll check the figures before our call on Friday.',
      facts: [
        ['The new deadline is Friday.', true, 'К четвергу добавили один день.'],
        [
          'The draft is due on Friday.',
          false,
          'Черновик нужен утром в четверг.',
        ],
        [
          'The call is on Friday.',
          true,
          'Our call on Friday — наш звонок в пятницу.',
        ],
      ],
      writing: [
        [
          'Could you ___ what you mean? (уточнить)',
          'clarify',
          'Could you clarify — вежливая просьба уточнить.',
        ],
        [
          'The ___ for the report is Monday. (срок сдачи)',
          'deadline',
          'Deadline for — срок сдачи чего-либо.',
        ],
        [
          'Let’s ___ the figures. (проверим)',
          'check',
          'После let’s ставим глагол без to.',
        ],
      ],
    },
    film: {
      groups: ['О фильме', 'Моя реакция'],
      sort: [
        ['The plot follows two sisters.', 0],
        ['I loved the ending.', 1],
        ['I didn’t expect that!', 1],
        ['The main character is a pilot.', 0],
      ],
      dialog: [
        'Which film did you see yesterday?',
        'I saw The Blue Door.',
        'Did you enjoy it?',
        'Yes, the plot kept me guessing!',
      ],
      gaps: [
        'The ___ is the sequence of events.',
        'My favourite ___ is the detective.',
        'I really ___ the film.',
        'I didn’t ___ that twist.',
      ],
      bank: ['plot', 'character', 'enjoyed', 'expect'],
      recording:
        'I watched a mystery last night. The plot was easy to follow, but the ending surprised me. My favourite character was the detective’s daughter, not the detective himself.',
      facts: [
        [
          'The story was hard to follow.',
          false,
          'Easy to follow — легко следить за сюжетом.',
        ],
        [
          'The ending was a surprise.',
          true,
          'The ending surprised me — концовка меня удивила.',
        ],
        [
          'The detective was the speaker’s favourite.',
          false,
          'Больше всего понравилась дочь детектива.',
        ],
      ],
      writing: [
        [
          'The ___ was hard to follow. (сюжет)',
          'plot',
          'Plot — последовательность событий.',
        ],
        [
          'I didn’t ___ that ending. (ожидать)',
          'expect',
          'После didn’t используется базовая форма.',
        ],
        [
          'I ___ it last night. (мне понравилось)',
          'enjoyed',
          'Last night указывает на прошлое. Enjoy → enjoyed.',
        ],
      ],
    },
    winter: {
      groups: ['Погода', 'Одежда'],
      sort: [
        ['wool gloves', 1],
        ['heavy snow', 0],
        ['a cold wind', 0],
        ['snow boots', 1],
      ],
      dialog: [
        'What’s the weather like outside?',
        'It’s freezing, and the paths are icy.',
        'Then I’ll wear my snow boots. Where are they?',
        'By the front door, next to your scarf.',
      ],
      gaps: [
        'It’s ___ outside today!',
        'Wrap a ___ around your neck.',
        'Put these ___ on your hands.',
        'My snow ___ keep my feet dry.',
      ],
      bank: ['freezing', 'scarf', 'gloves', 'boots'],
      recording:
        'It stopped snowing an hour ago, but it’s still freezing. I’ve got my scarf and my boots. Can you bring my gloves? They’re on the kitchen table.',
      facts: [
        ['It is snowing right now.', false, 'Снег закончился час назад.'],
        [
          'The speaker has a scarf.',
          true,
          'I’ve got my scarf — шарф у меня с собой.',
        ],
        [
          'The gloves are in the kitchen.',
          true,
          'On the kitchen table — на кухонном столе.',
        ],
      ],
      writing: [
        [
          'It’s ___ outside. (очень холодно)',
          'freezing',
          'It’s freezing — на улице мороз.',
        ],
        [
          'Wear a ___ around your neck. (шарф)',
          'scarf',
          'A scarf — один шарф.',
        ],
        [
          'I need a pair of ___. (перчатки)',
          'gloves',
          'После a pair of здесь нужна форма множественного числа.',
        ],
      ],
    },
  };
  Object.assign(material, syllabus.activities);
  const defaults = [
    'Разбор',
    'Группы',
    'Диалог',
    'Пропуски',
    'На слух',
    'Домашняя работа',
  ];
  const prompts = [
    '',
    'Разделите фразы на две группы',
    'Восстановите разговор',
    'Заполните пропуски',
    'Что вы услышали?',
    'Впишите пропущенные слова',
  ];
  const esc = (s) => escapeHTML(s);
  const key = 'slovo.courses.v1';
  let data = {},
    failed = false;
  try {
    data = JSON.parse(learnerStore.getItem(key)) || {};
  } catch {}
  const get = (id) =>
    (data[id] ??= { step: 0, answers: {}, done: {}, checks: {} });
  const count = (id) => Object.keys(get(id).done).length;
  function save() {
    try {
      learnerStore.setItem(key, JSON.stringify(data));
    } catch {
      failed = true;
    }
    const warning = document.querySelector('.cr-warning');
    if (warning) warning.hidden = !failed;
  }
  const visible = () =>
    thematicLessons.filter((l) => !data.level || data.level === l.level);
  const preview = (id) =>
    `<small class="cr-mini">${(material[id].names || defaults).slice(1).join(' · ')}</small>`;
  function route() {
    const list = visible();
    const next =
      list.find((l) => l.id === data.last && count(l.id) < 5) ||
      list.find((l) => count(l.id) < 5);
    const lesson = next || list[0];
    return {
      lesson,
      level: data.level,
      complete: !next,
      step: get(lesson.id).step,
      done: list.reduce((n, l) => n + count(l.id), 0),
      max: list.length * 5,
    };
  }
  function summary() {
    const list = visible(),
      total = list.reduce((n, l) => n + count(l.id), 0),
      max = list.length * 5;
    const next =
      list.find((l) => l.id === data.last && count(l.id) < 5) ||
      list.find((l) => count(l.id) < 5);
    return `<div class="cr-levels" role="group" aria-label="Выберите уровень">${[
      '',
      ...syllabus.levels,
    ]
      .map((level, i) => {
        const items = thematicLessons.filter(
          (l) => !level || level === l.level,
        );
        return `<button data-course-level="${level}" aria-pressed="${level === (data.level || '')}"><strong>${level || 'Все'}</strong> ${['Весь курс', 'Старт', 'В быту', 'Общение', 'Аргументы', 'Нюансы'][i]}<small>${items.filter((l) => count(l.id) === 5).length} / ${items.length} пройдено</small></button>`;
      })
      .join('')}</div>
    <section class="cr-cover"><div><div class="eyebrow">${data.level || 'A1–C1'} · ${list.length} УРОКОВ</div><h2>${{ A1: 'Первые разговоры', A2: 'Повседневные ситуации', B1: 'Общение и впечатления', B2: 'Аргументы и решения', C1: 'Смысл и подтекст' }[data.level] || 'Английский на каждый день'}</h2><progress aria-label="Выполнено заданий" value="${total}" max="${max}"></progress> ${total} из ${max} заданий</div>${next ? `<button class="primary" data-thematic-open="${next.id}">${get(next.id).step ? 'Продолжить' : 'Начать'} · ${esc(next.title)} →</button>` : '✓ Все уроки пройдены'}</section>`;
  }
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-course-level]');
    if (!button) return;
    data.level = button.dataset.courseLevel;
    save();
    render();
    document
      .querySelector('[data-course-level][aria-pressed=true]')
      ?.focus({ preventScroll: true });
  });
  function label(id) {
    const s = get(id);
    return count(id) === 5
      ? '✓ Пройдено · 5/5'
      : s.step
        ? 'Продолжить · ' + count(id) + '/5 →'
        : 'Открыть урок →';
  }
  function speaking(l) {
    const scene = speakingScenes[l.id];
    if (!scene) return '';
    const [focus, title, , goal] = scene;
    const topic = grammarLessons.find(item => item.id === focus);
    return `<section class="mem-bar cr-speaking"><div><small>РАЗГОВОР С ИИ · ${l.level}</small>
      <h3>${esc(title)}</h3><p>${esc(goal)}</p>
      <button class="text-link" data-mem-start="${focus}">Разминка · ${esc(topic.title)} →</button></div>
      <button class="primary" data-tutor="${l.level}" data-scene="${l.id}">Начать разговор</button></section>`;
  }
  function view(l, content) {
    const s = get(l.id);
    data.last = l.id;
    save();
    return `<div id="course" data-id="${l.id}"><div id="cr-stage">${stage(l)}</div><div id="cr-intro" ${s.step ? 'hidden' : ''}>${content}<button class="primary" data-cr="1">К упражнениям →</button></div>${speaking(l)}<p class="cr-warning" role="alert" ${failed ? '' : 'hidden'}>Не удалось сохранить прогресс в браузере.</p></div>`;
  }
  function stage(l) {
    const s = get(l.id),
      i = s.step,
      m = material[l.id],
      names = m.names || defaults,
      a = (s.answers[i] ??= []),
      checked = s.checks[i],
      done = checked && answers(material[l.id], i).every((v, j) => v === a[j]);
    const nav = `<div role="navigation" class="cr-nav" aria-label="Этапы урока">${names.map((n, j) => `<button data-cr="${j}" aria-current="${i === j ? 'step' : 'false'}"><b>${s.done[j] ? '✓' : j || '☆'}</b> ${n}</button>`).join('')}</div>`;
    if (!i) return nav;
    const correct = answers(m, i);
    const prompt =
      {
        1:
          m.names &&
          (m.listen
            ? 'Прослушайте слова и выберите перевод'
            : 'Подберите перевод для каждого выражения'),
        2: m.reply
          ? 'Выберите пропущенную реплику'
          : m.names
            ? 'Восстановите порядок фраз'
            : null,
        3: m.tiles && 'Вставьте слова по порядку',
        5: m.dictation
          ? 'Запишите слова на слух'
          : m.names
            ? 'Вспомните выражения урока'
            : null,
      }[i] || prompts[i];
    const mark = (j) =>
      checked ? (a[j] === correct[j] ? 'right' : 'wrong') : '';
    const option = (j, v, t) =>
      `<button data-answer="${j}" data-value="${v}" aria-pressed="${a[j] === v}" ${checked ? 'disabled' : ''}>${esc(t)}</button>`;
    let html = '';
    if (i === 1 || i === 4) {
      if (i === 4)
        html = `<div class="cr-listen">${studio.sound(m.recording)} ${studio.sound(m.recording, true)} <details><summary>Текст записи</summary>${esc(m.recording)}</details></div>`;
      html += (i === 1 ? m.sort : m.facts)
        .map(
          ([text, , hint], j) =>
            `<div class="cr-row ${mark(j)}"><div>${i === 1 && m.listen && !checked ? '№ ' + (j + 1) : esc(text)} ${i === 1 ? studio.sound(text) + (m.listen ? studio.sound(text, true) + '<details><summary>Текст</summary>' + esc(text) + '</details>' : '') : ''}</div><div class="cr-pick">${(i === 1 ? m.choices || [0, 1] : [0, 1]).map((v) => option(j, v, i === 1 ? m.groups[v] : ['Верно', 'Неверно'][v])).join('')}</div>${checked && hint ? `<small>${esc(hint)}</small>` : ''}</div>`,
        )
        .join('');
    }
    if (i === 2 && m.reply) {
      html = `<div class="cr-script">${m.dialog.map((line, j) => `<p>${j === m.choices[0] ? (a[0] == null ? '…' : esc(m.dialog[a[0]])) : esc(line)}</p>`).join('')}</div><div class="cr-pick ${mark(0)}">${m.dialogOrder.map((n) => option(0, n, m.dialog[n])).join('')}</div>${done ? studio.sound(m.recording) : ''}`;
    } else if (i === 2) {
      html = `<p>Нажимайте на фразы по порядку. Повторный клик вернёт фразу в список.</p><div class="cr-dialog">${a.map((v, j) => `<button class="${mark(j)}" data-remove="${j}" ${checked ? 'disabled' : ''}>${j + 1}. ${esc(m.dialog[v])}</button>`).join('')}</div><div class="cr-bank">${(
        m.dialogOrder || [2, 0, 3, 1]
      )
        .filter((v) => !a.includes(v))
        .map((v) => option(a.length, v, m.dialog[v]))
        .join('')}</div>${done ? studio.sound(m.dialog.join(' ')) : ''}`;
    }
    if (i === 3 && m.tiles) {
      html =
        '<p>Выберите слово для первого пустого места. Нажмите на вставленное слово, чтобы снять его.</p>' +
        m.gaps
          .map(
            (line, j) =>
              `<div class="cr-row ${mark(j)}"><div>${esc(line).replace('___', a[j] ? `<button class="cr-tile" data-clear="${j}" ${checked ? 'disabled' : ''}>${esc(a[j])}</button>` : ' ____ ')}</div></div>`,
          )
          .join('') +
        `<div class="cr-bank">${m.choices
          .filter((n) => !a.includes(m.bank[n]))
          .map((n) => `<button data-tile="${n}">${esc(m.bank[n])}</button>`)
          .join('')}</div>`;
    } else if (i === 3 || i === 5) {
      html = (i === 3 ? m.gaps : m.writing.map((w) => w[0]))
        .map((line, j) => {
          const [left, right] = line.split('___'),
            field =
              i === 3
                ? `<select data-field="${j}" aria-label="Пропуск ${j + 1}" ${checked ? 'disabled' : ''}><option value="">…</option>${(m.choices || [1, 3, 0, 2]).map((v) => `<option ${a[j] === m.bank[v] ? 'selected' : ''}>${m.bank[v]}</option>`).join('')}</select>`
                : `<input data-field="${j}" aria-label="Пропуск ${j + 1}" autocomplete="off" spellcheck="false" value="${esc(a[j] || '')}" ${checked ? 'disabled' : ''}>`;
          return `<div class="cr-row ${mark(j)}"><div>${i === 5 && m.dictation ? studio.sound(correct[j]) + studio.sound(correct[j], true) + '<details><summary>Подсказка</summary>' + esc(l.words.find((w) => w[0].toLowerCase() === correct[j])[1]) + '</details>' : ''}${esc(left)}${field}${esc(right)} ${checked && a[j] === correct[j] ? studio.sound(line.replace('___', correct[j]).split(' (')[0]) : ''}</div>${checked && i === 5 ? `<small>${esc(m.writing[j][2])}</small>` : ''}</div>`;
        })
        .join('');
    }
    const missing =
      correct.findIndex((_, j) => !String(a[j] ?? '').trim()) >= 0;
    const list = visible(),
      pos = list.indexOf(l);
    const next = [...list.slice(pos + 1), ...list.slice(0, pos)].find(
      (t) => count(t.id) < 5,
    );
    const pending = [1, 2, 3, 4, 5].find((j) => !s.done[j]);
    const action = done
      ? pending
        ? `<button class="primary" data-cr="${pending}">Далее · ${names[pending]} →</button>`
        : next
          ? `<button class="primary" data-thematic-open="${next.id}">Далее · ${esc(next.title)} →</button>`
          : '<button class="primary" data-thematic-back>К итогам курса →</button>'
      : checked
        ? '<button class="primary" data-cr="retry">Исправить ошибки</button>'
        : `<button class="primary" data-cr="check" ${missing ? 'disabled' : ''}>Проверить</button>`;
    return (
      nav +
      `<section class="cr-sheet"><div class="eyebrow">ЗАДАНИЕ ${i} / 5 · ВЫПОЛНЕНО ${count(l.id)} / 5</div><h2>${prompt}</h2>${html}<div class="cr-bottom"><div role="status">${done ? (count(l.id) === 5 ? '✓ Урок завершён!' : '✓ Всё верно!') : checked ? 'Верно ' + correct.filter((v, j) => v === a[j]).length + ' из ' + correct.length + '. Проверьте выделенные ответы.' : 'Ответы сохраняются в этом браузере.'}</div>${done ? '<button class="secondary" data-cr="again">Пройти ещё раз</button>' : ''}${action}</div>${checked && !done ? `<details><summary>Разобрать ответы</summary>${correct.map((v, j) => `<p>${j + 1}. ${esc(i === 1 ? m.groups[v] : i === 2 ? m.dialog[v] : i === 4 ? ['Верно', 'Неверно'][v] : v)}</p>`).join('')}</details>` : ''}</section>`
    );
  }
  function answers(m, i) {
    return [
      null,
      m.sort.map((x) => x[1]),
      m.reply ? [m.choices[0]] : [0, 1, 2, 3],
      m.bank,
      m.facts.map((x) => (x[1] ? 0 : 1)),
      m.writing.map((x) => x[1]),
    ][i];
  }
  function update(event) {
    const root = event.target.closest('#course');
    if (!root) return;
    const id = root.dataset.id,
      s = get(id),
      i = s.step,
      l = thematicLessons.find((l) => l.id === id);
    const a = (s.answers[i] ??= []);
    const field = event.target.dataset.field;
    data.last = id;
    if (event.type === 'input') {
      if (field == null || s.checks[i]) return;
      a[field] = event.target.value;
      root.querySelector('[data-cr=check]').disabled = answers(
        material[id],
        i,
      ).some((_, j) => !a[j]?.trim());
      save();
      return;
    }
    const b = event.target.closest('button');
    if (!b) return;
    const { cr, answer, value, remove } = b.dataset;
    if (b.dataset.tile != null)
      a[material[id].bank.findIndex((_, j) => !a[j])] =
        material[id].bank[b.dataset.tile];
    else if (b.dataset.clear != null) a[b.dataset.clear] = '';
    else if (cr === 'check') {
      if (i === 5)
        s.answers[i] = a.map((v) =>
          v
            .trim()
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .replace(/[.!?]+$/, ''),
        );
      s.checks[i] = true;
      if (answers(material[id], i).every((v, j) => v === s.answers[i][j]))
        s.done[i] = true;
    } else if (cr === 'again') {
      s.answers[i] = [];
      delete s.checks[i];
    } else if (cr === 'retry') {
      delete s.checks[i];
    } else if (cr !== undefined) s.step = Number(cr);
    else if (answer != null) a[answer] = Number(value);
    else if (remove != null) a.splice(Number(remove), 1);
    else return;
    save();
    root.querySelector('#cr-stage').innerHTML = stage(l);
    root.querySelector('#cr-intro').hidden = !!s.step;
    if (cr !== undefined) {
      window.speechSynthesis?.cancel();
      root.scrollIntoView({ block: 'start' });
    } else if (answer != null)
      root
        .querySelector(`[data-answer="${answer}"][data-value="${value}"]`)
        ?.focus({ preventScroll: true });
  }
  document.addEventListener('input', update);
  document.addEventListener('click', update);
  return {
    view,
    summary,
    label,
    progress(id){return count(id)===5?'done':get(id).step?'started':'new'},
    visible,
    preview,
    route,
    dialog: (id) => material[id].dialog,
  };
})();
