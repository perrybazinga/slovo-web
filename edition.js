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
  function desk() {
    const { lesson, level, step, complete, done, max } = course.route();
    scene = course.visible().indexOf(lesson);
    index = 0;
    return `<div class="folio">
      <section class="plan-leaf">
        <div class="ed-label">${charms.sticker('letter')}YAPSLAY &nbsp; / &nbsp; МОЙ АНГЛИЙСКИЙ</div>
        <div class="sp-heading"><h1 id="home-title">Истории, которые<br><em>учат говорить.</em></h1>${monstera.render()}</div>
        <div class="ed-levels" role="group" aria-label="Уровень курса">${['', ...syllabus.levels].map((v) => `<button data-course-level="${v}" aria-pressed="${v === (level || '')}">${v || 'Все'}</button>`).join('')}</div>
        <div class="ed-meter"><span>${complete ? 'Курс пройден' : step ? 'Продолжить урок' : 'Следующий урок'} · ${lesson.level}</span><span>${done} / ${max} заданий</span></div>
        <progress value="${done}" max="${max}" aria-label="Выполнено заданий"></progress>
        <h2>${esc(lesson.title)}</h2><p>${esc(lesson.description)}</p>
        <div class="ed-actions"><button class="primary" data-thematic-open="${lesson.id}">${complete ? 'Повторить' : step ? 'Продолжить' : 'Начать урок'} →</button><button data-go="lessons">Все уроки</button></div>
      </section>
      <section class="radio-leaf" aria-label="Аудиопрактика">${radio()}</section>
    </div>
    <div class="ed-links"><button data-go="words"><b aria-hidden="true">01</b>Мой словарь · <span id="ed-count">${words.length}</span></button><button data-go="practice"><b aria-hidden="true">02</b>Тренажёры</button><button data-go="grammar"><b aria-hidden="true">03</b>Грамматика</button></div>`;
  }
  function radio() {
    const l = course.visible()[scene];
    return `<div class="on-air">
      <div class="ed-label"><span>АУДИОИСТОРИИ &nbsp; / &nbsp; ${l.level}</span><span>${scene + 1} из ${course.visible().length}</span></div>
      <div class="on-cover" style="--col:${(l.stamp % 3) * 50}%;--row:${Math.floor(l.stamp / 3) * 100}%" data-art="${l.id}">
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
