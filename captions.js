// Match by overlapping time, never by row number.
const readingRoom = (() => {
  let matches = [], mode = 'both', speed = 1, loop = null;
  let previous = -1, lastOverlay = '', frame;
  function align() {
    let first = 0;
    matches = cues.map(en => {
      while (first < ruCues.length && ruCues[first].end <= en.start) first++;
      const texts = [];
      for (let j = first; j < ruCues.length && ruCues[j].start < en.end; j++) {
        const ru = ruCues[j];
        const overlap = Math.min(en.end,ru.end) - Math.max(en.start,ru.start);
        if (overlap >= Math.min(en.end-en.start,ru.end-ru.start) * 0.4) texts.push(ru.text);
      }
      return texts.join(' ');
    });
  }
  function line(c,i) {
    const en = c.text.split(/(\s+)/).map(part => {
      const term = part.replace(/^[^a-zA-Z]+|[^a-zA-Z'’-]+$/g,'');
      return term ? `<button class="word" data-index="${i}" data-word="${escapeHTML(term)}">${escapeHTML(part)}</button>` : escapeHTML(part);
    }).join('');
    return `<div class="subtitle-line" data-index="${i}">
      <button class="time" data-time="${c.start}" title="Перейти к моменту">${time(c.start)}</button>
      <div><div class="track-en" lang="en">${en}</div>
      <div class="track-ru">${escapeHTML(matches[i] || '')}</div>
      <div class="track-actions">${cues.length && videoURL ? `<button data-loop="${i}" aria-pressed="false">↻ Повтор</button>` : ''}
      <button data-range="${i}" aria-expanded="false">Часть фразы</button>
      <button data-voice="${escapeHTML(c.text)}">▷ Слушать</button>
      </div></div>
      <button class="phrase" data-phrase="${i}" title="Сохранить фразу" aria-label="Сохранить фразу">＋</button></div>`;
  }
  function markup() {
    align();
    return `<div class="track-tools">
      <input id="line-find" type="search" aria-label="Поиск по субтитрам" placeholder="Найти реплику на английском или русском">
      <select aria-label="Язык субтитров" id="track-mode">
        <option value="both">EN + RU</option><option value="en">Только EN</option>
        <option value="ru" ${ruCues.length && cues.length ? '' : 'disabled'}>Только RU</option>
        ${videoURL ? '<option value="off">Скрыть на видео</option>' : ''}
      </select>
      ${videoURL ? '<select aria-label="Скорость видео" id="track-speed">'+[0.5,0.75,1,1.25,1.5].map(n=>`<option value="${n}">${n}×</option>`).join('')+'</select>' : ''}
      ${cues.length ? '<button class="secondary" data-dict="own">Кинодиктант</button>' : ''}
      <small id="line-count" role="status"></small></div>
      <div class="subtitles">${(cues.length ? cues : demo).map(line).join('')}</div>`;
  }
  function stop() {
    cancelAnimationFrame(frame);
    if (loop !== null) {
      const b = document.querySelector('[data-loop="'+loop+'"]');
      if (b) { b.textContent = '↻ Повтор'; b.setAttribute('aria-pressed','false'); }
    }
    loop = null;
  }
  function init() {
    stop();
    previous = -1;
    lastOverlay = '';
    const player = $('#player'), box = $('.subtitles'), search = $('#line-find');
    const rows = [...box.querySelectorAll('.subtitle-line')];
    const lines = cues.length ? cues : demo;
    function filter() {
      const q = search.value.toLowerCase().trim();
      let count = 0;
      rows.forEach((row,i) => {
        row.hidden = !(lines[i].text+' '+(matches[i] || '')).toLowerCase().includes(q);
        if (!row.hidden) count++;
      });
      $('#line-count').textContent = q ? 'Найдено реплик · '+count : ruCues.length && cues.length ? 'С переводом · '+matches.filter(Boolean).length+' из '+cues.length : 'Для перевода загрузите обе дорожки';
      box.scrollTop = 0;
    }
    function sync() {
      if (!player?.isConnected) return;
      const t = player.currentTime;
      const i = cues.findIndex(c => t >= c.start && t < c.end);
      if (i !== previous) {
        rows[previous]?.classList.remove('current');
        previous = i;
        const row = rows[i];
        if (row) {
          row.classList.add('current');
          if (!search.value && !box.matches(':hover,:focus-within')) {
            box.scrollTop += row.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight/3;
          }
        }
      }
      const ru = ruCues.find(c => t >= c.start && t < c.end);
      const signature = JSON.stringify([mode, i, ru?.text]);
      if (signature === lastOverlay) return;
      lastOverlay = signature;
      const en = i >= 0 && mode !== 'ru' ? '<div>'+rows[i].querySelector('.track-en').innerHTML+'</div>' : '';
      $('#video-captions').innerHTML = mode === 'off' ? '' : en + (ru && mode !== 'en' ? '<div>'+escapeHTML(ru.text)+'</div>' : '');
    }
    function change() {
      mode = $('#track-mode').value;
      box.dataset.mode = mode;
      sync();
    }
    if (!cues.length || !ruCues.length && mode === 'ru') mode = 'both';
    $('#track-mode').value = mode;
    $('#track-mode').onchange = change;
    search.oninput = filter;
    filter();
    change();
    let picker;
    box.addEventListener('click', event => {
      const button = event.target.closest('[data-range]');
      if (!button) return;
      const expanded = button.getAttribute('aria-expanded') === 'true';
      picker?.remove();
      box.querySelector('[data-range][aria-expanded=true]')?.setAttribute('aria-expanded','false');
      if (expanded) return;
      player?.pause();
      const index = Number(button.dataset.range);
      const text = lines[index].text;
      const tokens = [...text.matchAll(/[a-zA-Z0-9]+(?:['’-][a-zA-Z0-9]+)*/g)];
      if (!tokens.length) return;
      button.setAttribute('aria-expanded','true');
      picker = document.createElement('div');
      picker.className = 'phrase-range';
      picker.innerHTML = '<small>Выберите первое и последнее слово</small><div>' +
        tokens.map((t,i)=>`<button data-token="${i}" aria-pressed="false">${escapeHTML(t[0])}</button>`).join(' ') +
        '</div><button disabled class="secondary">В словарь</button>';
      button.parentElement.after(picker);
      const save = picker.querySelector('.secondary');
      let anchor = null;
      const buttons = [...picker.querySelectorAll('[data-token]')];
      buttons.forEach((token,i) => token.onclick = () => {
        const first = Math.min(anchor ?? i,i), last = Math.max(anchor ?? i,i);
        anchor = anchor === null ? i : null;
        buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j >= first && j <= last));
        const phrase = text.slice(tokens[first].index,tokens[last].index+tokens[last][0].length);
        const whole = first === 0 && last === tokens.length-1;
        save.disabled = false;
        save.onclick = () => openWord(phrase,text,null,whole ? matches[index] : '',whole);
      });
      box.scrollTop += Math.max(0,picker.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom+8);
    });
    if (!player) return;
    player.ontimeupdate = sync;
    player.onseeked = sync;
    player.playbackRate = speed;
    $('#track-speed').value = String(speed);
    $('#track-speed').onchange = e => { player.playbackRate = speed = Number(e.target.value); };
    function tick() {
      if (!player.isConnected || loop === null || player.paused) return;
      if (player.currentTime >= cues[loop].end) player.currentTime = cues[loop].start;
      frame = requestAnimationFrame(tick);
    }
    player.onplaying = () => { cancelAnimationFrame(frame); tick(); };
    player.onseeking = () => {
      if (loop !== null && (player.currentTime < cues[loop].start-0.05 || player.currentTime > cues[loop].end+0.15)) stop();
    };
    player.onended = () => {
      if (loop !== null && player.isConnected) {
        player.currentTime = cues[loop].start;
        player.play().catch(stop);
      }
    };
    box.onclick = e => {
      if (e.target.closest('[data-time]')) stop();
      const b = e.target.closest('[data-loop]');
      if (!b) return;
      const i = Number(b.dataset.loop);
      if (loop === i) { stop(); return; }
      stop();
      loop = i;
      b.textContent = '■ Остановить повтор';
      b.setAttribute('aria-pressed','true');
      player.currentTime = cues[i].start;
      player.play().then(() => { cancelAnimationFrame(frame); tick(); }).catch(() => {
        stop();
        flash('Не удалось воспроизвести видео');
      });
    };
  }
  function updateRu() {
    align();
    document.querySelectorAll('.subtitle-line .track-ru').forEach((el,i) => el.textContent = matches[i] || '');
    $('#track-mode option[value="ru"]').disabled = !cues.length;
    $('#line-find').dispatchEvent(new Event('input'));
    $('#player')?.dispatchEvent(new Event('timeupdate'));
  }
  return { markup, init, updateRu, stop, translation:i => matches[i] || '' };
})();
