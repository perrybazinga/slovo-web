const study = (() => {
  const bank = slovoFrequency.map(([word, translation, level, topic], i) => ({
    word,
    translation,
    level,
    rank: i + 1,
    context: slovoExamples[word.toLowerCase()]?.[0] || '',
    topic,
  }));
  const lessons = thematicLessons.map((lesson) => ({
    id: lesson.id,
    terms: lesson.words.map(([word, translation, context]) => ({
      word,
      translation,
      context,
    })),
  }));
  function reviewPool() {
    return unique(
      [
        ...bank,
        ...usefulWords,
        ...lessons.flatMap((l) => l.terms),
        ...words,
      ].filter(record),
    );
  }
  let wordKind = '',
    wordState = '',
    wordOrder = 'recent',
    wordOffset = 0;
  function resetWordFilters(){
    wordFilter=wordKind=wordState='';
    wordOffset=0;
  }
  function savedTraining(){
    return unique(savedEntries().filter(w=>!learnedTalk(w) && (!skipKnown||!mastered(w))));
  }
  function savedEntries() {
    const q = norm(wordFilter);
    const entries = words
      .map((w, index) => ({ ...w, index }))
      .filter((w) => {
        const phrase = /\s/.test(w.word.trim());
        return (
          wordFolders.inFolder(w) && (!wordKind || phrase === (wordKind === 'phrase')) &&
          (!wordState ||
            (wordState === 'Выучено' ? mastered(w) : wordState === 'errors'
              ? record(w)?.error
              : status(w) === wordState)) &&
          (!q ||
            norm([w.word, w.translation, w.context || '', w.mnemonic || ''].join(' ')).includes(
              q,
            ))
        );
      });
    if (wordOrder === 'alpha')
      entries.sort((a, b) => a.word.localeCompare(b.word, 'en'));
    else if (wordOrder === 'recent') entries.reverse();
    return pendingFirst(entries, q);
  }
  function association(w) {
    const text = w.mnemonic || words.find(entry => entry.mnemonic && id(entry) === id(w))?.mnemonic;
    return text ? `<details class="word-memory"><summary>Моя ассоциация</summary><p>${esc(text)}</p></details>` : '';
  }
  function entryList() {
    const items = savedEntries();
    if (wordOffset >= items.length) wordOffset = 0;
    if (!items.length)
      return `<div class="my-empty">Совпадений нет. ${btn('clear', 'Сбросить фильтры')}</div>`;
    return `<div class="my-count"><span>Найдено · ${items.length}</span><span>${wordOffset + 1}–${Math.min(wordOffset + 40, items.length)} из ${items.length}</span></div>
      ${items
        .slice(wordOffset, wordOffset + 40)
        .map(
          (
            w,
          ) => `<article class="my-word"><div><small>${record(w)?.error ? 'Работа над ошибками' : status(w)}${record(w) && !due(w) ? ' · ' + new Date(record(w).next).toLocaleDateString('ru-RU') : ''}</small>
      <h3 lang="en">${esc(w.word)}</h3><span>${esc(w.translation)}</span>${association(w)}${example(w)}</div>
      <div class="my-actions"><select aria-label="Папка для ${esc(w.word)}" data-wf-move="${w.index}">${wordFolders.options(w.folder)}</select>${markButton(w, 'personal-' + w.index)}${btn('say-' + w.index, '▷ Слушать')}<button data-edit="${w.index}">Изменить</button><button data-study="remove-${w.index}">Удалить</button></div></article>`,
        )
        .join('')}
      <div class="st-tools">${wordOffset > 0 ? btn('earlier', '← Назад') : ''}${wordOffset + 40 < items.length ? btn('later', 'Далее →') : ''}</div>`;
  }
  function savedPage() {
    const select = (k, current, opts) =>
      `<select id="my-${k}" aria-label="${opts[0][1]}">${opts.map(([value, name]) => `<option value="${value}" ${value === current ? 'selected' : ''}>${name}</option>`).join('')}</select>`;
    const foldersPanel=wordFolders.panel(masteryStats);
    const collection=wordFolders.items();
    const count = collection.length;
    return `<div class="my-library">${heading('ЛИЧНАЯ КОЛЛЕКЦИЯ', 'Мой словарь', `<span class="wf-totals"><span>Всего записей · ${words.length}</span><span id="wf-learned" role="status" aria-atomic="true">✓ Выучено · ${words.filter(mastered).length}</span><span>К повторению · ${words.filter(due).length}</span></span>`)}
    <div id="wf-panel">${foldersPanel}</div>
    <div class="my-title"><h2>${esc(wordFolders.active===null?'Слова и фразы':wordFolders.active||'Без папки')}</h2><button class="primary" id="add-word">＋ Добавить</button></div>
    <div class="mastery" aria-live="polite">${masteryBar(collection)}</div><div class="my-layout"><section>
    <div class="my-filters" ${count ? '' : 'hidden'}>
    <input id="word-search" type="search" placeholder="Слово, перевод или ассоциация" value="${esc(wordFilter)}" aria-label="Поиск по словарю">
    ${select('kind', wordKind, [
      ['', 'Все записи'],
      ['word', 'Слова'],
      ['phrase', 'Фразы'],
    ])}
    ${select('state', wordState, [
      ['', 'Все статусы'],
      ['Новое', 'Новое'],
      ['Учу', 'Учу'],
      ['Повторить', 'Повторить'],
      ['Закреплено', 'Закреплено'],
      ['Выучено', 'Выучено'],
      ['errors', 'Ошибки'],
    ])}
    ${select('order', wordOrder, [
      ['recent', 'Сначала новые'],
      ['old', 'Сначала старые'],
      ['alpha', 'По алфавиту'],
    ])}</div>
    <div id="my-results">${count ? entryList() : `<div class="my-empty"><h3>Здесь пока нет слов</h3><p>Нажмите «Добавить» или откройте «Все слова» и выберите нужную папку под карточкой.</p><div class="st-tools">${btn('library', 'Выбрать подборку', true)}${btn('watch', 'Смотреть видео')}</div></div>`}</div></section>
    <section class="training-plan"><div class="eyebrow">ПРАКТИКА</div><h3>${count ? 'Повторить слова' : 'Первое занятие'}</h3>
    ${count ? `<label class="wf-skip"><input type="checkbox" id="wf-skip" ${skipKnown?'checked':''}> Пропускать выученные</label><p id="my-summary" aria-live="polite"></p>${controls(true)}` : btn('openpractice', 'Открыть тренажёры →', true)}
    <details class="my-files"><summary>Импорт и экспорт</summary><label class="upload">Импорт словаря или копии<input id="import-words" type="file" accept=".json,application/json"></label><button class="secondary" id="export-words">Экспорт словаря</button><button class="secondary" id="export-progress">Скачать словарь и прогресс</button><p>Копия включает папки, отметки, повторения, результаты грамматики и заметки к урокам. При смене адреса сайта или браузера скачайте копию на старом сайте и выберите «Импорт словаря или копии» на новом. В нём есть личные записи.</p></details>
    </section></div></div>`;
  }
  function syncSaved() {
    if (!$('#my-summary')) return;
    const items = savedTraining();
    const select = $('#st-mode');
    select.querySelector('[value="order"]').disabled = !items.some(canOrder);
    select.querySelector('[value="gap"]').disabled = !items.some(gap);
    select.querySelector('[value="pairs"]').disabled =
      new Set(items.map((w) => norm(w.translation))).size < 2 ||
      new Set(items.map((w) => norm(w.word))).size < 2;
    if (select.selectedOptions[0]?.disabled) select.value = 'mix';
    const available = items.filter((w) =>
      select.value === 'gap'
        ? gap(w)
        : select.value === 'order'
          ? canOrder(w)
          : true,
    ).length;
    $('#my-summary').textContent = available
      ? 'Карточек · ' + available + '. За занятие до пяти.'
      : skipKnown&&savedEntries().length?'Всё выучено. Снимите отметку для повторения.':'Выберите записи для занятия.';
    $('.my-library [data-study="learn"]').disabled = !available;
  }
  function filterSaved() {
    wordFilter = $('#word-search').value;
    wordKind = $('#my-kind').value;
    wordState = $('#my-state').value;
    wordOrder = $('#my-order').value;
    wordOffset = 0;
    $('#my-results').innerHTML = entryList();
    syncSaved();
  }
  function selection() {
    if (page === 'sheets') return sheets[sheetPage].items.map(([word,translation,context])=>({word,translation,context}));
    if (page === 'words') return savedTraining();
    if (page === 'lessons')
      return lessons.find((l) => l.id === thematicLessonId).terms;
    if (page === 'practice') return trainingPool();
    if (size) return filtered();
    return unique(
      [
        ...document.querySelectorAll(
          '.vocab-list-entry:not([hidden]) [data-vocab-entry]',
        ),
      ].map((button) => usefulWords[button.dataset.vocabEntry]),
    );
  }
  const key = 'slovo-study-v1';
  const norm = (s) =>
    s
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/, '');
  const id = (w) => JSON.stringify([norm(w.word), norm(w.translation)]);
  // Manual mastery is independent of the spaced repetition schedule.
  const masteryKey = 'slovo-mastery-v1';
  const backupKey = 'slovo-mastery-copy-v1';
  function readMarks(){
    for(const key of [masteryKey,backupKey]){
      try{
        const raw=learnerStore.getItem(key);
        if(raw===null)continue;
        const entries=JSON.parse(raw);
        if(!Array.isArray(entries))continue;
        const valid=entries.filter(item=>{
          try{const pair=JSON.parse(item);return Array.isArray(pair)&&pair.length===2&&pair.every(s=>typeof s==='string')}
          catch{return false}
        });
        if(valid.length!==entries.length)continue;
        // An intentional empty array is authoritative. Never resurrect unchecked words.
        try{
          const other=key===masteryKey?backupKey:masteryKey;
          if(learnerStore.getItem(other)!==raw)learnerStore.setItem(other,raw);
        }catch{}
        return new Set(valid);
      }catch{}
    }
    return new Set();
  }
  let marks=readMarks();
  function writeMarks(next){
    const raw=JSON.stringify([...next]);
    learnerStore.setItem(masteryKey,raw);
    marks=next;
    try{learnerStore.setItem(backupKey,raw)}catch{
      learnerStore.removeItem(backupKey);
    }
  }
  const mastered = (w) => marks.has(id(w));
  const talkIds = new Set(conversationSets.flatMap(set=>set.items.map(id)));
  const learnedTalk = w => mastered(w) && talkIds.has(id(w));
  function syncMarks(){
    const next=readMarks();
    if(next.size===marks.size&&[...next].every(k=>marks.has(k)))return;
    marks=next;
    refreshMasteryViews();
  }
  function refreshMasteryViews(){
    if(page==='words')render();
    if(page==='vocab'){
      if($('.lex #st-rows'))refresh();
      else refreshConversation();
    }
    if(page==='practice'&&$('#drill-source'))updatePlan();
    if(learnedDialog?.open)drawLearned();
  }
  window.addEventListener('storage',e=>{
    if(e.key===learnerStore.key(masteryKey)&&e.storageArea===localStorage)syncMarks();
  });
  window.addEventListener('pageshow',syncMarks);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncMarks()});

  let learnedDialog, onlyCollection=false, visibleLearned=[];
  const indexIcon=path=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
  function drawLearned(reset=false){
    const find=s=>learnedDialog.querySelector(s);
    const saved=new Set(words.map(id));
    const catalog=new Map([...bank,...usefulWords,...words].map(w=>[id(w),w]));
    const all=[...marks].reverse().map(k=>{
      const [word,translation]=JSON.parse(k);
      return catalog.get(k)||{word,translation};
    });
    const collection=$('.lex #st-rows')?scope().filter(mastered):null;
    const inScope=onlyCollection&&collection?collection:all;
    const search=norm(find('input').value);
    visibleLearned=inScope.filter(w=>norm(w.word+' '+w.translation).includes(search));
    find('[data-tabs]').hidden=!collection;
    find('[data-all]').textContent='Все · '+all.length;
    find('[data-scope]').textContent='В подборке · '+(collection?.length||0);
    find('[data-scope]').setAttribute('aria-pressed',String(onlyCollection));
    find('[data-all]').setAttribute('aria-pressed',String(!onlyCollection));
    find('#learned-title').textContent='Выученные · '+inScope.length;
    const list=find('ul'),top=reset?0:list.scrollTop;
    list.innerHTML=visibleLearned.map((w,i)=>{
      const added=saved.has(id(w));
      return `<li><div><strong lang="en">${esc(w.word)}</strong><span>${esc(w.translation)}</span></div>
        <button data-repeat="${i}" aria-label="Вернуть в изучение · ${esc(w.word)}">${indexIcon('M4 10a8 8 0 1 1 1 7M4 4v6h6')}Снова учить</button>
        <button data-collect="${i}" ${added?'disabled':''}>${added?indexIcon('M4 12l5 5L20 6')+'В словаре':indexIcon('M12 5v14M5 12h14')+'В словарь'}</button></li>`;
    }).join('') || '<li>'+(search?'Совпадений нет':'Здесь появятся слова и фразы, которые вы отметите галочкой.')+'</li>';
    list.scrollTop=top;
  }
  function returnToStudy(entry,button){
    button.disabled=true;
    const apply=()=>{
      const next=readMarks();
      next.delete(id(entry));
      writeMarks(next);
      refreshMasteryViews();
      learnedDialog.querySelector('[role=status]').textContent='Снова в изучении · '+entry.word;
    };
    const failed=()=>{
      button.disabled=false;
      learnedDialog.querySelector('[role=status]').textContent='Не удалось обновить отметку';
    };
    if(navigator.locks)navigator.locks.request(learnerStore.key(masteryKey),apply).catch(failed);
    else try{apply()}catch{failed()}
  }
  function showLearned(){
    if(!learnedDialog){
      learnedDialog=document.createElement('dialog');
      learnedDialog.className='learned-index';
      learnedDialog.setAttribute('aria-labelledby','learned-title');
      learnedDialog.innerHTML=`<div>
        <div class="li-cover"><h2 id="learned-title"></h2><button class="close" aria-label="Закрыть">×</button></div>
        <div class="li-tools"><label>${indexIcon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6')}<input type="search" aria-label="Поиск по выученным" placeholder="Слово или перевод"></label>
        <div data-tabs><button data-all></button><button data-scope></button></div></div>
        <ul></ul>
        <div class="li-foot"><small role="status"></small><button data-copy-progress title="Для переноса откройте «Мой словарь» → «Импорт и экспорт»">${indexIcon('M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4')}Скачать копию прогресса</button></div></div>`;
      document.body.append(learnedDialog);
      const find=s=>learnedDialog.querySelector(s);
      find('.close').onclick=()=>learnedDialog.close();
      find('[data-tabs]').onclick=e=>{
        if(!e.target.closest('button'))return;
        onlyCollection=e.target.hasAttribute('data-scope');
        drawLearned(true);
      };
      find('input').oninput=()=>drawLearned(true);
      find('[data-copy-progress]').onclick=()=>learningTransfer.download(true);
      find('ul').onclick=e=>{
        const button=e.target.closest('button');
        if(!button||button.disabled)return;
        if(button.hasAttribute('data-repeat'))return returnToStudy(visibleLearned[button.dataset.repeat],button);
        const w=visibleLearned[button.dataset.collect];
        $('#word-dialog').addEventListener('close',()=>drawLearned(),{once:true});
        openWord(w.word,w.context||'',null,w.translation);
      };
    }
    onlyCollection=!!$('.lex #st-rows');
    learnedDialog.querySelector('input').value='';
    learnedDialog.querySelector('[role=status]').textContent='Профиль · '+learnerStore.name;
    drawLearned(true);
    learnedDialog.showModal();
  }
  function pendingFirst(items, search) {
    if (search) {
      // A direct lookup must stay visible even for mastered short words like "I".
      const exact = items.filter(w=>norm(w.word)===search);
      if (exact.length) return exact.concat(pendingFirst(items.filter(w=>norm(w.word)!==search)));
    }
    if (!marks.size) return items;
    const pending = [], done = [];
    for (const w of items) (mastered(w) ? done : pending).push(w);
    return pending.concat(done);
  }
  function masteryStats(items) {
    const count = items.filter(mastered).length;
    const percent = (count / (items.length || 1)).toLocaleString('ru-RU', {
      style: 'percent', maximumFractionDigits: 2,
    }).replace(/\s/g, '');
    return { count, percent };
  }
  function masteryBar(items) {
    const { count, percent } = masteryStats(items);
    return `<strong>${percent}</strong><span>Освоено ${count} из ${items.length}</span>${meter(count, items.length || 1)}<button type="button" class="learned-open" data-study="masterylist">Выученные</button>`;
  }
  const scope = () => bank.slice(0, size).filter(w => !topic || w.topic === topic);
  function markButton(w, action) {
    const done = mastered(w);
    return `<button type="button" class="mark-word" aria-pressed="${done}" data-study="${action}" aria-label="${done ? 'Вернуть в изучение' : 'Выучила'} · ${esc(w.word)}">${done ? '↶ Вернуть в изучение' : '✓ Выучила'}</button>`;
  }
  const unique = (rows) => [...new Map(rows.map((w) => [id(w), w])).values()];
  const today = () => new Date().toLocaleDateString('sv-SE');
  let log;
  try {
    log = JSON.parse(learnerStore.getItem(key));
  } catch {}
  if (!log?.cards) log = { cards: {} };
  // Carry existing repetitions forward when a dictionary gloss was corrected.
  for (const w of bank) {
    const old = previousGloss[w.word.toLowerCase()];
    if (typeof old !== 'string') continue;
    const prior = log.cards[id({ ...w, translation: old })];
    if (prior && !log.cards[id(w)]) log.cards[id(w)] = prior;
  }
  const record = (w) => log.cards[id(w)];
  const due = (w) => record(w)?.next <= Date.now();
  const status = (w) =>
    !record(w)
      ? 'Новое'
      : due(w)
        ? 'Повторить'
        : record(w).step >= 3
          ? 'Закреплено'
          : 'Учу';
  const esc = (s) => escapeHTML(s);
  const link = (w) =>
    `<a target="_blank" rel="noopener" href="https://dictionary.cambridge.org/dictionary/english/?q=${encodeURIComponent(w.word)}">Cambridge ↗</a>`;
  const btn = (action, text, primary = false) =>
    `<button type="button" class="${primary ? 'primary' : 'secondary'}" data-study="${action}">${text}</button>`;
  const meter = (n, total) =>
    `<progress value="${n}" max="${total}" aria-label="Прогресс"></progress>`;
  const modes = [
    ['mix', 'Смешанная'],
    ['cards', 'Карточки'],
    ['order', 'Собрать фразу'],
    ['choice', 'Выбор перевода'],
    ['pairs', 'Найти пары'],
    ['write', 'Письмо'],
    ['listen', 'Диктант'],
    ['gap', 'Пропуски в контексте'],
  ];
  const controls = (personal = false) =>
    `<div class="st-tools"><select aria-label="Вид упражнения" id="st-mode">${modes
      .filter(([k]) => personal || !['gap', 'order'].includes(k))
      .map(([k, v]) => `<option value="${k}">${v}</option>`)
      .join('')}</select>${btn('learn', 'Начать занятие →', true)}</div>`;
  // Topic keys are stable across all three nested frequency ranges.
  const themes = [
    ['Истории', 'Stories'],
    ['Путешествия', 'Travel'],
    ['Общение', 'Conversation'],
    ['Работа', 'Work'],
    ['Природа и животные', 'Nature'],
    ['Еда и напитки', 'Food & drink'],
    ['Дом и быт', 'Home'],
    ['Люди и отношения', 'People'],
    ['Характер и чувства', 'Feelings'],
    ['Учёба', 'Study'],
    ['Одежда и внешность', 'Style'],
    ['Тело и здоровье', 'Health'],
    ['Деньги и покупки', 'Shopping'],
    ['Спорт и игры', 'Sport'],
    ['Технологии', 'Technology'],
    ['Время и числа', 'Time & numbers'],
    ['Общество', 'Society'],
    ['Закон и безопасность', 'Law'],
    ['Действия', 'Actions'],
    ['Описание', 'Descriptions'],
    ['Связки', 'Connectors'],
    ['Наречия', 'Adverbs'],
    ['Предлоги', 'Prepositions'],
    ['Местоимения и артикли', 'Pronouns & articles'],
    ['Понятия и явления', 'Concepts'],
  ];
  // Each miniature uses a shared palette over the same perforated paper.
  const stamp = (() => {
    const cream = '#fff8df', red = '#b92d48', blue = '#7495b8', gold = '#edb76a';
    const ink = (fill, d) => `<path fill="${fill}" d="${d}"/>`;
    const line = d => ink('none', d);
    const dot = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
    const motifs = {
      Stories: ink(red,'M6 17L25 20L44 17V40L25 43L6 40Z') +
        ink(cream,'M25 18Q18 12 9 14V36Q18 34 25 40Q32 34 41 36V14Q32 12 25 18Z') +
        line('M25 18V40M13 21l8 2m-8 3 8 2m8-5 7-2m-7 7 6-2') + ink(red,'M31 14V9H37V19L34 16L31 19Z'),
      Travel: line('M18 18V11H31V18M12 41v2m26-2v2') +
        ink(gold,'M9 17H41Q45 17 45 21V36Q45 40 41 40H9Q5 40 5 36V21Q5 17 9 17Z') +
        ink(red,'M12 17h4v23h-4zM34 17h4v23h-4z') + ink(cream,'M19 26l10-4 3 8-10 4Z'),
      Conversation: ink(blue,'M38 20Q46 21 45 30T39 38L41 44L31 39H23Q15 38 15 31Z') +
        ink(cream,'M14 10H28Q38 10 38 21T28 32H20L10 38L12 31Q5 30 5 21T14 10Z') + [14,21,28].map(x=>dot(x,21,1.6,red)).join(''),
      Work: line('M18 16V10H32V16') + ink(red,'M6 17H44V40H6Z') +
        ink(blue,'M5 16H45V27L25 32L5 27Z') + ink(gold,'M22 27h6v7h-6Z'),
      Nature: dot(34,12,6,gold) + ink(blue,'M5 38L22 11L30 26L37 19L46 38Z') +
        ink(cream,'M15 22L22 11L29 24L22 20L20 24Z') + ink('#678273','M5 34Q22 27 45 40H5Z') +
        ink('#39685e','M12 13L5 25H8L3 33H21L16 25H19Z') + line('M12 30V42'),
      'Food & drink': ink(gold,'M5 38Q25 47 45 38Z') + line('M35 21Q47 17 43 27Q42 31 34 31M16 15c5-4-4-5 1-9m8 9c6-4-4-6 2-10') +
        ink(red,'M8 19H37Q36 39 23 39Q9 39 8 19Z') + ink(cream,'M22 33Q12 25 19 24L22 26Q28 21 28 27Z'),
      Home: ink(cream,'M10 22L25 10L40 22V41H10Z') + ink(red,'M4 23L25 6L46 23L42 26L25 13L8 26Z') +
        ink(blue,'M16 41V28H24V41M29 27h7v7h-7Z') + line('M6 41H44'),
      People: ink(blue,'M20 40Q21 27 33 27Q45 27 46 40Z') + dot(33,19,7,gold) +
        ink(red,'M4 40Q4 25 17 25Q30 25 30 40Z') + dot(17,16,8,cream) + line('M12 27l5 6 5-6'),
      Feelings: ink(cream,'M5 16H45V40H5Z') + line('M5 40L23 24H27L45 40M5 16L25 31L45 16') +
        ink(red,'M25 25C3 11 19 3 25 11C31 3 47 11 25 25Z'),
      Study: ink(blue,'M12 22V34Q25 44 38 34V22Z') + ink(red,'M3 19L25 9L47 19L25 29Z') +
        line('M25 19L42 22V35') + dot(42,36,2,gold) + dot(25,19,2,gold),
      Style: ink(red,'M16 9L21 7Q25 16 29 7L34 9L45 20L38 27L34 23V42H16V23L12 27L5 20Z') +
        ink(cream,'M16 29H34V34H16Z') + line('M16 38H34M21 13Q25 18 29 13'),
      Health: ink(cream,'M25 43C-14 16 13 0 25 15C37 0 64 16 25 43Z') + ink(red,'M22 18h6v6h6v6h-6v6h-6v-6h-6v-6h6Z'),
      Shopping: ink(blue,'M11 17H39L44 42H6Z') + ink(cream,'M11 17H32L36 42H6Z') +
        line('M16 21V13A6 6 0 0 1 28 13V21') + ink(red,'M27 21L34 20L39 28L32 32L26 25Z'),
      Sport: dot(25,25,18,gold) + line('M7 25H43M25 7V43M12 13Q27 25 12 37M38 13Q23 25 38 37'),
      Technology: ink(blue,'M8 10H42V35H8Z') + ink(cream,'M12 14H38V31H12ZM8 35H42L47 40H3Z') +
        ink(red,'M21 17L31 24L26 25L24 30Z'),
      'Time & numbers': ink(red,'M6 17Q6 2 20 7ZM30 7Q44 2 44 17Z') + line('M16 39L12 44M34 39L38 44') +
        dot(25,26,16,cream) + line('M25 14V26L33 30M13 26H15M35 26H37M25 36V38') + dot(25,26,2,red),
      Society: ink(cream,'M9 20H41V37H9Z') + ink(red,'M5 19L25 7L45 19Z') +
        dot(25,14,2,gold) + line('M14 20V37M20 20V37M30 20V37M36 20V37') + ink(blue,'M5 37H45V42H5Z'),
      Law: ink(blue,'M25 6L42 13Q42 35 25 44Q8 35 8 13Z') + ink(cream,'M25 11L37 16Q37 32 25 38Q13 32 13 16Z') + line('M19 24L24 29L32 19'),
      Actions: ink(gold,'M28 5L10 29H23L19 45L40 19H27Z') + line('M6 17H12M10 10L15 13M37 33H44M34 38L39 42'),
      Descriptions: ink(gold,'M8 42L11 31L34 8L42 16L19 39Z') + ink(red,'M30 12L37 5L45 13L38 20Z') +
        line('M11 31L19 39M9 38L12 41M16 32L33 15M23 42H43'),
      Connectors: ink(blue,'M19 22L29 12A9 9 0 0 1 42 25L32 35L28 31L38 21A3.5 3.5 0 0 0 33 16L23 26Z') +
        ink(red,'M31 28L21 38A9 9 0 0 1 8 25L18 15L22 19L12 29A3.5 3.5 0 0 0 17 34L27 24Z') + line('M17 33L33 17'),
      Adverbs: ink(cream,'M6 34A19 19 0 0 1 44 34Z') + line('M11 27H14M16 19L18 22M25 16V19M35 19L33 22M40 27H37') +
        ink(red,'M21 33L34 23L28 34Z') + dot(25,33,3,gold) + line('M10 40H40'),
      Prepositions: ink(cream,'M5 27L17 23L32 27L44 23V39L32 43L17 39L5 43Z') + line('M17 24V39M32 27V43') +
        ink(red,'M25 34Q5 8 25 6Q45 8 25 34Z') + dot(25,16,4,cream),
      'Pronouns & articles': ink(blue,'M21 15L41 10L46 37L26 41Z') + ink(cream,'M6 10H29V39H6Z') +
        line('M11 32L17 17H18L24 32M14 27H21M34 22Q40 20 40 26L41 31M40 26Q33 26 35 30Q37 33 40 29'),
      Concepts: ink(gold,'M19 34Q18 29 14 25A14 14 0 1 1 36 25Q32 29 31 34Z') + ink(cream,'M19 34H31L29 42H21Z') +
        line('M22 33L20 20L25 24L30 20L28 33M20 38H30M6 12L3 10M44 12L47 10M5 22H2M45 22H48'),
    };
    return name => `<i class="postal" aria-hidden="true"><svg viewBox="0 0 50 50">${motifs[name]}</svg></i>`;
  })();
  let topic = '',
    range = 5000,
    needle = '';
  const rangeOptions = (n) =>
    [1000, 3000, 5000]
      .map(
        (num) =>
          `<option value="${num}" ${n === num ? 'selected' : ''}>Первые ${num.toLocaleString('ru-RU')}</option>`,
      )
      .join('');
  function gallery() {
    return `<section class="topic-library"><div class="st-head"><div><div class="eyebrow">ТЕМАТИЧЕСКИЙ УКАЗАТЕЛЬ</div><h2>Слова по темам</h2></div><div class="st-tools"><input id="theme-search" type="search" aria-label="Поиск по темам и словам" placeholder="Тема, слово или перевод" value="${esc(needle)}"><select id="theme-range" aria-label="Словарь для подборок">${rangeOptions(range)}</select></div></div><div id="theme-grid">${tiles()}</div></section>`;
  }
  const highlights = {
    Истории: ['story', 'film', 'scene', 'book', 'character'],
    Путешествия: ['trip', 'train', 'hotel'],
    Общение: ['say', 'tell', 'ask', 'speak'],
    'Одежда и внешность': ['wear', 'dress', 'hair', 'shirt'],
    'Тело и здоровье': ['heart', 'doctor', 'hand'],
    'Люди и отношения': ['friend', 'family', 'people'],
    'Природа и животные': ['sun', 'water', 'tree'],
  };
  function tiles() {
    const groups = new Map(themes.map(([name, en]) => [name, []]));
    for (const word of bank.slice(0, range)) groups.get(word.topic).push(word);
    const cards = themes
      .map(([name, en], i) => {
        const group = groups.get(name);
        const match = norm(name + ' ' + en).includes(needle)
          ? group
          : group.filter((w) =>
              norm(w.word + ' ' + w.translation).includes(needle),
            );
        if (!match.length) return '';
        const preview = [
          ...new Set([
            ...(highlights[name] || [])
              .map((word) => match.find((w) => w.word === word))
              .filter(Boolean),
            ...match.slice(0, 3),
          ]),
        ];
        return `<button data-study="topic-${i}" class="theme-card">${stamp(en)}<span><small>${en}</small><strong>${name}</strong><em>${preview
          .slice(0, 3)
          .map((w) => esc(w.word))
          .join(' · ')}</em></span><b>${match.length}</b></button>`;
      })
      .join('');
    return (
      cards ||
      '<p>Совпадений нет. Измените запрос или выберите более крупную папку.</p>'
    );
  }
  let sourceFilter, size, query, level, state, offset, session;
  function reset() {
    sourceFilter = '';
    topic = '';
    range = 5000;
    needle = '';
    size = 0;
    query = '';
    level = '';
    state = '';
    offset = 0;
  }
  reset();
  function folders() {
    return `<section class="st-library"><div class="eyebrow">СЛОВАРНАЯ ПОЛКА · ENGLISH VOCABULARY PROFILE</div><div class="st-folders">${[
      1000, 3000, 5000,
    ]
      .map((n, i) => {
        const items = bank.slice(0, n),
          seen = items.filter(record).length,
          done = masteryStats(items);
        return `<button class="st-folder" data-study="open-${n}"><span>VOL. 0${i + 1}　 /　${['Основа', 'Расширение', 'Полный набор'][i]}</span><strong>${n.toLocaleString('ru-RU')} слов</strong><span>Освоено ${done.percent} · ${done.count} из ${n}</span>${meter(done.count, n)}<span>Начато ${seen} · Повторить ${items.filter(due).length}　↗</span></button>`;
      })
      .join(
        '',
      )}</div><details><summary>Как устроены подборки и откуда слова</summary><p>Каждая следующая папка включает предыдущую. Прогресс общий. Порядок YapSlay основан на частоте в субтитрах OpenSubtitles, а не на рейтинге Cambridge. Уровень соответствует самому раннему значению в English Vocabulary Profile. У перевода он может отличаться.</p><p>Слова из <a href="https://github.com/yuchen-lea/english-wordlists/blob/main/CEFR-EVP-British-English.csv">EVP</a>, частота из <a href="https://github.com/hermitdave/FrequencyWords">FrequencyWords</a>. Переводы <a href="https://freedict.org/">FreeDict</a> © Wiktionary contributors и Karl Bartel (WikDict), отобраны автоматически и частично исправлены. <a href="FREQUENCY.md">Источники и изменения</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p></details></section>`;
  }
  // Only index subtitles already opened in this tab. The translation is a
  // time-aligned line, not necessarily the same sense as the dictionary gloss.
  let lastEn,
    lastRu,
    clips = new Map();
  function indexClips() {
    if (lastEn === cues && lastRu === ruCues) return;
    lastEn = cues;
    lastRu = ruCues;
    clips.clear();
    const ru = ruCues.slice().sort((a, b) => a.start - b.start);
    let cursor = 0;
    for (const cue of cues.slice().sort((a, b) => a.start - b.start)) {
      if (cue.text.length > 175 || cue.end <= cue.start) continue;
      while (cursor < ru.length && ru[cursor].end <= cue.start) cursor++;
      let overlap = 0,
        translation = '';
      for (let j = cursor; j < ru.length && ru[j].start < cue.end; j++) {
        const span =
          Math.min(ru[j].end, cue.end) - Math.max(ru[j].start, cue.start);
        if (span > overlap) {
          translation = ru[j].text;
          overlap = span;
        }
      }
      const tokens = cue.text.toLowerCase().match(/[a-z]+/g) || [];
      if (tokens.length < 2) continue;
      for (const token of tokens) {
        const prior = clips.get(token);
        if (!prior || (!prior.translation && translation))
          clips.set(token, { ...cue, translation });
      }
    }
  }
  function clipExample(w) {
    if (!w.rank) return '';
    const cue = clips.get(w.word.toLowerCase());
    if (!cue) return '';
    return `<details class="st-clip"><summary>Из моих субтитров · ${time(cue.start)}</summary><small>${esc(subtitleName)}</small><p lang="en">${esc(cue.text)}</p>${cue.translation ? '<p>' + esc(cue.translation) + '</p>' : ''}<small>Совпадение по написанию. Значение в сцене может отличаться.</small></details>`;
  }
  function filtered() {
    indexClips();
    return bank
      .slice(0, size)
      .filter(
        (w) =>
          (!sourceFilter ||
            (sourceFilter === 'movie'
              ? slovoExamples[w.word.toLowerCase()].length === 3
              : clips.has(w.word.toLowerCase()))) &&
          (!topic || w.topic === topic) &&
          (!level || level === w.level) &&
          (!state || (state === 'Выучено' ? mastered(w) : status(w) === state)) &&
          (!query || norm(w.word + ' ' + w.translation).includes(query)),
      );
  }
  function list() {
    return `<section class="st-list lex">
      <div class="lex-top"><div>${btn('back', '← Все подборки')}<h1>${esc(topic) || size.toLocaleString('ru-RU') + ' слов'}</h1></div>
      <div class="lex-lesson"><small>ТРЕНИРОВКА ПО ВЫБОРКЕ</small>${controls(filtered().some(gap))}</div></div>
      <div class="mastery" aria-live="polite">${masteryBar(scope())}</div>
      <div class="lex-search">
        <input id="st-find" type="search" aria-label="Найти слово или перевод" placeholder="Поиск по слову или переводу" value="${esc(query)}">
        <select aria-label="Тема" id="st-topic"><option value="">Все темы</option>${themes.map(([name]) => `<option ${topic === name ? 'selected' : ''}>${name}</option>`).join('')}</select>
        <button data-study="filters" aria-expanded="false">Фильтры <span id="lex-count"></span> ▾</button>
        <button data-study="mask" aria-pressed="false">Скрыть перевод</button>
      </div>
      <div class="lex-more" hidden><select id="st-size" aria-label="Размер словаря">${rangeOptions(size)}</select><select id="st-source" aria-label="Источник примера"><option value="">Все примеры</option><option value="movie" ${sourceFilter === 'movie' ? 'selected' : ''}>Из фильма · Tears of Steel</option><option value="mine" ${sourceFilter === 'mine' ? 'selected' : ''}>Есть в моих субтитрах</option></select>${[
        ['level', 'Все уровни', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
        ['state', 'Все слова', 'Новое', 'Учу', 'Повторить', 'Закреплено', 'Выучено'],
      ]
        .map(
          ([k, title, ...opts]) =>
            `<select id="st-${k}" aria-label="${title}"><option value="">${title}</option>${opts.map((o) => `<option ${o === (k === 'level' ? level : state) ? 'selected' : ''}>${o}</option>`).join('')}</select>`,
        )
        .join('')}</div>
      <div id="st-rows">${rows()}</div></section>`;
  }
  function example(w) {
    if (!w.context) return '';
    const data = slovoExamples[w.word.toLowerCase()];
    if (!Array.isArray(data) || data[0] !== w.context)
      return (
        '<p lang="en">' + esc(w.context) + studio.sound(w.context) + '</p>'
      );
    const [line, ru, origin, author, ruId, translator] = data;
    const source = ruId
      ? `<a href="https://tatoeba.org/en/sentences/show/${origin}" target="_blank" rel="noopener">Tatoeba · ${esc(author)}</a> / <a href="https://tatoeba.org/ru/sentences/show/${ruId}" target="_blank" rel="noopener">${esc(translator)}</a> · <a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank" rel="noopener">CC BY 2.0 FR</a>`
      : origin
        ? `<a href="https://studio.blender.org/projects/tears-of-steel/" target="_blank" rel="noopener">Tears of Steel · ${esc(origin)} ↗</a> · Blender Foundation · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a> · перевод YapSlay`
        : 'Учебный пример YapSlay';
    const start = line
      .toLowerCase()
      .search(new RegExp('(?<![a-z])' + w.word.toLowerCase() + '(?![a-z])'));
    const end = start + w.word.length;
    const text =
      start < 0
        ? esc(line)
        : esc(line.slice(0, start)) +
          '<mark>' +
          esc(line.slice(start, end)) +
          '</mark>' +
          esc(line.slice(end));
    return `<div class="st-example"><p lang="en">${text} ${studio.sound(line)}</p><details><summary>Перевод фразы</summary><div>${esc(ru)}</div></details><small>${source}</small>${clipExample(w)}</div>`;
  }
  function rows() {
    const items = pendingFirst(filtered(), query),
      saved = new Set(words.map(id));
    if (offset >= items.length) offset = Math.max(0, Math.floor((items.length - 1) / 50) * 50);
    if (sourceFilter === 'mine' && !cues.length)
      return (
        '<p>В разделе «Просмотр» откройте английские субтитры SRT или VTT. Русские можно добавить второй дорожкой.</p>' +
        btn('watch', 'Перейти к просмотру')
      );
    if (!items.length)
      return '<p>Совпадений нет. Измените поиск или фильтры.</p>';
    const nav = `<div class="st-tools">${offset ? btn('prev', '← Назад') : ''}<span>${offset + 1}–${Math.min(offset + 50, items.length)} из ${items.length}</span>${offset + 50 < items.length ? btn('next', 'Далее →') : ''}</div>`;
    return (
      nav +
      items
        .slice(offset, offset + 50)
        .map(
          (w) =>
            `<article class="st-row"><div class="lex-meta"><span>${w.level}</span><div>${esc(w.topic)} · № ${w.rank}</div><small>${status(w)}</small>${markButton(w, 'master-' + w.rank)}</div>
<div class="lex-term"><h3 lang="en">${esc(w.word)}</h3>${btn('hear-' + w.rank, '▷ Слушать')}</div>
<button class="lex-ru" data-study="reveal" aria-label="Показать или скрыть перевод"><span>${esc(w.translation)}</span></button>
${example(w)}
<div class="lex-foot">${link(w)}${saved.has(id(w)) ? '<span>✓ В словаре</span>' : btn('save-' + w.rank, '＋ В словарь')}</div></article>`,
        )
        .join('') +
      nav
    );
  }
  const exercises = [
    [
      'mix',
      'Смешанная',
      'От знакомства к письму',
      'M3 6H6C12 6 12 18 18 18H21M17 14L21 18L17 22M3 18H6Q9 18 10 15M14 9Q16 6 18 6H21M17 2L21 6L17 10',
    ],
    [
      'cards',
      'Карточки',
      'Вспомните и проверьте себя',
      'M6 4H21V17H6ZM3 8V20H17M10 9H17M10 12H14',
    ],
    [
      'choice',
      'Выбор перевода',
      'Найдите верное значение',
      'M3 4H21V20H3ZM7 9L9 11L12 7M15 9H18M7 15H10M15 15H18',
    ],
    [
      'pairs',
      'Найти пары',
      'Соедините слова и переводы',
      'M3 4H9V10H3ZM15 4H21V10H15ZM3 14H9V20H3ZM15 14H21V20H15Z',
    ],
    [
      'listen',
      'Диктант',
      'Запишите то, что услышите',
      'M3 16V12A9 9 0 0 1 21 12V16M3 13H7V20H5Q3 20 3 18ZM21 13H17V20H19Q21 20 21 18Z',
    ],
    [
      'write',
      'Письмо',
      'Переведите на английский',
      'M3 21L5 15L17 3Q21 2 21 7L9 19ZM14 6L18 10M5 15L9 19',
    ],
    [
      'gap',
      'Пропуски',
      'Верните слово в реплику',
      'M3 5H21M3 12H6M18 12H21M3 19H17M9 10V14H15V10',
    ],
    [
      'order',
      'Собрать фразу',
      'Расставьте слова по порядку',
      'M3 5H11V10H3ZM15 5H21V10H15ZM3 14H8V19H3ZM12 14H21V19H12Z',
    ],
  ];
  let drillMode = 'mix',
    sourceId = '',
    batch = 5;
  let skipKnown=learnerStore.getItem('slovo-skip-known')==='yes';
  function trainingPool() {
    const pool=sourceWords();
    return pool.filter(w=>!learnedTalk(w) && (!skipKnown || !mastered(w)));
  }
  function sourceWords() {
    const [kind, num] = sourceId.split(':');
    if (kind === 'talk') return conversationSets[num].items;
    if (kind === 'mine') return unique(words);
    if (kind === 'folder') return unique(wordFolders.items(sourceId.slice(7)));
    if (kind === 'film')
      return bank.filter(
        (w) => slovoExamples[w.word.toLowerCase()].length === 3,
      );
    if (kind === 'topic') return bank.filter((w) => w.topic === themes[num][0]);
    if (kind === 'sky')
      return unique(usefulWords.filter((w) => w.category === skySources[num]));
    return bank.slice(0, Number(num) || 1000);
  }
  const skySources = [
    ...new Set(
      usefulWords.map((w) => w.category).filter((c) => c.includes('Skyeng')),
    ),
  ];
  const canOrder = (w) =>
    w.context &&
    w.context.trim().split(/\s+/).length >= 3 &&
    w.context.trim().split(/\s+/).length <= 14;
  function exercisesCount() {
    const pool = trainingPool();
    if (drillMode === 'pairs') {
      const chosen = [];
      for (const w of pool) {
        if (
          !chosen.some(
            (x) =>
              norm(x.word) === norm(w.word) ||
              norm(x.translation) === norm(w.translation),
          )
        )
          chosen.push(w);
        if (chosen.length === batch) break;
      }
      return chosen.length < 2 ? 0 : chosen.length;
    }
    return Math.min(
      batch,
      drillMode === 'gap'
        ? pool.filter(gap).length
        : drillMode === 'order'
          ? pool.filter(canOrder).length
          : pool.length,
    );
  }
  function updatePlan() {
    const pairs = drillMode === 'pairs';
    const talk = sourceId.startsWith('talk:');
    const longRound = pairs && talk;
    const skip = $('#skip-known');
    skip.disabled = talk;
    skip.checked = talk || skipKnown;
    if (longRound && batch < 10) batch = 10;
    if (!longRound && batch > (pairs ? 5 : 10)) batch = 5;
    for (const button of document.querySelectorAll('.gym-plan .batch button')) {
      const n = Number(button.dataset.study.split('-')[1]);
      button.hidden = longRound ? n < 10 : n > 10;
      button.disabled = button.hidden || (pairs && !longRound && n > 5);
    }
    const n = exercisesCount();
    const [, , desc] = exercises.find((x) => x[0] === drillMode);
    const label =
      drillMode === 'pairs'
        ? longRound ? 'Осталась одна карточка. Выберите режим «Карточки».' : 'Нужны два разных слова с разными переводами.'
        : drillMode === 'order'
          ? 'Нужны примеры длиной от 3 до 14 слов.'
          : 'Нужны примеры с изучаемым словом.';
    $('#plan-note').textContent = n
      ? desc +
        ' · ' +
        n +
        ' ' +
        (longRound ? (n < 5 ? 'пары' : 'пар') : n === 1 ? 'задание' : n < 5 ? 'задания' : 'заданий')
      : talk&&!trainingPool().length ? 'Всё выучено! Вернуть карточки можно в списке подборки.' : skipKnown&&!trainingPool().length ? 'Все слова уже выучены. Снимите отметку или выберите другой материал.' : label + ' Выберите другой материал.';
    $('.training-plan [data-study="learn"]').disabled = !n;
    document
      .querySelectorAll(
        '.training [data-study^="mode-"],.training [data-study^="batch-"]',
      )
      .forEach((b) =>
        b.setAttribute(
          'aria-pressed',
          String(
            ['mode-' + drillMode, 'batch-' + batch].includes(b.dataset.study),
          ),
        ),
      );
  }
  // Each prompt uses the exact word from its scene, with context-specific alternatives.
  const scenes = [
    [
      'ready',
      'already',
      'readying',
      'После Are you нужно прилагательное. Ready значит «готов», а already — «уже».',
    ],
    [
      'heart',
      'thought',
      'fault',
      'Break someone’s heart — «разбить кому-то сердце». Форма broke указывает на прошлое.',
    ],
    [
      'quiet',
      'quite',
      'quit',
      'Quiet означает «тихо». Так просят тишины на съёмочной площадке. Quite значит «довольно».',
    ],
    [
      'remind',
      'remember',
      'forget',
      'Remind someone — напомнить кому-то. Remember — помнить самому.',
    ],
    [
      'worry',
      'worried',
      'worrying',
      'В nothing to worry about после to стоит начальная форма глагола.',
    ],
    [
      'lesson',
      'classroom',
      'lecture',
      'Learn a lesson — «извлечь урок» из того, что произошло.',
    ],
    [
      'follow',
      'following',
      'followed',
      'Have to означает необходимость. За ним идёт глагол без окончания.',
    ],
    [
      'space',
      'spaces',
      'spacing',
      'Когда речь о космосе, говорят in space, без артикля.',
    ],
    [
      'reason',
      'because',
      'why',
      'No reason to do something — «нет причин что-то делать».',
    ],
    [
      'fault',
      'faulty',
      'faulted',
      'После my нужно существительное. My fault — «моя вина».',
    ],
    [
      'left',
      'leave',
      'leaving',
      'Two minutes left — короткий способ сказать, что осталось две минуты.',
    ],
    [
      'time',
      'times',
      'timing',
      'Out of time значит «время вышло». Здесь time — неисчисляемое существительное.',
    ],
    [
      'honest',
      'honesty',
      'honestly',
      'После be здесь нужно прилагательное honest. Honesty означает «честность».',
    ],
    [
      'passion',
      'passionate',
      'passionately',
      'После your здесь идёт существительное passion — «страсть».',
    ],
    [
      'sorry',
      'apologise',
      'regret',
      'I’m sorry — готовая фраза для извинения. С глаголом говорят I apologise.',
    ],
    [
      'world',
      'word',
      'worldly',
      'World — «мир», а word — «слово». Обратите внимание на l перед d.',
    ],
    [
      'know',
      'known',
      'knowing',
      'You know в конце реплики помогает установить контакт: «знаешь», «понимаешь».',
    ],
    [
      'about',
      'between',
      'among',
      'About перед числом означает «приблизительно». Between потребовало бы второго числа.',
    ],
    [
      'admit',
      'admitted',
      'admits',
      'После Why don’t you идёт начальная форма глагола. Admit значит «признать».',
    ],
    [
      'tender',
      'tenderly',
      'tenderness',
      'Be tender to someone — «быть нежным с кем-то». Tenderly — наречие.',
    ],
  ];
  function dayScene() {
    const d = new Date(),
      day = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
    const [target, a, b, tip] = scenes[day % scenes.length];
    const w = bank.find((item) => item.word === target);
    const options = [a, b];
    options.splice(Math.floor(day / scenes.length + day) % 3, 0, target);
    return { w, options, tip };
  }
  function dailyCard() {
    const { w, options, tip } = dayScene();
    const [line, ru, stamp] = slovoExamples[w.word];
    const choice = log.scene?.day === today() ? log.scene.choice : null;
    const solved = choice !== null;
    const sentence = solved ? line : gap(w);
    const saved = words.some((item) => id(item) === id(w));
    return `<section class="film-ticket" aria-label="Реплика дня">
      <div class="ticket-stub"><span>КИНОКЛУБ</span><strong>Реплика <br>дня</strong><small>Tears of Steel · ${stamp}</small></div>
      <div class="ticket-body"><div class="ticket-label"><span>${solved ? (choice === w.word ? '✓ Верно' : 'Верный ответ · ' + esc(w.word)) : 'Вставьте слово'}</span>${btn('playline', '▷ Слушать')}</div>
      <h2 lang="en">${esc(sentence)}</h2>
      ${
        solved
          ? `<p>${esc(ru)}</p><p class="ticket-tip">${esc(tip)}</p>
      <div class="ticket-options">${saved ? '<span>✓ В словаре</span>' : btn('saveline', '＋ В словарь')}${btn('openpractice', 'К занятиям →', true)}</div>`
          : `<div class="ticket-options">${options.map((o, i) => btn('line-' + i, esc(o))).join('')}</div>`
      }
      <details><summary>О фильме</summary><small><a href="https://studio.blender.org/projects/tears-of-steel/" rel="noopener" target="_blank">Tears of Steel</a> · Blender Foundation · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · Перевод YapSlay. Озвучивает браузер.</small></details>
      </div></section>`;
  }
  function updateTicket() {
    $('.film-ticket').outerHTML = dailyCard();
    $('.film-ticket .ticket-label').setAttribute('tabindex', '-1');
    $('.film-ticket .ticket-label').focus({ preventScroll: true });
  }
  function week() {
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() + i - 6);
      const key = date.toLocaleDateString('sv-SE');
      const n = log.days?.[key] || 0;
      const title =
        date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) +
        ' · Верных ответов: ' +
        n;
      return `<span title="${title}" aria-label="${title}" class="${n ? 'active' : ''}">${date.toLocaleDateString('ru-RU', { weekday: 'short' })}<b>${n ? '✓' : date.getDate()}</b></span>`;
    });
    return `<div class="study-week"><small>Последние 7 дней</small><div>${days.join('')}</div></div>`;
  }
  const pauseKey = 'slovo-practice-pause-v1';
  function checkpoint() {
    if (page !== 'practice' || !session) return;
    try {
      if (!session.queue.length) {
        learnerStore.removeItem(pauseKey);
        return;
      }
      learnerStore.setItem(
        pauseKey,
        JSON.stringify({
          ...session,
          errors: [...session.errors],
          passed: [...session.passed],
          sourceId,
          drillMode,
          batch,
        }),
      );
    } catch {
      session.unsaved = true;
    }
  }
  function paused() {
    try {
      const data = JSON.parse(learnerStore.getItem(pauseKey));
      if (
        !data?.queue?.length ||
        !data.items?.length ||
        data.items.some(learnedTalk) ||
        !exercises.some(([key]) => key === data.drillMode)
      )
        return null;
      if (
        (data.sourceId === 'mine' || data.sourceId?.startsWith('folder:')) &&
        data.items.some(item=>!wordFolders.items(data.sourceId==='mine'?null:data.sourceId.slice(7)).some(w=>id(w)===id(item)))
      )
        return null;
      return data;
    } catch {
      return null;
    }
  }
  function dashboard() {
    if (!sourceId || (sourceId === 'mine' && !words.length) || (sourceId.startsWith('folder:')&&!sourceWords().length))
      sourceId = words.length ? 'mine' : 'top:1000';
    const all = reviewPool(),
      active = all.filter(w=>!learnedTalk(w)),
      errors = active.filter((w) => record(w)?.error),
      repeat = active.filter(due);
    const count = all.filter(
      (w) => record(w)?.day === today() && !record(w).error,
    ).length;
    const opt = (key, label) =>
      `<option value="${esc(key)}" ${key === sourceId ? 'selected' : ''}>${esc(label)}</option>`;
    const previews = {
      mix: 'Слово → перевод → письмо',
      cards: 'journey   ↻   путешествие',
      choice: 'ticket   →   билет / рейс',
      pairs: 'bag · сумка    key · ключ',
      listen: '▷  coffee   →   c o f f e e',
      write: 'дорога   →   road',
      gap: 'Can I ___ a coffee?',
      order: 'you · are · how → How are you?',
    };
    const modes = exercises
      .map(
        ([mode, title, desc, path]) =>
          `<button class="gym-mode" data-study="mode-${mode}"><span class="gym-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></span><strong>${mode === 'mix' ? 'Всё по очереди' : title}</strong><small>${desc}</small><em>${previews[mode]}</em></button>`,
      )
      .join('');
    const saved = paused();
    const warmup=sourceId.startsWith('folder:')?'Разминка · '+esc(sourceId.slice(7)||'Без папки'):'Разминка на 5 слов';
    return `<div class="training gym">
      <div class="gym-top"><div><div class="eyebrow">ПРАКТИКА · ${new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }).toUpperCase()}</div><h1>Тренажёры</h1></div><div class="gym-progress"><strong>${count} / 10</strong> ${count >= 10 ? 'Цель достигнута' : 'слов сегодня'}<progress value="${Math.min(10, count)}" max="10"></progress></div></div>
      <section class="gym-start"><div><small>${saved ? 'ВАША ТРЕНИРОВКА' : 'БЫСТРЫЙ СТАРТ'}</small><h2>${saved ? 'Продолжим?' : warmup}</h2><p>${saved ? esc(exercises.find((e) => e[0] === saved.drillMode)[1]) + ' · Верно ' + saved.passed.length + ' из ' + saved.items.length : 'Сначала познакомьтесь со словами, затем вспомните перевод и напишите ответ.'}</p>${saved ? btn('resume', 'Продолжить →', true) : btn('quick', 'Начать разминку →', true)}</div><div class="gym-postcard" aria-hidden="true"><span>Every day</span><em>понемногу каждый день</em></div></section>
      <div class="gym-review"><button data-study="due" ${repeat.length ? '' : 'disabled'}>Пора повторить <b>${repeat.length}</b></button><button data-study="errors" ${errors.length ? '' : 'disabled'}>Исправить ошибки <b>${errors.length}</b></button><button data-tutor>Разговор с ИИ</button></div>
      <section class="talk-quick"><div><strong>Фразовые глаголы</strong><small>Соедините 10–15 глаголов с переводами</small></div>${btn('talk-0','Найти пары →',true)}</section>
      ${grammarMemory.bar()}<h2>Что потренируем?</h2><div class="gym-modes">${modes}</div>
      <dialog class="training-plan gym-plan" aria-labelledby="gym-name"><div class="gym-title"><small>НАСТРОЙКА ЗАНЯТИЯ</small><button aria-label="Закрыть" data-study="dismiss">×</button></div><h2 id="gym-name"></h2><p id="gym-demo"></p>
        <label for="drill-source">Откуда взять слова?</label><select id="drill-source"><optgroup label="Разговорный английский">${conversationSets.map((set,i)=>opt('talk:'+i,set.category+' · '+set.items.length)).join('')}</optgroup>${words.length ? opt('mine', 'Мой словарь · ' + words.length) : ''}${words.length?'<optgroup label="Мои папки">'+wordFolders.sources(opt)+'</optgroup>':''}${opt('film', 'Фильм · Tears of Steel')}<optgroup label="Частотные папки">${[1000, 3000, 5000].map((n) => opt('top:' + n, 'Первые ' + n.toLocaleString('ru-RU') + ' слов')).join('')}</optgroup><optgroup label="Темы">${themes.map(([t], i) => opt('topic:' + i, t)).join('')}</optgroup></select>
        <label class="sl-skip"><input id="skip-known" type="checkbox" ${skipKnown?'checked':''}> Пропускать выученные слова</label>
        <span>Сколько слов?</span><div class="batch">${[3, 5, 10, 12, 15].map((n) => `<button data-study="batch-${n}">${n}</button>`).join('')}</div>
        <p id="plan-note" aria-live="polite"></p>${btn('learn', 'Начать →', true)}
      </dialog>
      ${grammarMemory.contrastShelf()}${studio.shelf()}<section class="gym-week">${week()}<details><summary>Как работает повторение?</summary><p>После верного ответа слово вернётся через 1, 3, 7, 14 и 30 дней. Сложные слова повторим в конце занятия. Цель дня учитывает разные слова.</p></details></section>
    </div>`;
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'st-dialog';
  dialog.setAttribute('aria-label', 'Занятие');
  document.body.append(dialog);
  const gap = (w) => {
    const re = new RegExp(
      '(?<![a-z])' +
        w.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') +
        '(?![a-z])',
      'gi',
    );
    const line = (w.context || '').replace(re, '_____');
    return line !== w.context && /[a-z]/i.test(line) ? line : '';
  };
  function start(action) {
    const mode =
      page === 'sheets' ? 'mix' : action === 'learn'
        ? page === 'practice'
          ? drillMode
          : $('#st-mode').value
        : 'mix';
    const candidates =
      action === 'learn'
        ? selection()
        : reviewPool().filter((w) =>
            action === 'due' ? due(w) : record(w)?.error,
          );
    const pool = candidates.filter(w=>!learnedTalk(w));
    if(!pool.length && candidates.length) return flash('Все выбранные карточки уже выучены.');
    const conversation = mode==='pairs' && (page==='practice'
      ? sourceId.startsWith('talk:')
      : page==='vocab' && conversationSets.some(s=>s.category===vocabularyListCategory));
    const sorted = pool
      .filter(
        (w) => (mode !== 'gap' || gap(w)) && (mode !== 'order' || canOrder(w)),
      )
      .sort(
        (a, b) =>
          Number(!due(a)) - Number(!due(b)) ||
          Number(!!record(a)) - Number(!!record(b)) ||
          (record(a)?.next || 0) - (record(b)?.next || 0),
      );
    const items = [];
    for (const w of sorted) {
      if (
        mode === 'pairs' &&
        items.some(
          (x) =>
            norm(x.word) === norm(w.word) ||
            norm(x.translation) === norm(w.translation),
        )
      )
        continue;
      items.push(w);
      if (
        items.length ===
        (page === 'practice' ? batch : conversation ? 10 : 5)
      )
        break;
    }
    if (mode === 'pairs' && items.length < 2)
      return flash('Для пар нужны хотя бы два слова с разными переводами');
    if (!items.length)
      return flash(
        mode === 'gap'
          ? 'Нужна фраза с этим словом в поле контекста'
          : 'Нет слов для тренировки',
      );
    const queue = items.map((w, i) => ({
      next:
        page === 'practice' && i % 3 === 1 && gap(w)
          ? 'gap'
          : page === 'practice' && i % 3 === 2
            ? 'write'
            : 'choice',
      w,
      type:
        mode === 'mix'
          ? !record(w)
            ? 'intro'
            : record(w).step < 2
              ? 'choice'
              : 'write'
          : mode,
    }));
    session = {
      action,
      items,
      queue,
      errors: new Set(),
      passed: new Set(),
      answer: null,
    };
    if (mode === 'pairs') {
      const order = items.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * i);
        [order[i], order[j]] = [order[j], order[i]];
      }
      session.pairOrder = order;
      session.queue = [{ type: 'pairs' }];
    }
    if (!dialog.open) dialog.showModal();
    paint();
  }
  function speak(w, rate = 0.88) {
    const fail = () => {
      const scene = document.querySelector('.scene-modal[open]');
      if (scene) {
        const msg =
          scene.querySelector('.fc-status') ||
          scene.appendChild(document.createElement('p'));
        msg.textContent =
          'Голос недоступен. Если это задание на слух, откройте текст реплики.';
      } else if (dialog.open) {
        const msg =
          dialog.querySelector('.st-audio') ||
          dialog.appendChild(document.createElement('p'));
        msg.textContent = dialog.querySelector('[data-study="switch"]')
          ? 'Озвучка недоступна. Можно перейти к письму.'
          : 'Озвучка недоступна в браузере.';
      } else flash('Озвучка недоступна в браузере');
    };
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
      return fail();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(w.word);
    edition.markVoice(document.activeElement?.closest('button'), u);
    u.lang = 'en-GB';
    u.rate = rate;
    u.onerror = (e) => {
      if (!['canceled', 'interrupted'].includes(e.error)) fail();
    };
    try {
      slovoVoice.speak(u);
    } catch {
      fail();
    }
  }
  function options(w) {
    const similar = w.topic
      ? bank.filter((x) => x.topic === w.topic && x.level === w.level)
      : [];
    const pool = unique([
      ...bank.slice(0, 100),
      ...similar.slice(0, 10),
      ...session.items,
    ]);
    const result = [w.translation];
    while (result.length < 4 && pool.length) {
      const other = pool.splice(
        pool.length > 100
          ? pool.length - 1
          : Math.floor(Math.random() * pool.length),
        1,
      )[0];
      if (
        norm(other.word) !== norm(w.word) &&
        !result.some((t) =>
          t
            .split(', ')
            .some((piece) => other.translation.split(', ').includes(piece)),
        )
      )
        result.push(other.translation);
    }
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function paintPairs(header) {
    const { items, pairOrder, passed, errors } = session;
    const column = (indices, side) =>
      indices
        .map((i) => {
          const w = items[i],
            done = passed.has(id(w)) || errors.has(id(w));
          return `<button class="secondary" data-study="${side}-${i}" ${done ? 'disabled' : ''} aria-pressed="false">${esc(side === 'left' ? w.word : w.translation)}</button>`;
        })
        .join('');
    dialog.innerHTML =
      header +
      `<h2>Найдите пары</h2><p role="status">${esc(session.note || 'Выберите слово слева и перевод справа.')}</p><div class="st-pairs ${items.length>=10?'long-round':''}"><div>${column(
        items.map((_, i) => i),
        'left',
      )}</div><div>${column(pairOrder, 'right')}</div></div>`;
  }
  function match(side, i) {
    if (side === 'left') {
      session.left = i;
      dialog
        .querySelectorAll('[data-study^="left-"]')
        .forEach((b) =>
          b.setAttribute(
            'aria-pressed',
            String(b.dataset.study === 'left-' + i),
          ),
        );
      const selected = session.items[i];
      dialog.querySelector('[role=status]').textContent =
        selected.word + ' · ' + (selected.context || 'Теперь выберите перевод');
      return;
    }
    const { left, items } = session;
    if (left == null) {
      dialog.querySelector('[role=status]').textContent =
        'Сначала выберите слово слева';
      return;
    }
    const w = items[left],
      ok = left === i;
    session.left = null;
    session.note =
      (ok ? 'Верно! ' : 'Повторим ещё раз. ') + w.word + ' — ' + w.translation;
    remember(w, ok);
    if (!ok) {
      session.errors.add(id(w));
      session.queue.push({ w, type: 'write', retry: true });
    }
    if (session.passed.size + session.errors.size === items.length) {
      session.queue.shift();
      session.note = '';
    }
    paint();
  }
  function ordering(w, task) {
    if (!task.parts) {
      task.parts = w.context.trim().split(/\s+/);
      task.pool = task.parts.map((_, i) => i);
      task.chosen = [];
      for (let i = task.pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * i);
        [task.pool[i], task.pool[j]] = [task.pool[j], task.pool[i]];
      }
    }
    const data = slovoExamples[w.word.toLowerCase()];
    const hint = data?.[0] === w.context ? data[1] : w.translation;
    return `<p>${esc(hint)}</p><div class="order-zone" aria-label="Ваш ответ">${task.chosen.map((i) => btn('undo-' + i, esc(task.parts[i]))).join('') || '<small>Нажимайте на слова по порядку</small>'}</div><div class="order-bank">${task.pool
      .filter((i) => !task.chosen.includes(i))
      .map((i) => btn('token-' + i, esc(task.parts[i])))
      .join(
        '',
      )}</div><div class="st-tools">${task.chosen.length === task.parts.length ? btn('verify', 'Проверить', true) : ''}${btn('skip', 'Не помню')}</div>`;
  }
  function paint() {
    checkpoint();
    const { queue, items, errors, passed, answer } = session;
    const task = queue[0];
    let html = `<div class="st-head"><span>Вспомнили ${passed.size} из ${items.length}</span>${btn('exit', 'Закрыть ×')}</div>${meter(passed.size, items.length)}`;
    if (task?.type === 'pairs') return paintPairs(html);
    if (!task) {
      html += `<h2>Занятие завершено</h2><p>С первого раза — ${items.length - errors.size} из ${items.length}.</p>${items.map((w) => `<div class="st-result"><b>${esc(w.word)}</b> · ${esc(w.translation)}<br><small>${passed.has(id(w)) ? 'Повторить ' + new Date(record(w).next).toLocaleDateString('ru-RU') : 'Осталось в ошибках'}</small></div>`).join('')}<div class="st-tools">${btn('exit', 'Готово')}${items.some((w) => !passed.has(id(w))) ? btn('redo', 'Повторить ошибки →', true) : session.action === 'learn' ? btn('again', 'Ещё занятие →', true) : ''}</div>`;
    } else {
      const { w, type } = task;
      const title = {
        intro: 'Запомните слово',
        cards: 'Вспомните перевод',
        order: 'Соберите фразу',
        choice: 'Выберите перевод',
        listen: 'Запишите на слух',
        write: 'Напишите по-английски',
        gap: 'Восстановите пропуск',
      };
      html += `<div class="eyebrow">${task.retry ? 'ЕЩЁ РАЗ · ' : ''}${title[type]}</div>`;
      html += association(w);
      if (answer) {
        html += `<p class="st-verdict ${answer.ok ? 'good' : 'miss'}" role="status">${answer.ok ? 'Верно!' : answer.value === '—' ? 'Вспомним вместе' : 'Ваш ответ — ' + esc(answer.value)}</p><h2>${esc(w.word)}</h2><p>${esc(w.translation)}</p>${example(w)}<div class="st-tools">${btn('sound', '▷ Слушать')}${link(w)}</div><p class="st-audio"></p><small>${answer.ok ? 'Следующее повторение — ' + new Date(record(w).next).toLocaleDateString('ru-RU') : task.retry ? 'Слово осталось в разделе ошибок.' : 'Повторим в конце занятия.'}</small><div class="st-tools">${btn('advance', 'Дальше →', true)}</div>`;
      } else if (type === 'order') {
        html += ordering(w, task);
      } else if (type === 'cards') {
        html += `<button class="study-flip" data-study="flip"><strong>${esc(task.flipped ? w.translation : w.word)}</strong><small>↻ ${task.flipped ? 'Вернуться к слову' : 'Показать перевод'}</small></button>${task.flipped ? example(w) : ''}<div class="st-tools">${btn('sound', '▷ Слушать')}${task.flipped ? btn('skip', 'Ещё раз') + btn('known', 'Помню', true) : ''}</div><p class="st-audio"></p>`;
      } else if (type === 'intro') {
        html += `<h2>${esc(w.word)}</h2><p>${esc(w.translation)}</p>${example(w)}<div class="st-tools">${btn('sound', '▷ Слушать')}${btn('advance', queue[1]?.type === 'intro' ? 'Следующее слово →' : 'Проверить себя →', true)}</div><p class="st-audio"></p>`;
      } else if (type === 'choice') {
        task.options ??= options(w);
        html += `<h2>${esc(w.word)} ${studio.sound(w.word)}</h2><div class="st-choices">${task.options.map((o, i) => btn('pick-' + i, esc(o))).join('')}</div>`;
      } else {
        const hint =
          type === 'listen'
            ? `<div class="st-tools">${btn('sound', '▷ Прослушать', true)}${studio.sound(w.word, true)}${btn('switch', 'К письму')}</div><p class="st-audio"></p>`
            : `<h2>${esc(type === 'gap' ? gap(w) : w.translation)}</h2><small>${type === 'gap' ? esc(w.translation) + ' · ' : ''}</small><details class="st-hint"><summary>Подсказка</summary>${esc(w.word[0])}… · ${w.word.length} зн.</details>`;
        html +=
          hint +
          `<form id="st-test"><input aria-label="Ответ на английском" placeholder="Ответ на английском" required autocomplete="off" autocapitalize="off" spellcheck="false"><div class="st-tools"><button class="primary">Проверить</button>${btn('skip', 'Не помню')}</div></form>`;
      }
    }
    if (session.unsaved)
      html +=
        '<p role="alert">В браузере нет места. Прогресс может потеряться после перезагрузки.</p>';
    dialog.innerHTML = html;
    if (task?.draft && dialog.querySelector('#st-test input'))
      dialog.querySelector('#st-test input').value = task.draft;
    dialog.scrollTop = 0;
    if (task?.type === 'listen' && !answer) speak(task.w);
    (
      dialog.querySelector(
        '#st-test input,.st-choices button,[data-study="advance"],.study-flip,.order-bank button,.primary',
      ) || dialog.querySelector('button')
    ).focus();
  }
  dialog.addEventListener('keydown', (e) => {
    if (
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.repeat ||
      e.target.matches('input,textarea')
    )
      return;
    if (/^[1-4]$/.test(e.key)) {
      const choice =
        dialog.querySelectorAll('.st-choices button')[Number(e.key) - 1];
      if (choice) {
        e.preventDefault();
        choice.click();
      }
    }
  });
  function answer(value) {
    const task = session.queue[0];
    if (session.answer || !task) return;
    const { w, type } = task;
    const ok =
      type === 'choice'
        ? value === w.translation
        : norm(value) === norm(type === 'order' ? w.context : w.word);
    remember(w, ok);
    if (!ok) {
      session.errors.add(id(w));
      if (!task.retry) session.queue.push({ w, type, retry: true });
    }
    session.answer = { ok, value };
    paint();
  }
  function remember(w, ok) {
    const k = id(w),
      prev = record(w);
    const sameDay = prev?.day === today() && prev.step > 0 && !due(w);
    const step = !ok ? 0 : Math.min(5, (prev?.step || 0) + (sameDay ? 0 : 1));
    const next = new Date();
    if (ok) next.setDate(next.getDate() + [0, 1, 3, 7, 14, 30][step]);
    log.cards[k] = {
      step,
      next: ok && sameDay ? prev.next : +next,
      day: today(),
      error: !ok,
    };
    if (ok) {
      log.days ??= {};
      log.days[today()] = (log.days[today()] || 0) + 1;
    }
    try {
      learnerStore.setItem(key, JSON.stringify(log));
    } catch {
      if (session) session.unsaved = true;
      else flash('Не удалось сохранить результат');
    }
    if (ok && session) session.passed.add(k);
  }
  dialog.addEventListener('input', (e) => {
    if (e.target.matches('#st-test input')) {
      session.queue[0].draft = e.target.value;
      checkpoint();
    }
  });
  dialog.onsubmit = (e) => {
    e.preventDefault();
    answer(e.target.querySelector('input').value);
  };
  function finish() {
    checkpoint();
    const mode = $('#st-mode')?.value;
    dialog.close();
    window.speechSynthesis?.cancel();
    session = null;
    if (page === 'practice') {
      render();
      document
        .querySelector('[data-study="mode-' + drillMode + '"]')
        ?.focus({ preventScroll: true });
    } else if (page === 'vocab' && size) refresh();
    if (mode && $('#st-mode')) $('#st-mode').value = mode;
    if (page === 'words') render();
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    finish();
  };
  function refresh() {
    $('.lex .mastery').innerHTML = masteryBar(scope());
    $('#st-rows').innerHTML = rows();
    const activeFilters = [size !== 5000, sourceFilter, level, state].filter(
      Boolean,
    ).length;
    $('#lex-count').textContent = activeFilters || '';
    if (!$('#st-mode option[value="gap"]') && filtered().some(gap))
      $('#st-mode').add(new Option('Пропуски в контексте', 'gap'));
    const gapOption = $('#st-mode option[value="gap"]');
    if (gapOption) {
      gapOption.disabled = !filtered().some(gap);
      if (gapOption.disabled && gapOption.selected) $('#st-mode').value = 'mix';
    }
  }
  document.addEventListener('input', (e) => {
    if (
      page === 'words' &&
      ['word-search', 'my-kind', 'my-state', 'my-order'].includes(e.target.id)
    ) {
      filterSaved();
      return;
    }
    if (page === 'words' && e.target.id === 'st-mode') {
      syncSaved();
      return;
    }
    if(e.target.id==='skip-known'||e.target.id==='wf-skip'){
      skipKnown=e.target.checked;
      learnerStore.setItem('slovo-skip-known',skipKnown?'yes':'no');
      if(page==='words')return syncSaved();
      updatePlan();
      return;
    }
    if (e.target.id === 'drill-source') {
      sourceId = e.target.value;
      updatePlan();
      return;
    }
    if (['theme-range', 'theme-search'].includes(e.target.id)) {
      range = Number($('#theme-range').value);
      needle = norm($('#theme-search').value);
      $('#theme-grid').innerHTML = tiles();
      return;
    }
    if (
      ![
        'st-find',
        'st-level',
        'st-state',
        'st-size',
        'st-topic',
        'st-source',
      ].includes(e.target.id)
    )
      return;
    sourceFilter = $('#st-source').value;
    topic = $('#st-topic').value;
    size = Number($('#st-size').value);
    $('#content h1').textContent =
      topic || size.toLocaleString('ru-RU') + ' слов';
    query = norm($('#st-find').value);
    level = $('#st-level').value;
    state = $('#st-state').value;
    offset = 0;
    refresh();
  });
  document.addEventListener('click', (e) => {
    const action = e.target.closest('[data-study]')?.dataset.study;
    if (!action) return;
    const [cmd, arg] = action.split('-'),
      w = bank[Number(arg) - 1];
    switch (cmd) {
      case 'masterylist': showLearned();break;
      case 'resume': {
        const saved = paused();
        if (!saved) return;
        sourceId = saved.sourceId;
        drillMode = saved.drillMode;
        batch = saved.batch;
        session = {
          ...saved,
          errors: new Set(saved.errors),
          passed: new Set(saved.passed),
        };
        dialog.showModal();
        paint();
        break;
      }
      case 'playline':
        speak({ word: dayScene().w.context });
        break;
      case 'line': {
        if (log.scene?.day === today()) break;
        const { w: item, options } = dayScene();
        const choice = options[Number(arg)];
        log.scene = { day: today(), choice };
        remember(item, choice === item.word);
        updateTicket();
        break;
      }
      case 'saveline': {
        const item = dayScene().w;
        if (!words.some((w) => id(w) === id(item))) {
          words.push({
            word: item.word,
            translation: item.translation,
            context: item.context,
          });
          saveWords();
        }
        updateTicket();
        break;
      }
      case 'openpractice':
        go('practice');
        break;
      case 'say':
        speak(words[Number(arg)]);
        break;
      case 'clear':
        wordFilter = '';
        wordState = '';
        wordKind = '';
        wordOffset = 0;
        render();
        break;
      case 'learned':
      case 'personal':
      case 'master': {
        const personal = cmd === 'personal';
        const entry = cmd === 'learned' ? usefulWords[Number(arg)] : personal ? words[Number(arg)] : w;
        const done = e.target.closest('button').getAttribute('aria-pressed')!=='true';
        const saveMark=()=>{
          const next=readMarks();
          if (done) next.add(id(entry));
          else next.delete(id(entry));
          try {
            writeMarks(next);
          } catch {
            flash('Не удалось сохранить отметку');
            return;
          }
          if(!e.target.isConnected){render();return}
          if(cmd==='learned'){
            refreshConversation(e.target.closest('button'),done);
            flash('«' + entry.word + (done ? '» · Выучено' : '» · Снова в изучении'));
            return;
          }
          const root = $(personal ? '.my-library' : '.lex');
          const index = [...root.querySelectorAll('.mark-word')].indexOf(e.target.closest('button'));
          if (personal) {
            $('#wf-learned').textContent='✓ Выучено · '+words.filter(mastered).length;
            root.querySelector('.mastery').innerHTML = masteryBar(wordFolders.items());
            $('#wf-panel').innerHTML=wordFolders.panel(masteryStats);
            $('#my-results').innerHTML = entryList();
            syncSaved();
          } else refresh();
          const buttons = root.querySelectorAll('.mark-word');
          if (!e.detail) (buttons[Math.min(index, buttons.length - 1)] || root.querySelector('input')).focus();
          flash('«' + entry.word + (done ? '» · Выучено' : '» · Снова в изучении'));
        };
        // Serialize read-modify-write between tabs, including newly opened tabs.
        if(navigator.locks){
          const button=e.target.closest('button');
          button.setAttribute('aria-busy','true');
          button.disabled=true;
          navigator.locks.request(learnerStore.key(masteryKey),saveMark)
            .catch(()=>flash('Не удалось обновить отметку'))
            .finally(()=>{button.removeAttribute('aria-busy');button.disabled=false});
        }else saveMark();
        break;
      }
      case 'remove': {
        const entry = words[Number(arg)];
        if (entry && confirm('Удалить «' + entry.word + '» из словаря?')) {
          words.splice(Number(arg), 1);
          saveWords();
          render();
        }
        break;
      }
      case 'earlier':
      case 'later':
        wordOffset += cmd === 'later' ? 40 : -40;
        $('#my-results').innerHTML = entryList();
        $('#my-results').scrollIntoView();
        break;
      case 'filters': {
        const more = $('.lex-more');
        more.hidden = !more.hidden;
        e.target.closest('button').setAttribute('aria-expanded', !more.hidden);
        break;
      }
      case 'mask': {
        const on = $('.lex').classList.toggle('blind');
        const b = e.target.closest('button');
        b.setAttribute('aria-pressed', on);
        b.textContent = on ? 'Показать перевод' : 'Скрыть перевод';
        document
          .querySelectorAll('.lex-ru.reverse')
          .forEach((el) => el.classList.remove('reverse'));
        break;
      }
      case 'reveal':
        e.target.closest('button').classList.toggle('reverse');
        break;
      case 'quick':
        if(!sourceId.startsWith('folder:')){
          sourceId = words.length >= 5 ? 'mine' : 'top:1000';
          if(skipKnown&&!trainingPool().length)sourceId='top:5000';
        }
        if(!trainingPool().length)return flash('Все слова выучены. Выберите режим и разрешите повторение выученных слов.');
        drillMode = 'mix';
        batch = 5;
        start('learn');
        break;
      case 'dismiss':
        $('.gym-plan').close();
        break;
      case 'talk':
        if (page !== 'practice') go('practice');
        $('#drill-source').value = sourceId = 'talk:' + arg;
        batch = 10;
        $('[data-study="mode-pairs"]').click();
        break;
      case 'mode':
        drillMode = arg;
        $('#gym-name').textContent = exercises.find((x) => x[0] === arg)[1];
        $('#gym-demo').textContent = e.target
          .closest('button')
          .querySelector('em').textContent;
        updatePlan();
        $('.gym-plan').showModal();
        break;
      case 'batch':
        batch = Number(arg);
        updatePlan();
        break;
      case 'again':
        start('learn');
        break;
      case 'redo': {
        const items = session.items.filter((w) => !session.passed.has(id(w)));
        session = {
          action: 'errors',
          items,
          errors: new Set(),
          passed: new Set(),
          answer: null,
          queue: items.map((w) => ({ w, type: 'choice' })),
        };
        paint();
        break;
      }
      case 'flip':
        session.queue[0].flipped = !session.queue[0].flipped;
        paint();
        break;
      case 'known':
        answer(session.queue[0].w.word);
        break;
      case 'token':
        session.queue[0].chosen.push(Number(arg));
        paint();
        break;
      case 'undo':
        session.queue[0].chosen = session.queue[0].chosen.filter(
          (i) => i !== Number(arg),
        );
        paint();
        break;
      case 'verify': {
        const task = session.queue[0];
        answer(task.chosen.map((i) => task.parts[i]).join(' '));
        break;
      }
      case 'left':
      case 'right':
        match(cmd, Number(arg));
        break;
      case 'topic': {
        const [name, en] = themes[Number(arg)];
        topic = name;
        size = range;
        query = norm(name + ' ' + en).includes(needle) ? '' : needle;
        render();
        window.scrollTo(0, 0);
        break;
      }
      case 'open':
        size = Number(arg);
        render();
        window.scrollTo(0, 0);
        break;
      case 'back': {
        const selected = themes.findIndex(([name]) => name === topic);
        const previous = size;
        reset();
        if (selected >= 0) range = previous;
        render();
        (
          document.querySelector('[data-study="topic-' + selected + '"]') ||
          $('.st-library')
        ).scrollIntoView({ block: 'center' });
        break;
      }
      case 'watch':
        go('watch');
        break;
      case 'library':
        go('vocab');
        break;
      case 'next':
      case 'prev':
        offset += cmd === 'next' ? 50 : -50;
        refresh();
        $('#st-rows').scrollIntoView();
        break;
      case 'hear':
        speak(w);
        break;
      case 'save':
        openWord(w.word,w.context||'',null,w.translation);
        break;
      case 'learn':
      case 'due':
      case 'errors':
        $('.gym-plan[open]')?.close();
        start(cmd);
        break;
      case 'exit':
        finish();
        break;
      case 'sound':
        speak(session.queue[0].w);
        break;
      case 'switch':
        session.queue[0].type = 'write';
        paint();
        break;
      case 'pick':
        answer(session.queue[0].options[Number(arg)]);
        break;
      case 'skip':
        answer('—');
        break;
      case 'advance': {
        const task = session.queue.shift();
        if (task.type === 'intro')
          session.queue.push({ w: task.w, type: task.next });
        session.answer = null;
        paint();
        break;
      }
    }
  });
  return {
    reset,
    trainSheet:()=>start('learn'),
    mastered,learnedTalk,masteryBar,markButton,pendingFirst,resetWordFilters,refresh,
    restoreMarks(entries){
      marks=readMarks();
      for(const w of entries)if(w?.mastered===true && typeof w.word==='string' && typeof w.translation==='string')marks.add(id(w));
      writeMarks(marks);
    },
    selectPersonalSource(){
      sourceId=wordFolders.active===null?'mine':'folder:'+wordFolders.active;
    },
    folderChanged(old,name){
      if(sourceId==='folder:'+old)sourceId='folder:'+name;
    },
    lookup(value,personal=false){
      if(personal)wordFolders.reset();
      go(personal?'words':'vocab');
      if(personal){
        wordFilter=value;
        wordKind=wordState='';
        wordOffset=0;
      } else {
        size=5000;
        query=norm(value);
      }
      render();
    },
    speak,
    controls,
    example,
    folders,
    gallery,
    stamp,
    list,
    dashboard,
    dailyCard,
    savedPage,
    syncSaved,
    updatePlan,
    get topic() { return topic; },
    restoreList(saved) {
      if (![1000,3000,5000].includes(saved.size)) return;
      size = range = saved.size;
      if (themes.some(([name])=>name===saved.topic)) topic = saved.topic;
    },
    get size() {
      return size;
    },
  };
})();
