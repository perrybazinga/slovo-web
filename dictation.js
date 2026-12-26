(() => {
  const box = document.createElement('dialog');
  box.className = 'mem-dialog film-dictation';
  box.setAttribute('aria-labelledby','dict-title');
  document.body.append(box);
  const esc = value => escapeHTML(value);
  const normalize = value => value.trim().replace(/’/g,"'").toLowerCase().replace(/[.!?]+$/, '');
  let items, at, errors, helped, checked, frame, clip, sequence = 0;
  let resume = false;
  function pool() {
    const source = cues.map((line,i) => ({...line,ru:readingRoom.translation(i)}));
    const unique = new Map();
    for (const line of source) {
      if (line.text.length > 150 || unique.has(line.text)) continue;
      const tokens = line.text.match(/[a-z]+(?:['’-][a-z]+)*/ig) || [];
      if (tokens.length < 2) continue;
      const target = tokens.reduce((a,b)=>a.length>=b.length ? a : b);
      unique.set(line.text, {...line,target});
    }
    return [...unique.values()];
  }
  function halt() {
    sequence++;
    cancelAnimationFrame(frame);
    window.speechSynthesis?.cancel();
    clip?.pause();
  }
  function play(slow) {
    halt();
    const t = items[at];
    const token = sequence;
    if (!clip) return study.speak({word:t.text},slow ? 0.7 : 0.94);
    const video = clip;
    video.playbackRate = slow ? 0.75 : 1;
    video.currentTime = t.start;
    const tick = () => {
      if (token !== sequence || !box.open) return;
      if (video.currentTime >= t.end || video.ended) return video.pause();
      frame = requestAnimationFrame(tick);
    };
    video.play().then(tick).catch(() => {
      if (token === sequence && box.open) {
        box.querySelector('.dict-status').textContent = 'Видео недоступно. Включена озвучка браузера.';
        study.speak({word:t.text},slow ? 0.7 : 0.94);
      }
    });
  }
  function start(rows) {
    if (!rows.length) return flash('Нужны английские реплики из двух или более слов.');
    items = rows;
    at = 0;
    errors = [];
    if (!box.open) {
      resume = !!$('#player') && !$('#player').paused;
      $('#player')?.pause();
      box.showModal();
    }
    paint();
  }
  function paint() {
    halt();
    checked = helped = false;
    const t = items[at];
    const head = `<div class="mem-actions"><small>КИНОДИКТАНТ · ${Math.min(at+1,items.length)} / ${items.length}</small><button aria-label="Закрыть" data-dict="close">×</button></div>`;
    if (!t) {
      box.innerHTML = head + `<h2 id="dict-title">Без подсказки · ${at-errors.length} из ${at}</h2>
        ${errors.length ? '<p>Повторите пропуски с ошибками и подсказками.</p><button class="primary" data-dict="retry">Повторить · '+errors.length+'</button>' : '<p>Все пропуски заполнены верно.</p>'}
        <button class="secondary" data-dict="close">Готово</button>`;
      box.querySelector('.primary,.secondary').focus();
      return;
    }
    const original = videoURL;
    box.innerHTML = head + `<h2 id="dict-title">Моя сцена · ${time(t.start)}</h2>
      ${original ? '<video playsinline></video>' : ''}
      <div class="dict-status" role="status">${original ? 'Звук видео' : 'Озвучка браузера'}</div>
      <button class="secondary" data-dict="play">▷ Слушать</button> <button class="secondary" data-dict="slow">Медленно</button>
      <div class="mem-prompt" lang="en">${esc(t.text.replace(t.target,'_____'))}</div>
      <form><label for="dict-input">Пропущенное слово</label>
        <input id="dict-input" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" required>
        <button class="primary">Проверить</button> <button type="button" class="secondary" data-dict="hint">Подсказка</button>
        <button type="button" class="secondary" data-dict="skip">Не помню</button></form>
      <div class="dict-result" aria-live="polite"></div>`;
    clip = box.querySelector('video');
    if (clip) clip.src = videoURL;
    box.querySelector('input').focus();
    box.scrollTop = 0;
    play(false);
  }
  function check(guess) {
    if (checked) return;
    checked = true;
    const t = items[at];
    const ok = normalize(guess) === normalize(t.target);
    if (!ok || helped) errors.push(t);
    const pos = t.text.indexOf(t.target);
    box.querySelector('.mem-prompt').innerHTML = esc(t.text.slice(0,pos))+'<mark>'+esc(t.target)+'</mark>'+esc(t.text.slice(pos+t.target.length));
    box.querySelector('form').hidden = true;
    box.querySelector('.dict-result').innerHTML = `<h3>${ok ? helped ? 'Верно с подсказкой' : 'Верно!' : 'Ответ — '+esc(t.target)}</h3>
      ${!ok && guess ? '<p>Ваш вариант — '+esc(guess)+'</p>' : ''}
      <p>${esc(t.ru || '')}</p>
      <button class="secondary" data-dict="save">＋ Сохранить фразу</button>
      <button class="primary" data-dict="next">${at+1===items.length?'Результат':'Дальше'} →</button>`;
    box.querySelector('[data-dict="next"]').focus();
  }
  box.onsubmit = e => { e.preventDefault(); check(box.querySelector('input').value); };
  box.onclose = () => {
    halt();
    clip = null;
    box.replaceChildren();
    if (resume) $('#player')?.play().catch(()=>{});
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-dict]');
    if (!b) return;
    const cmd = b.dataset.dict;
    if (cmd === 'own') {
      const rows = pool();
      for (let i=rows.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1));
        [rows[i],rows[j]] = [rows[j],rows[i]];
      }
      return start(rows.slice(0,5));
    }
    const t = items[at];
    if (cmd === 'play' || cmd === 'slow') play(cmd === 'slow');
    if (cmd === 'close') box.close();
    if (cmd === 'hint') {
      helped = true;
      box.querySelector('.dict-result').textContent = t.target[0]+'… · символов '+t.target.length;
      box.querySelector('input').focus();
    }
    if (cmd === 'skip') check('');
    if (cmd === 'next') { at++; paint(); }
    if (cmd === 'retry') start(errors);
    if (cmd === 'save') {
      halt();
      openWord(t.text,t.text,null,t.ru,true);
      $('#word-dialog').addEventListener('close',()=>{
        if(words.some(w=>w.word===t.text && w.context===t.text)) b.textContent='✓ В словаре';
      },{once:true});
    }
  });
})();
