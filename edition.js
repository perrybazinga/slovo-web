const edition = (() => {
  let index = 0,
    scene = 0,
    slow = false,
    playing = false,
    serial = 0,
    recorder,
    recordUrl,
    limit,
    request = 0;
  let active,
    showTranslation = false;
  const esc = (s) => escapeHTML(s);
  function cleanup() {
    ++request;
    halt();
    stopMic();
    if (recordUrl) URL.revokeObjectURL(recordUrl);
    recordUrl = null;
    document.querySelector('.dub audio')?.pause();
  }
  // Register each moving part in the original illustration's coordinate space.
  function listener() {
    const layers = {
      books:'M760 406 Q760 390 774 390 Q775 375 794 375 Q804 350 821 352 L847 374 860 392 915 385 1168 388 1205 394 1203 464 1211 493 1210 502 1092 537 852 507 847 524 781 529 768 413Z',
      left:'M930 291 Q897 207 920 189 Q951 174 988 248Z',
      right:'M1084 270 Q1177 190 1182 230 Q1186 276 1147 319Z',
      head:'M902 367 Q900 349 916 327 Q903 302 937 271 L980 231 Q1055 175 1119 252 L1147 301 Q1173 321 1160 351 L1171 391 L1091 394 Q992 411 930 386Z M1011 243 Q1058 218 1104 265 L1076 260 Q1040 251 1011 253Z',
      paw:'M887 398 Q894 354 932 369 Q948 376 949 399Z',
      other:'M1028 403 Q1038 357 1077 368 Q1104 377 1082 401Z',
      tongue:'M952 359 Q963 343 989 357 Q978 386 952 369Z'
    };
    const part = name => `<g class="listen-${name}"><use href="#listen-art" clip-path="url(#listen-${name})"/></g>`;
    return `<button class="listener" type="button" aria-label="Погладить корги в наушниках">
      <svg viewBox="750 150 474 394" aria-hidden="true">
        <defs>
          <image id="listen-art" href="assets/listening-corgi.jpg" width="1320" height="780"/>
          ${Object.entries(layers).map(([name,d])=>`<clipPath id="listen-${name}"><path clip-rule="evenodd" d="${d}"/></clipPath>`).join('')}
        </defs>
        ${part('books')}
        <g class="listen-beat">
          ${part('left')}${part('right')}${part('head')}${part('tongue')}
        </g>
        ${part('paw')}${part('other')}
        <g fill="none" stroke="#632334" stroke-width="4" stroke-linecap="round">
          <path class="listen-heart" d="M789 215C779 201 752 159 789 180C812 145 820 170 789 215"/>
          <path class="listen-heart" d="M1191 339Q1194 292 1203 324Q1234 310 1191 339" stroke-width="3"/>
        </g>
      </svg></button>`;
  }
  document.addEventListener('click', event => {
    const dog = event.target.closest('.listener');
    if (!dog) return;
    dog.classList.add('petted');
    setTimeout(() => dog.classList.remove('petted'), 1450);
  });
  function desk() {
    const { lesson, level, step, complete, done, max } = course.route();
    scene = course.visible().indexOf(lesson);
    index = 0;
    return `<div class="simple-desk"><div class="folio">
      <section class="plan-leaf">
        <div class="ed-label">YAP SLAY &nbsp; / &nbsp; МОЙ АНГЛИЙСКИЙ</div>
        <div class="sp-heading"><h1 id="home-title">Истории, которые<br>учат <em>говорить.</em></h1>${listener()}</div>
        <div class="ed-levels" role="group" aria-label="Уровень курса">${['', ...syllabus.levels].map((v) => `<button data-course-level="${v}" aria-pressed="${v === (level || '')}">${v || 'Все'}</button>`).join('')}</div>
        <div class="ed-meter"><span>${complete ? 'Курс пройден' : step ? 'Продолжить урок' : 'Следующий урок'} · ${lesson.level}</span><span>${done} / ${max} заданий</span></div>
        <progress value="${done}" max="${max}" aria-label="Выполнено заданий"></progress>
        <div class="sp-heading lesson-grow"><div><h2>${esc(lesson.title)}</h2><p>${esc(lesson.description)}</p></div>${monstera.render()}</div>
        <div class="ed-actions"><button class="primary" data-thematic-open="${lesson.id}">${complete ? 'Повторить' : step ? 'Продолжить' : 'Начать урок'} →</button><button data-go="lessons">Все уроки</button></div>
      </section>
    </div>
    <div class="quick-pages">
      <button data-go="watch"><strong>Кинозал</strong>Фильмы с субтитрами</button>
      <button data-go="words"><strong>Мой словарь</strong>Сохранено · <span id="ed-count">${words.length}</span></button>
      <button data-go="practice"><strong>Тренажёры</strong>Повторить слова</button>
    </div></div>
    <details class="desk-extra"><summary>Аудиопрактика</summary><section class="radio-leaf" aria-label="Аудиопрактика">${radio()}</section></details>`;
  }
  function radio() {
    const l = course.visible()[scene];
    return `<div class="on-air">
      <div class="ed-label"><span>АУДИОИСТОРИИ &nbsp; / &nbsp; ${l.level}</span><span>${scene + 1} из ${course.visible().length}</span></div>
      <div class="on-cover" data-time="${scene%4<2 ? 'dusk' : 'day'}" data-city="${scene%2 ? 'tokyo' : 'osaka'}">
        <button data-ed="back" aria-label="Предыдущая история">‹</button><button data-ed="forward" aria-label="Следующая история">›</button>
        <button class="ed-title" data-thematic-open="${l.id}">${esc(l.title)} ↗</button>
      </div>
      <div class="ed-controls">
      <button data-ed="play" aria-label="Слушать историю">▶</button>
      <div class="ed-track">${course
        .dialog(l.id)
        .map(
          (_, i) =>
            `<button data-ed="line" data-num="${i}" aria-label="Реплика ${i + 1}"><i></i></button>`,
        )
        .join('')}</div>
      <button data-ed="slow" aria-label="Замедлить" aria-pressed="${slow}">${slow ? '0,7' : '1'}×</button></div>
      <div class="ed-quote" lang="en" aria-live="polite"></div>
      <div class="ed-ru" hidden></div><div class="dub"><button data-ed="translate">Перевод</button><button class="ed-save" data-sheet-word="">＋ В словарь</button><button data-ed="repeat">↻ Повторить</button><button data-ed="record">● Записать себя</button><div class="ed-recording"></div></div>
    </div>`;
  }
  function sync() {
    const el = document.querySelector('.on-air');
    if (!el) return;
    const play = el.querySelector('[data-ed=play]');
    play.textContent = playing ? '■' : '▶';
    play.setAttribute('aria-label', playing ? 'Остановить' : 'Слушать историю');
    el.classList.toggle('is-playing', playing);
    el.querySelectorAll('[data-num]').forEach((b, j) =>
      b.setAttribute('aria-current', j === index ? 'true' : 'false'),
    );
    const quote = el.querySelector('.ed-quote');
    const line = course.dialog(course.visible()[scene].id)[index];
    if (quote.textContent !== line) quote.innerHTML = studio.phrase(line);
    const ru = el.querySelector('.ed-ru');
    ru.textContent = dialogueRu[course.visible()[scene].id].split('|')[index];
    ru.hidden = !showTranslation;
    el.querySelector('[data-ed=translate]').textContent = showTranslation
      ? 'Скрыть перевод'
      : 'Перевод';
    Object.assign(el.querySelector('.ed-save').dataset, {
      sheetWord: line,
      sheetTranslation: ru.textContent,
      sheetContext: line,
    });
  }
  function halt() {
    serial++;
    if (playing) window.speechSynthesis?.cancel();
    playing = false;
    active = null;
    document
      .querySelectorAll('.ed-speaking')
      .forEach((el) => el.classList.remove('ed-speaking'));
  }
  function listen(one = false) {
    halt();
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
      return flash('Озвучка недоступна в этом браузере');
    const lines = course.dialog(course.visible()[scene].id),
      ticket = serial;
    speechSynthesis.cancel();
    playing = true;
    function next() {
      if (serial !== ticket) return;
      sync();
      const u = new SpeechSynthesisUtterance(lines[index]);
      active = u;
      u.lang = 'en-GB';
      u.rate = slow ? 0.7 : 1;
      u.onend = () => {
        if (ticket !== serial) return;
        if (!one && index < lines.length - 1) {
          index++;
          setTimeout(next, 330);
        } else {
          playing = false;
          active = null;
          sync();
        }
      };
      u.onerror = (e) => {
        if (ticket !== serial) return;
        playing = false;
        sync();
        if (!['interrupted', 'canceled'].includes(e.error))
          flash('Не удалось озвучить реплику');
      };
      slovoVoice.speak(u);
    }
    next();
  }
  function stopMic() {
    clearTimeout(limit);
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    recorder?.stream.getTracks().forEach((t) => t.stop());
    recorder = null;
  }
  async function record(b) {
    if (recorder) {
      stopMic();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
      return flash('Запись недоступна в этом браузере');
    const token = ++request;
    b.disabled = true;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (request !== token) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const r = new MediaRecorder(stream),
        chunks = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (token !== request) return;
        b.textContent = '● Записать себя';
        b.classList.remove('recording');
        if (recordUrl) URL.revokeObjectURL(recordUrl);
        recordUrl = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
        const area = document.querySelector('.ed-recording');
        area.innerHTML =
          '<audio controls aria-label="Моя запись"></audio><button data-ed="delete">Удалить запись</button>';
        area.querySelector('audio').src = recordUrl;
      };
      r.start();
      recorder = r;
      b.textContent = '■ Стоп · до 30 с';
      b.classList.add('recording');
      limit = setTimeout(stopMic, 30000);
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      if (request === token) flash('Проверьте доступ к микрофону в браузере');
    } finally {
      b.disabled = false;
    }
  }
  function markVoice(b, u) {
    u.addEventListener('start', () => b?.classList.add('ed-speaking'));
    for (const ev of ['end', 'error'])
      u.addEventListener(ev, () => b?.classList.remove('ed-speaking'));
  }
  document.addEventListener(
    'click',
    (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const cmd = b.dataset.ed;
      if (!cmd) {
        if (playing) {
          halt();
          sync();
        }
        if (recorder) stopMic();
        document.querySelector('.dub audio')?.pause();
        return;
      }
      document.querySelector('.dub audio')?.pause();
      if (cmd === 'record') {
        halt();
        sync();
        window.speechSynthesis?.cancel();
        record(b);
        return;
      }
      if (recorder) stopMic();
      if (cmd === 'translate') {
        showTranslation = !showTranslation;
        sync();
        return;
      }
      if (cmd === 'back' || cmd === 'forward') {
        cleanup();
        const n = course.visible().length;
        scene = (scene + (cmd === 'back' ? -1 : 1) + n) % n;
        index = 0;
        document.querySelector('.radio-leaf').innerHTML = radio();
        sync();
      } else if (cmd === 'line') {
        index = Number(b.dataset.num);
        listen(true);
      } else if (cmd === 'repeat') listen(true);
      else if (cmd === 'play') {
        if (playing) {
          halt();
          sync();
        } else {
          if (index === 3) index = 0;
          listen();
        }
      } else if (cmd === 'slow') {
        slow = !slow;
        b.textContent = (slow ? '0,7' : '1') + '×';
        b.setAttribute('aria-pressed', slow);
        if (playing) listen();
      } else if (cmd === 'delete') {
        URL.revokeObjectURL(recordUrl);
        recordUrl = null;
        document.querySelector('.ed-recording').replaceChildren();
      }
    },
    true,
  );
  window.addEventListener('pagehide', cleanup);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && recorder) stopMic();
  });
  return { desk, cleanup, sync, markVoice };
})();

// Feedback stays inside the active dialog, including when a task replaces its buttons.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sparkle = (root) => {
    const box = root.getBoundingClientRect();
    const layer = root.closest('dialog') || document.body;
    const anchor = { left: 0, top: 0 };
    for (let i = 0; i < 12; i++) {
      const star = document.createElement('i');
      star.setAttribute('aria-hidden', 'true');
      const color = ['#862744', '#86bddc', '#c78c42'][i % 3];
      star.style.cssText = `pointer-events:none;position:fixed;z-index:9999;top:${box.top - anchor.top + Math.min(32, box.height / 2)}px;left:${box.left - anchor.left + box.width / 2}px;width:7px;height:7px;background:${color};border-radius:${i % 2 ? '50%' : '1px'}`;
      layer.append(star);
      const angle = (i * Math.PI) / 6;
      const motion = star.animate(
        [
          { transform: 'scale(0.5)' },
          {
            transform: `translate(${Math.cos(angle) * 85}px,${Math.sin(angle) * 52}px) rotate(130deg)`,
            opacity: 1,
            offset: 0.55,
          },
          {
            transform: `translate(${Math.cos(angle) * 110}px,${Math.sin(angle) * 68 + 24}px) rotate(230deg)`,
            opacity: 0,
          },
        ],
        { duration: 680, easing: 'ease-out' },
      );
      motion.onfinish = () => star.remove();
    }
  };
  document.addEventListener(
    'click',
    (e) => {
      const b = e.target.closest('button');
      if (!b || reduced.matches || b.closest('#corgi-pet')) return;
      const stage = b.closest(
        '#cr-stage,.fc-body,.st-dialog,.grammar-quiz,.thematic-exercise,.film-ticket',
      );
      if (!stage) return;
      requestAnimationFrame(() => {
        const success = stage.matches('#cr-stage')
          ? b.dataset.cr === 'check' && stage.querySelector('[data-cr="again"]')
          : stage.matches('.fc-body')
            ? stage.querySelector('.fc-feedback.pass')
            : stage.matches('.st-dialog')
              ? stage.querySelector('.st-verdict.good')
              : document.querySelector('.grammar-quiz .correct');
        const correct =
          success &&
          (success.matches('.correct')
            ? b.dataset.grammarChoice === success.dataset.grammarChoice
            : true);
        if (correct && !success.dataset.celebrated) {
          success.dataset.celebrated = 'yes';
          sparkle(success);
        }
      });
    },
    true,
  );
})();
