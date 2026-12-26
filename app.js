const $ = s => document.querySelector(s);
const content = $('#content');
const wordKey = 'slovo_words_v1';
const sourceKey = 'slovo_source_v1';
let words = JSON.parse(learnerStore.getItem(wordKey) || '[]');
let source = learnerStore.getItem(sourceKey) || '';
let vocabularyCategory = 'Все', vocabularyIndex = 0, vocabularyFlipped = false, vocabularyListCategory = null;
let thematicLessonId = null, thematicAnswer = null;
let grammarLevel = 'A1', grammarLessonId = null, grammarQuiz = null;
try {
  const priorLevel = learnerStore.getItem('slovo-last-grammar-level');
  if (grammarLevels.some(l => l.id === priorLevel)) grammarLevel = priorLevel;
} catch {}
const grammarProgressKey = 'slovo_grammar_progress_v1';
let grammarProgress; try { const stored = JSON.parse(learnerStore.getItem(grammarProgressKey) || '{}'); grammarProgress = stored && !Array.isArray(stored) && typeof stored === 'object' ? stored : {}; } catch (_) { grammarProgress = {}; }
let page = 'home', cues = [], ruCues = [], videoURL = '', videoName = '', subtitleName = '', wordFilter = '', editingIndex = null;
const demo = [
  { start: 0, end: 5, text: 'It is a beautiful day to learn something new.' },
  { start: 5, end: 10, text: 'Take your time and enjoy the little things.' },
  { start: 10, end: 15, text: 'Every new word is a small step forward.' }
];
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function saveWords() {
  learnerStore.setItem(wordKey, JSON.stringify(words));
  updateWordCount();
}
window.addEventListener('storage', e=>{
  if(e.key!==learnerStore.key(wordKey) || e.storageArea!==localStorage) return;
  const list=JSON.parse(learnerStore.getItem(wordKey)||'[]');
  if(editingIndex!==null && $('#word-dialog').open) {
    const current=JSON.stringify(words[editingIndex]);
    const next=list.findIndex(w=>JSON.stringify(w)===current);
    if(next<0) {
      editingIndex=null;
      $('#translation-status').textContent='Запись изменена в другой вкладке. Можно сохранить новую карточку.';
    } else editingIndex=next;
  }
  words=list;
  updateWordCount();
  if(page==='words') render();
});
function updateWordCount() { $('#word-count').textContent = words.length; if($('#ed-count')) $('#ed-count').textContent=words.length; }
function heading(eyebrow, title, description) { return `<div class="welcome"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="subtitle">${description}</p></div></div>`; }
function go(next, keepBook=false) { if(page==='words'&&next==='practice'&&wordFolders.items().length)study.selectPersonalSource(); if(!keepBook) workbook.reset(); study.reset(); if (next === 'lessons' && page !== 'lessons') { thematicLessonId=null; thematicAnswer=null; } if (next === 'vocab') vocabularyListCategory = null; if (next === 'practice' && page !== 'practice') grammarQuiz = null; page = next; render(); window.scrollTo(0, 0); }
function flash(message) { const el = $('.toast'); el.textContent = message; el.classList.add('show'); clearTimeout(flash.timer); flash.timer = setTimeout(() => el.classList.remove('show'), 2600); }
function home() {
  return `<section class="reference-home" aria-labelledby="home-title">
    ${edition.desk()}${grammarMemory.due().length ? grammarMemory.bar() : ""}
    ${study.dailyCard()}
    <div class="reference-grid">
      <article class="reference-sheet reference-cinema"><span class="reference-pin" aria-hidden="true"></span><div class="reference-label"><span>01</span> ИСТОРИИ НА ЭКРАНЕ</div><div class="reference-card-body"><div><h2>Смотрите<br><em>и замечайте.</em></h2><p>Находите любимые фильмы и сохраняйте новые слова вместе с репликой.</p><button class="reference-action" data-go="watch">Открыть кинозал <span>↗</span></button></div><figure class="reference-photo"><img src="assets/jp-fuji.jpg" alt="Фудзи и парусник среди цветущей сакуры"><figcaption>stories worth remembering</figcaption></figure></div><div class="reference-foot"><span>WATCH · LISTEN · LEARN</span><span>✦</span></div></article>
      <article class="reference-sheet reference-words"><span class="reference-pin" aria-hidden="true"></span><div class="reference-label"><span>02</span> ВАША КОЛЛЕКЦИЯ</div><div class="reference-card-body"><div><h2>Слова,<br><em>которые остаются.</em></h2><p>Собирайте личный словарь и возвращайтесь к фразам, которые вам понравились.</p><button class="reference-action" data-go="words">Мой словарь <span>↗</span></button></div><div class="reference-note" aria-hidden="true"><small>WORD / 01</small><strong>remember</strong><span>запоминать</span><i>✧</i></div></div><div class="reference-foot"><span>COLLECT YOUR WORDS</span><span>${words.length} ЗАПИСЕЙ</span></div></article>
      <article class="reference-sheet reference-practice"><span class="reference-pin" aria-hidden="true"></span><div class="reference-label"><span>03</span> ПОНЕМНОГУ КАЖДЫЙ ДЕНЬ</div><div class="reference-card-body"><div><h2>Повторяйте<br><em>в своём темпе.</em></h2><p>Карточки и задания помогут закрепить слова и выражения из вашего словаря.</p><button class="reference-action" data-go="practice">К тренажёрам <span>↗</span></button></div><div class="reference-steps" aria-hidden="true"><span>01<br><b>слово</b></span><i>→</i><span>02<br><b>смысл</b></span><i>→</i><span>03<br><b>практика</b></span></div></div><div class="reference-foot"><span>A LITTLE EVERY DAY</span><span>✦</span></div></article>
      <article class="reference-sheet reference-grammar"><span class="reference-pin" aria-hidden="true"></span><div class="reference-label"><span>04</span> ПОНЯТНЫЕ ПРАВИЛА</div><div class="reference-card-body"><div><h2>Грамматика<br><em>по полочкам.</em></h2><p>Разбирайте темы с простыми схемами, примерами и упражнениями.</p><button class="reference-action" data-go="grammar">Изучать грамматику <span>↗</span></button></div><div class="reference-rule" aria-hidden="true"><small>ENGLISH NOTES</small><strong>Past<br>Present<br>Future</strong><span>✦ &nbsp; ✦ &nbsp; ✦</span></div></div><div class="reference-foot"><span>LEARN AT YOUR PACE</span><span>A1 — C1</span></div></article>
    </div><div class="reference-bottom"><span>✦</span><button data-go="vocab">Открыть популярные слова <span>→</span></button><span>✦</span></div><p class="reference-signature">ENGLISH IN STORIES &nbsp; · &nbsp; YAPSLAY JOURNAL</p>
  </section>`;
}

let sheetPage = 0;
const sheets = [
    {title:'Фразовые глаголы с get', subtitle:'Одно слово — разные смыслы', items:[
      ['get up','вставать','I get up early on weekdays.','По будням я встаю рано.'],
      ['get along with','ладить с кем-то','She gets along with her neighbours.','Она ладит с соседями.'],
      ['get over','пережить, оправиться','It takes time to get over a loss.','Нужно время, чтобы пережить потерю.'],
      ['get across','донести мысль','He got his idea across clearly.','Он понятно донёс свою идею.'],
      ['get away with','избежать наказания','He got away with breaking the rules.','Ему сошло с рук нарушение правил.'],
      ['get down to','приступить к делу','Let’s get down to work.','Давайте приступим к работе.'],
      ['get on with','продолжать заниматься','Get on with your work.','Продолжай заниматься своей работой.'],
      ['get around','передвигаться','It is easy to get around by train.','На поезде легко передвигаться.'],
      ['get into','увлечься','She got into photography.','Она увлеклась фотографией.'],
      ['get through','справиться, пережить','We will get through this together.','Мы переживём это вместе.'],
      ['get rid of','избавиться от','I need to get rid of old clothes.','Мне нужно избавиться от старой одежды.'],
      ['get ahead','преуспеть','She studies hard to get ahead.','Она усердно учится, чтобы добиться успеха.']
    ]},
    {title:'Зимняя погода', subtitle:'Слова для холодных дней', items:[
      ['freezing','очень холодно','It is freezing outside today.','Сегодня на улице очень холодно.'],
      ['snowflake','снежинка','A snowflake landed on my coat.','Снежинка упала мне на пальто.'],
      ['blizzard','метель','The blizzard stopped the trains.','Из-за метели поезда остановились.'],
      ['frost','мороз, иней','There is frost on the windows.','На окнах иней.'],
      ['ice','лёд','There is ice on the road.','На дороге лёд.'],
      ['snowdrift','сугроб','The path disappeared under a snowdrift.','Дорожку занесло сугробом.'],
      ['hail','град','Hail fell during the storm.','Во время грозы шёл град.'],
      ['sleet','мокрый снег с дождём','The sleet made the roads slippery.','Из-за мокрого снега с дождём дороги стали скользкими.'],
      ['freezing rain','ледяной дождь','Freezing rain covered the trees in ice.','Ледяной дождь покрыл деревья льдом.'],
      ['cold snap','резкое похолодание','A cold snap is coming this weekend.','В эти выходные ожидается резкое похолодание.'],
      ['wind chill','ощущаемый холод из-за ветра','The wind chill makes it feel colder.','Из-за ветра холод ощущается сильнее.'],
      ['icicle','сосулька','An icicle hangs from the roof.','С крыши свисает сосулька.']
    ]},
    {title:'Зимняя одежда', subtitle:'Собираемся на прогулку', items:[
      ['scarf','шарф','Take a scarf; it is cold.','Возьми шарф, холодно.'],
      ['gloves','перчатки','I put on my gloves.','Я надела перчатки.'],
      ['mittens','варежки','Her mittens are warm.','Её варежки тёплые.'],
      ['beanie','шапка-бини','He put on his beanie.','Он надел шапку-бини.'],
      ['jacket','куртка','My jacket is warm.','Моя куртка тёплая.'],
      ['coat','пальто','She wore a long coat.','На ней было длинное пальто.'],
      ['snow boots','зимние сапоги','My snow boots are waterproof.','Мои зимние сапоги непромокаемые.'],
      ['thermal underwear','термобельё','Wear thermal underwear outside.','Надень термобельё на улицу.'],
      ['sweater','свитер','I love this soft sweater.','Мне нравится этот мягкий свитер.'],
      ['puffer jacket','пуховик','She zipped up her puffer jacket.','Она застегнула пуховик.'],
      ['wool socks','шерстяные носки','My wool socks keep my feet warm.','Мои шерстяные носки согревают ноги.'],
      ['earmuffs','тёплые наушники','These earmuffs are cosy.','Эти тёплые наушники уютные.']
    ]},
    {title:'Путешествие', subtitle:'В аэропорту и в дороге', items:[
      ['boarding pass','посадочный талон','Show your boarding pass.','Покажите посадочный талон.'],
      ['luggage','багаж','Where is my luggage?','Где мой багаж?'],
      ['departure','отправление, вылет','Check the departure time.','Проверьте время отправления.'],
      ['arrival','прибытие','Our arrival is at noon.','Мы прибываем в полдень.'],
      ['gate','выход на посадку','The gate has changed.','Выход на посадку изменился.'],
      ['delayed','задержан','Our flight is delayed.','Наш рейс задерживается.'],
      ['suitcase','чемодан','Her suitcase is heavy.','Её чемодан тяжёлый.'],
      ['check in','регистрироваться','We need to check in online.','Нам нужно зарегистрироваться онлайн.']
    ]},
    {title:'Еда и кафе', subtitle:'За столом и в меню', items:[
      ['breakfast','завтрак','Breakfast is ready.','Завтрак готов.'],
      ['order','заказывать, заказ','May I order a coffee?','Можно заказать кофе?'],
      ['menu','меню','Could I see the menu?','Можно посмотреть меню?'],
      ['bill','счёт','Could we have the bill, please?','Можно нам счёт, пожалуйста?'],
      ['delicious','вкусный','The soup is delicious.','Суп очень вкусный.'],
      ['ingredients','ингредиенты','What are the ingredients?','Какие здесь ингредиенты?'],
      ['takeaway','еда с собой','Can I get this takeaway?','Можно это с собой?'],
      ['reservation','бронирование','I have a reservation.','У меня забронирован столик.']
    ]},
    {title:'Кино и сериалы', subtitle:'Обсуждаем истории', items:[
      ['plot','сюжет','I liked the plot.','Мне понравился сюжет.'],
      ['character','персонаж','She is my favourite character.','Она мой любимый персонаж.'],
      ['episode','серия','Let’s watch one more episode.','Давай посмотрим ещё одну серию.'],
      ['subtitles','субтитры','Turn on English subtitles.','Включи английские субтитры.'],
      ['soundtrack','саундтрек','The soundtrack is beautiful.','Саундтрек прекрасный.'],
      ['scene','сцена','That scene made me laugh.','Эта сцена меня рассмешила.'],
      ['cliffhanger','интригующая концовка','The episode ends on a cliffhanger.','Серия заканчивается на интригующем моменте.'],
      ['binge-watch','смотреть запоем','We binge-watched the series.','Мы посмотрели сериал запоем.']
    ]}
  ];
function studySheets() {
  return `<div class="welcome"><div><div class="eyebrow">ВАША КОЛЛЕКЦИЯ</div><h1>Шпаргалки</h1><p class="subtitle">Слова и выражения по темам — с переводом и примерами.</p></div></div>
  <details class="mem-sheets"><summary>Как запомнить грамматику · ${grammarLessons.length} подсказок</summary>${grammarMemory.directory()}${grammarLessons.map(l=>`<details><summary>${l.level} · ${escapeHTML(l.title)}</summary>${grammarMemory.note(l.id)}</details>`).join("")}</details>
  ${grammarMemory.contrastShelf()}<div class="album"><div class="album-tabs" aria-label="Темы альбома">${sheets.map((sheet,index)=>`<button data-sheet-page="${index}" class="${index===sheetPage ? 'active' : ''}" aria-pressed="${index===sheetPage}">${sheet.title}</button>`).join('')}</div><div class="album-spread"><div class="album-cover"><span>ENGLISH NOTES</span><h2>Альбом<br><em>шпаргалок</em></h2><p>Слова, выражения и примеры по темам</p></div><section class="study-sheet"><div class="sheet-heading"><div><h2>${sheets[sheetPage].title}</h2><p>${sheets[sheetPage].subtitle}</p></div><span class="topic-stamp" role="img" aria-label="Иллюстрация к теме ${sheets[sheetPage].title}" style="--column:${sheetPage%3};--row:${Math.floor(sheetPage/3)}"></span></div><div class="sheet-lab"><button data-recall aria-pressed="false">Скрыть переводы</button><button data-sheet-quiz>Тренировать по карточкам</button></div><div class="sheet-items">${sheets[sheetPage].items.map(([term,translation,example,exampleRu],index)=>`<article class="sheet-item">${sheetPage===2 ? `<span class="object-stamp" role="img" aria-label="${translation}" style="--column:${index%4};--row:${Math.floor(index/4)}"></span>` : ''}<h3><button class="sheet-term" lang="en" data-sheet-word="${term}" data-sheet-translation="${translation}" data-sheet-context="${example}">${term}</button> ${studio.sound(term)}</h3><b>${translation}</b><p lang="en">${example} ${studio.sound(example)}</p><small>${exampleRu}</small></article>`).join('')}</div><div class="album-controls"><button data-sheet-page="${Math.max(0,sheetPage-1)}" ${sheetPage===0 ? 'disabled' : ''}>← Назад</button><span>${sheetPage+1} / ${sheets.length}</span><button data-sheet-page="${Math.min(sheets.length-1,sheetPage+1)}" ${sheetPage===sheets.length-1 ? 'disabled' : ''}>Далее →</button></div></section></div></div>
  `;
}

function conversationProgress(items) {
  return `<div class="mastery" aria-live="polite">${study.masteryBar(items)}</div>`;
}
function refreshConversation(button,done) {
  const search = $('#vocab-list-search')?.value || '';
  const mode = $('#st-mode')?.value;
  const before = [...document.querySelectorAll('.vocab-list-entry:not([hidden]) .mark-word')];
  const index = before.indexOf(button);
  if (button && index < 0 && done) vocabularyFlipped = false;
  render();
  if (mode && $('#st-mode')) $('#st-mode').value = mode;
  if (search && $('#vocab-list-search')) {
    $('#vocab-list-search').value = search;
    $('#vocab-list-search').dispatchEvent(new Event('input',{bubbles:true}));
  }
  if (!button) return;
  const after = document.querySelectorAll('.vocab-list-entry:not([hidden]) .mark-word');
  const next = index < 0 ? $('.vocabulary-actions .mark-word') || $('.vocabulary-panel [data-vocab-list]')
    : after[Math.min(index,after.length-1)];
  next?.focus({preventScroll:true});
}
function cardPool() {
  return usefulWords.filter(item=>(vocabularyCategory==='Все'||item.category===vocabularyCategory) && !study.learnedTalk(item));
}
function conversationShelf() {
  return `<section class="talk-shelf" aria-label="Разговорный английский">${conversationSets.map(({category,items},i)=>`
    <article>
      <small>${i?'EVERYDAY ENGLISH':'PHRASAL VERBS'} · ${items.length}</small>
      <h2>${category}</h2>
      ${conversationProgress(items)}
      <p lang="en">${items.slice(0,3).map(w=>escapeHTML(w.word)).join(' · ')}</p>
      <div><button class="primary" data-vocab-list="${category}">Весь список →</button>
      <button class="secondary" data-study="talk-${i}">Найти пары</button></div>
    </article>`).join('')}</section>`;
}
function vocabularyList() {
  const category = vocabularyListCategory;
  const talkIndex = conversationSets.findIndex(set=>set.category===category);
  const rows = usefulWords.map((item, index) => ({...item, index})).filter(item => item.category === category);
  const entries = talkIndex<0 ? rows : study.pendingFirst(rows);
  const progress = talkIndex<0 ? '' : conversationProgress(entries);
  const complete = talkIndex>=0 && entries.every(study.mastered);
  return `${heading('ВАША ПОДБОРКА',escapeHTML(category),`Все слова и выражения в подборке: ${entries.length}.`)}<section class="panel vocab-list-panel">${progress}<div class="vocab-list-toolbar"><button class="secondary" data-vocab-list-back>← Все подборки</button>${talkIndex>=0&&!complete?`<button class="secondary" data-study="talk-${talkIndex}">Найти пары · 10–15</button>`:''}${complete?'Все карточки выучены!':'<button class="primary" data-vocab-list-practice>Учить карточки →</button>'}</div>${complete?'':study.controls(entries.some(w=>w.context))}<label class="vocab-search-label" for="vocab-list-search">Найти слово или перевод</label><input id="vocab-list-search" type="search" placeholder="Поиск по подборке" autocomplete="off"><div class="vocab-list-count" aria-live="polite">Показано: ${entries.length}</div><div class="vocab-list-entries">${entries.map(item => `<article class="vocab-list-entry" data-vocab-search="${escapeHTML((item.word+' '+item.translation).toLocaleLowerCase())}"><div><strong lang="en">${escapeHTML(item.word)}</strong>${talkIndex>=0?studio.sound(item.word):''}<p>${escapeHTML(item.translation)}</p>${item.context ? `<small>${escapeHTML(item.context)}</small>` : ''}</div><div class="talk-actions">${talkIndex>=0?study.markButton(item,'learned-'+item.index):''}<button class="secondary" data-vocab-entry="${item.index}" aria-label="Добавить ${escapeHTML(item.word)} в мой словарь">＋ В словарь</button></div></article>`).join('')}</div><p class="vocab-list-empty" hidden>По вашему запросу ничего не найдено.</p></section>`;
}
function vocabulary() {
  if (study.size) return study.list();
  if (vocabularyListCategory !== null) return vocabularyList();
  const categories=['Все',...new Set(usefulWords.map(item=>item.category))];
  const pool=cardPool();
  const word=pool[vocabularyIndex % pool.length];
  const talk = conversationSets.find(set=>set.category===vocabularyCategory);
  return `${heading('СЛОВА НА КАЖДЫЙ ДЕНЬ','Популярные слова','Выберите частотную папку или тему. Сохраняйте слова и возвращайтесь к ним по расписанию.')}${study.folders()}${conversationShelf()}${study.gallery()}<p class="notice">Словарь и прогресс хранятся в этом браузере. <a href="FREQUENCY.md" target="_blank" rel="noopener">Источники слов и примеров ↗</a></p><div class="panel vocabulary-panel"><div class="subtitle-head"><div><div class="eyebrow">КАРТОЧКИ / ${pool.length} СЛОВ</div><h2>Повторяем в своём темпе</h2></div><span class="tag">${pool.length?vocabularyIndex % pool.length + 1:0} / ${pool.length}</span></div><div class="practice-modes">${categories.map(c=>`<button data-vocab-category="${escapeHTML(c)}" class="${c===vocabularyCategory?'active':''}" aria-pressed="${c===vocabularyCategory}">${escapeHTML(c)}</button>`).join('')}</div>${talk?conversationProgress(talk.items):''}${word?`<button class="vocabulary-card ${vocabularyFlipped?'flipped':''}" type="button" data-vocab-flip aria-pressed="${vocabularyFlipped}"><span class="vocab-label">${vocabularyFlipped?'ПЕРЕВОД':'АНГЛИЙСКИЙ'}</span><strong>${escapeHTML(vocabularyFlipped?word.translation:word.word)}</strong><span class="vocab-example">${escapeHTML(vocabularyFlipped?(word.contextTranslation||word.context):word.context)}</span><span class="vocab-hint">${vocabularyFlipped?'Нажмите, чтобы увидеть слово':'Нажмите, чтобы увидеть перевод'} ↻</span></button><div class="vocabulary-actions">${conversationSets.some(set=>set.category===word.category)?study.markButton(word,'learned-'+usefulWords.indexOf(word)):''}<button class="secondary" data-vocab-prev>← Назад</button><button class="secondary" data-vocab-speak>◖ Прослушать</button><button class="secondary" data-vocab-save>＋ В мой словарь</button><button class="primary" data-vocab-next>Дальше →</button></div>`:`<p>Все карточки выучены!</p><button class="secondary" data-vocab-list="${escapeHTML(vocabularyCategory)}">Вернуться к списку</button>` }</div>`;
}
function time(t) { return `${String(Math.floor(t / 60)).padStart(2,'0')}:${String(Math.floor(t % 60)).padStart(2,'0')}`; }
let film = null;
function selectMovie(next) {
  $('#player')?.pause();
  $('#player')?.remove();
  if (videoURL.startsWith('blob:')) URL.revokeObjectURL(videoURL);
  film = next;
  watchPosition = 0;
  videoURL = film?.url || '';
  videoName = subtitleName = '';
  cues = film ? parse(film.en) : [];
  ruCues = film ? parse(film.ru) : [];
  render();
}
function watch() {
  return `${heading('КИНОЗАЛ YAPSLAY','Просмотр','Выберите фильм с двойными субтитрами или откройте своё видео.')}
    <div class="cinema-menu">${films.map((f,i)=>`
      <button data-film="${i}" aria-pressed="${film===f}">
        <small>${f.genre} · EN + RU</small><strong>${f.title}</strong><span>${f.description}</span>
      </button>`).join('')}
      <button data-film="own" aria-pressed="${!film}"><small>С компьютера или телефона</small><strong>Своё видео</strong><span>Видео и субтитры SRT / VTT</span></button>
    </div>
    <div class="watch-layout"><section class="panel">
      <div class="subtitle-head"><h2>${film?.title || 'Своё видео'}</h2>
      ${film ? '<button class="secondary" id="first-line">К первой реплике ▶</button>' : ''}</div>
      <div class="player-box">${videoURL ? `<video id="player" controls playsinline preload="metadata" src="${videoURL}"></video>` : `<div class="empty-player"><div class="play-circle">▶</div><strong>Выберите фильм выше</strong><p>Или загрузите видео и субтитры ниже</p></div>`}<div id="video-captions" class="caption-overlay"></div></div>
      ${film ? `<p id="film-status" role="status" class="notice"></p><button id="film-retry" class="secondary" hidden>Загрузить ещё раз</button>
        <p class="notice">© ${film.year} <a href="${film.site}" target="_blank" rel="noopener">Blender Foundation</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a> · Видео с Internet Archive<br>
        Субтитры · <a href="${film.subs}" target="_blank" rel="noopener">EN${film===films[0]?' · авторы Wikimedia Commons':''}</a> · <a href="${film.rus}" target="_blank" rel="noopener">RU</a>${film===films[0]?' (исправлены опечатки) · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">EN CC BY-SA 4.0</a>':''}</p>
        <label class="upload">Открыть свою копию фильма с этими субтитрами<input id="film-copy" type="file" accept="video/*"></label>` : `<div class="player-foot"><div class="upload-row"><label class="upload">＋ Выбрать видео<input id="video-file" type="file" accept="video/*"></label><label class="upload">＋ English SRT/VTT<input id="subtitle-file" type="file" accept=".srt,.vtt,text/vtt"></label><label class="upload">＋ Русский SRT/VTT<input id="subtitle-ru-file" type="file" accept=".srt,.vtt,text/vtt"></label></div></div>
      <p class="notice">${escapeHTML([videoName,subtitleName].filter(Boolean).join(' · '))} Файлы доступны до перезагрузки страницы или смены фильма.</p>`}
    </section>
    <section class="panel"><div class="subtitle-head"><h2>Субтитры</h2><span class="tag">${cues.length ? 'Реплик · '+cues.length : 'ПРИМЕР'}</span></div>
      <p class="subtitle-help">Нажмите на слово для перевода. «Часть фразы» выделит несколько слов, а ＋ сохранит всю реплику.</p>
      ${readingRoom.markup()}
    </section></div>
    <details class="other-cinema"><summary>Ссылка на фильм в GoDeaf</summary><section class="panel"><div class="subtitle-head"><div><div class="eyebrow">ВАША ИСТОРИЯ</div><h2 style="margin-top:7px">Фильм на GoDeaf</h2></div><span class="tag">GO DEAF ↗</span></div><p class="link-caption">Вставьте ссылку, сохраните её и откройте страницу фильма на GoDeaf.</p><form id="source-form" class="link-form"><input id="source-input" type="url" placeholder="https://14dec.godeaf.one/…" value="${escapeHTML(source)}" aria-label="Ссылка на фильм" required><button class="primary">Сохранить ссылку <span>↗</span></button></form><p class="link-caption">Фильм откроется в новой вкладке на GoDeaf. Чтобы пользоваться помощником YapSlay поверх фильма, откройте эту ссылку в Google Chrome с установленным расширением.</p>${source ? `<div class="source-box"><span>${escapeHTML(source)}</span><a class="source-link" href="${escapeHTML(source)}" target="_blank" rel="noopener noreferrer">Открыть на GoDeaf ↗</a></div>` : ''}</section></details>`;
}
function dictionary() { return study.savedPage(); }
function practice() {
  return grammarQuiz ? grammarLab.view() : study.dashboard();
}
function grammarTableMarkup(id) {
  const tables = grammarTables[id] || [];
  if (!tables.length) return '';
  return `<section class="tense-schemes"><div class="eyebrow">НАГЛЯДНАЯ СХЕМА</div><h2>Как построить предложение</h2><p>Сравните три формы. «Кто?» — человек или предмет, о котором мы говорим.</p>${tables.map(table => `<div class="tense-table-wrap"><h3>${escapeHTML(table.name)}</h3><div class="table-scroll"><table class="tense-table"><thead><tr><th scope="col">Форма</th><th scope="col">Схема</th><th scope="col">Пример и перевод</th></tr></thead><tbody>${table.rows.map(([kind,formula,en,ru]) => `<tr><th scope="row">${escapeHTML(kind)}</th><td>${escapeHTML(formula)}</td><td><strong>${escapeHTML(en)}</strong><small>${escapeHTML(ru)}</small></td></tr>`).join('')}</tbody></table></div></div>`).join('')}${tables.some(table => table.rows.some(row => row[1].includes("3-я форма"))) ? '<p class="notice">3-я форма — причастие прошедшего времени: например, see → saw → seen.</p>' : ''}</section>`;
}
function grammar() {
  try { learnerStore.setItem('slovo-last-grammar-level',grammarLevel); } catch {}
  const lesson = grammarLessons.find(item => item.id === grammarLessonId);
  if (lesson) {
    const levelLessons = grammarLessons.filter(item => item.level === lesson.level);
    const index = levelLessons.findIndex(item => item.id === lesson.id);
    const next = levelLessons[index + 1];
    const done = grammarProgress[lesson.id];
    return `${heading(`${lesson.level} · ${charms.relics[lesson.level].name} / ТЕМА ${String(index + 1).padStart(2,'0')}`, escapeHTML(lesson.title), 'Разберите правило, посмотрите примеры и закрепите его на практике.')}<div class="lesson-top"><button class="secondary" data-grammar-back>← Все темы ${lesson.level}</button><span data-topic-status class="tag">${done ? `ЛУЧШИЙ РЕЗУЛЬТАТ: ${done.correct} / ${done.total}` : studio.finished(lesson.id) ? 'ПРАКТИКА ПРОЙДЕНА' : 'НОВАЯ ТЕМА'}</span></div>${grammarLab.entry(lesson.id)}<article class="panel lesson-body"><div class="eyebrow">ПРОСТЫМИ СЛОВАМИ</div><h2>Когда это пригодится?</h2><p class="lesson-explanation">${escapeHTML(lesson.explanation)}</p><div class="lesson-rule"><span>КАК ПОСТРОИТЬ</span><p>${escapeHTML(lesson.pattern)}</p></div>${grammarMemory.note(lesson.id)}${grammarTableMarkup(lesson.id)}${grammarLab.examples(lesson)}<h2>Ещё примеры</h2><p class="notice">Нажмите на слово, чтобы услышать его отдельно. Кнопки рядом воспроизводят всю фразу в обычном и медленном темпе.</p><div class="lesson-examples">${[...lesson.examples,...(cinemaExamples[lesson.id] || [])].map(([en,ru]) => `<div><strong>${studio.phrase(en)} ${studio.sound(en)} ${studio.sound(en,true)}</strong><span>${escapeHTML(ru)}</span></div>`).join('')}</div><div class="lesson-action"><div><div class="eyebrow">ТЕПЕРЬ ВАША ОЧЕРЕДЬ</div><h2>Закрепим на практике?</h2><p>10 заданий от выбора формы до диктанта. Сложные можно повторить отдельно.</p>${studio.grammarLink(lesson)}</div><button class="primary" data-lab="continue" data-id="${lesson.id}">К тренировке →</button></div>${next ? `<button class="text-link next-lesson" data-grammar-open="${escapeHTML(next.id)}">Следующая тема: ${escapeHTML(next.title)} →</button>` : ''}</article>`;
  }
  return chapters.grammarIndex();
}
function showGrammarLesson(id) { const lesson = grammarLessons.find(item => item.id === id); if (!lesson) return; grammarLessonId = id; grammarLevel = lesson.level; grammarQuiz = null; page = 'grammar'; go('grammar'); }
function lessonsPage() {
  const lesson = thematicLessons.find(item => item.id === thematicLessonId);
  if (!lesson && workbook.current) return workbook.view();
  if (!lesson) return `${workbook.home()}${heading('ПРАКТИКА · A1 — C1','Тематические уроки','30 ситуаций для самостоятельной практики.')}${course.summary()}<div class="lesson-topic-grid">${course.visible().map(item=>`<button class="lesson-topic-card" data-thematic-open="${escapeHTML(item.id)}"><span class="book-band">${charms.plate(item.id)}<small>${escapeHTML(item.tag)}<br><i>${escapeHTML(item.level)}</i></small></span><strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.description)}</span>${course.preview(item.id)}<b>${course.label(item.id)}</b></button>`).join('')}</div><p class="notice">Уровни ориентировочные. Вы можете начать с любой темы.</p>`;
  return `${heading(`${escapeHTML(lesson.tag)} / ${escapeHTML(lesson.level)}`,escapeHTML(lesson.title),escapeHTML(lesson.description))}<div class="lesson-top"><button class="secondary" data-thematic-back>← Все уроки</button></div>${course.view(lesson,`<article class="panel lesson-body thematic-lesson"><div class="eyebrow">НАЧНЁМ С ПРОСТОГО</div><h2>О чём урок</h2><p>${escapeHTML(lesson.intro)}</p><h2>Слова и фразы</h2><p class="notice">Нажмите на слово, чтобы добавить его в свой словарь.</p><div class="thematic-words">${lesson.words.map(([en,ru,example])=>`<article><button class="sheet-term" data-sheet-word="${escapeHTML(en)}" data-sheet-translation="${escapeHTML(ru)}" data-sheet-context="${escapeHTML(example)}">${escapeHTML(en)}</button> ${studio.sound(en)}<strong>${escapeHTML(ru)}</strong><p lang="en">${escapeHTML(example)} ${studio.sound(example)}</p></article>`).join('')}</div><section class="thematic-exercise"><div class="eyebrow">ПОПРОБУЙТЕ САМИ</div><h2>${escapeHTML(lesson.question)}</h2><div class="grammar-options">${lesson.options.map((choice,index)=>`<button class="option ${thematicAnswer !== null && index === lesson.answer ? 'correct' : ''} ${thematicAnswer === index && index !== lesson.answer ? 'incorrect' : ''}" data-thematic-choice="${index}" ${thematicAnswer !== null ? 'disabled' : ''}>${escapeHTML(choice)}</button>`).join('')}</div><p role="status">${thematicAnswer === null ? 'Выберите один вариант.' : `${thematicAnswer === lesson.answer ? 'Верно!' : 'Пока не совсем.'} ${escapeHTML(lesson.feedback)}`}</p>${thematicAnswer !== null ? '<button class="secondary" data-thematic-retry>Попробовать ещё раз</button>' : ''}</section><div class="lesson-action"><div><div class="eyebrow">ЗАКРЕПИМ?</div><h2>Повторите слова урока</h2>${study.controls(true)}</div><button class="primary" data-go="practice">Перейти к тренажёрам →</button></div></article>`)}`;
}

let watchPosition=0;
// History state is scoped to this tab and entry. Shared links stay free of personal data.
function rememberSection() {
  const view = {page};
  if(page==='lessons') Object.assign(view,{book:workbook.current,lesson:thematicLessonId});
  if(page==='grammar') Object.assign(view,{level:grammarLevel,lesson:grammarLessonId});
  if(page==='sheets') view.sheet=sheetPage;
  if(page==='words') view.folder=wordFolders.active;
  if(page==='vocab') Object.assign(view,{size:study.size,topic:study.topic,list:vocabularyListCategory,category:vocabularyCategory,index:vocabularyIndex});
  try {
    if(JSON.stringify(history.state?.slovo)!==JSON.stringify(view))
      history.replaceState({...history.state,slovo:view},'');
  } catch { /* Navigation still works when storage is restricted. */ }
}
function initialSection() {
  const saved=history.state?.slovo;
  if(!saved || !chapters.sections.some(section=>section.id===saved.page)) return go('home');
  page=saved.page;
  if(page==='lessons'){
    if(Number.isInteger(saved.book) && saved.book && saved.book>=-6 && saved.book<=bookLessons.length)
      return workbook.open(saved.book);
    if(thematicLessons.some(l=>l.id===saved.lesson)) thematicLessonId=saved.lesson;
  }
  if(page==='grammar'){
    if(grammarLevels.some(l=>l.id===saved.level)) grammarLevel=saved.level;
    if(grammarLessons.some(l=>l.id===saved.lesson)) grammarLessonId=saved.lesson;
  }
  if(page==='words') wordFolders.restoreSelection(saved.folder);
  if(page==='sheets' && Number.isInteger(saved.sheet) && sheets[saved.sheet]) sheetPage=saved.sheet;
  if(page==='vocab'){
    study.restoreList(saved);
    if(usefulWords.some(w=>w.category===saved.list)) vocabularyListCategory=saved.list;
    if(usefulWords.some(w=>w.category===saved.category)) vocabularyCategory=saved.category;
    if(Number.isSafeInteger(saved.index) && saved.index>=0) vocabularyIndex=saved.index;
  }
  render();
}
function render() {
  $('#crumb').textContent = ({home:'ГЛАВНАЯ',watch:'ПРОСМОТР',words:'МОЙ СЛОВАРЬ',practice:'ТРЕНАЖЁРЫ',grammar:'ГРАММАТИКА',vocab:'ПОПУЛЯРНЫЕ СЛОВА',sheets:'ШПАРГАЛКИ',lessons:'УРОКИ'})[page];
  rememberSection();
  const priorPlayer=$('#player');
  if(priorPlayer && priorPlayer.currentSrc===videoURL && priorPlayer.readyState) {
    watchPosition=priorPlayer.ended ? 0 : priorPlayer.currentTime;
    priorPlayer.pause();
  }
  readingRoom.stop();
  edition.cleanup();
  document.querySelectorAll('.top-categories button').forEach(button => { const active = button.dataset.page === page; button.classList.toggle('active', active); if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current'); });
  chapters.sync();
  content.dataset.chapter = page;
  updateWordCount(); content.innerHTML = page === 'home' ? home() : page === 'lessons' ? lessonsPage() : page === 'sheets' ? studySheets() : page === 'watch' ? watch() : page === 'words' ? dictionary() : page === 'vocab' ? vocabulary() : page === 'grammar' ? grammar() : practice();
  if (page === 'watch') {
    $('#source-form').onsubmit = event => { event.preventDefault(); try { const url = new URL($('#source-input').value); if (url.protocol !== 'https:' || !(url.hostname === 'godeaf.one' || url.hostname.endsWith('.godeaf.one'))) throw Error(); source = url.href; learnerStore.setItem(sourceKey, source); render(); flash('Ссылка сохранена'); } catch { alert('Введите ссылку HTTPS на страницу godeaf.one.'); } };
    document.querySelectorAll('[data-film]').forEach(button => button.onclick = () => {
      const next = films[button.dataset.film] || null;
      if (next !== film) selectMovie(next);
      if (!next) $('#video-file').click();
    });
    if (film) {
      const player = $('#player'), status = $('#film-status');
      const retry = $('#film-retry');
      retry.onclick = () => {
        retry.hidden = true;
        status.textContent = '';
        const position = player.currentTime;
        player.load();
        if (position) player.currentTime = position;
      };
      player.onerror = () => {
        retry.hidden = false;
        status.textContent = 'Видео недоступно. Проверьте соединение или откройте свою копию ниже. Субтитры и словарь работают отдельно.';
      };
      if (player.error) player.onerror();
      $('#first-line').onclick = () => {
        readingRoom.stop();
        player.currentTime = cues[0].start;
        player.play().catch(() => { if (!player.error) status.textContent = 'Нажмите ▶ на видео для запуска.'; });
      };
    }
    ($('#video-file') || $('#film-copy')).onchange = e => { const f = e.target.files[0]; if (!f) return; if (videoURL.startsWith('blob:')) URL.revokeObjectURL(videoURL); watchPosition=0; videoURL = URL.createObjectURL(f); videoName = f.name; render(); };
    if (!film) $('#subtitle-file').onchange = async e => { const f = e.target.files[0]; if (!f) return; const parsed = parse(await f.text()); if (!parsed.length) { alert('Не удалось прочитать субтитры. Попробуйте файл SRT или VTT.'); return; } cues = parsed; subtitleName = f.name; const player = $('#player'); const position = player?.currentTime || 0; const wasPlaying = player && !player.paused; render(); const newPlayer = $('#player'); if (newPlayer) { newPlayer.currentTime = position; if (wasPlaying) newPlayer.play().catch(() => {}); } flash('Субтитры загружены'); };
    if (!film) $('#subtitle-ru-file').onchange = async e => { const f=e.target.files[0]; if (!f) return; const parsed=parse(await f.text()); if (!parsed.length) { alert('Не удалось прочитать субтитры.'); return; } ruCues=parsed; flash('Русские субтитры загружены'); readingRoom.updateRu(); };
    readingRoom.init();
    const current=$('#player');
    if(current && watchPosition>0) current.currentTime=watchPosition;
  }
  if (page === 'words') {
    $('#add-word').onclick = () => openWord('','');
    study.syncSaved();
    $('#export-words').onclick = () => learningTransfer.download(false);
    $('#export-progress').onclick = () => learningTransfer.download(true);
    $('#import-words').onchange = learningTransfer.restore;
  }
  if (page === 'home') edition.sync();
  navigatorSlovo.sync();
  workbook.sync();
  if (page === 'practice' && !grammarQuiz) study.updatePlan();
}
function parse(text) { return text.replace(/\r/g,'').split(/\n\s*\n/).map(block => { const lines = block.split('\n'), ix = lines.findIndex(line => line.includes('-->')); if (ix < 0) return null; const match = lines[ix].match(/(\d{1,2}:)?\d{2}:\d{2}[,.]\d+\s*-->\s*(\d{1,2}:)?\d{2}:\d{2}[,.]\d+/); if (!match) return null; const ts = match[0].split(/\s*-->\s*/).map(s => s.replace(',','.').split(':').reduce((n,v) => n * 60 + Number(v),0)); return { start: ts[0], end: ts[1], text: lines.slice(ix+1).join(' ').replace(/<[^>]*>/g,'').trim() }; }).filter(c => c && c.text && c.end > c.start).sort((a,b)=>a.start-b.start); }
let translationRequest = 0;
async function openWord(word, context, index = null, localTranslation = '', fromSubtitles = false) {
  editingIndex = index; const request = ++translationRequest;
  const player = $('#player'); if (player && !player.paused) player.pause();
  $('#word-memory').value = index === null ? '' : words[index].mnemonic || '';
  $('#word-input').value = word; $('#translation-input').value = ''; $('#context-input').value = context;
  $('#translation-status').textContent = '';
  wordFolders.prepare(); $('#word-dialog').showModal();
  if (typeof localTranslation === 'function') {
    const status = $('#translation-status'), field = $('#translation-input');
    status.textContent = 'Подбираю перевод…';
    let result = '';
    try { result = await localTranslation(); } catch { /* Allow manual entry offline. */ }
    if (request !== translationRequest || !$('#word-dialog').open || $('#word-input').value !== word) return;
    if (result && !field.value.trim()) field.value = result;
    status.textContent = field.value.trim() ? '' : 'Введите перевод вручную.';
    return;
  }
  if (localTranslation) {
    $('#translation-input').value = localTranslation;
    if(fromSubtitles) $('#translation-status').textContent = 'Из русских субтитров по времени реплики. Проверьте совпадение.';
    return;
  }
  if (!word || index !== null || word.length > 500) return;
  $('#translation-status').textContent = 'Переводим с MyMemory… Выбранное слово или фраза отправляется сервису.';
  try {
    const url = new URL('https://api.mymemory.translated.net/get');
    url.searchParams.set('q', word); url.searchParams.set('langpair', 'en|ru');
    const response = await fetch(url); if (!response.ok) throw Error();
    const data = await response.json();
    if (request !== translationRequest || !$('#word-dialog').open || $('#word-input').value !== word) return;
    const translation = SlovoTranslation.chooseTranslation(data, word); if (!translation) throw Error();
    if (!$('#translation-input').value.trim()) $('#translation-input').value = translation;
    $('#translation-status').textContent = 'Перевод MyMemory — проверьте и при необходимости исправьте.';
  } catch { if (request === translationRequest && $('#word-dialog').open) $('#translation-status').textContent = 'Перевод недоступен. Можно ввести его вручную.'; }
}
document.addEventListener('click', event => { const b = event.target.closest('button'); if (!b) return; if (b.dataset.page) { if (b.dataset.page === 'grammar') grammarLessonId=null; go(b.dataset.page); } if (b.dataset.thematicOpen) { if(page!=='lessons')go('lessons'); thematicLessonId=b.dataset.thematicOpen; thematicAnswer=null; render(); window.scrollTo(0,0); } if (b.hasAttribute('data-thematic-back')) { thematicLessonId=null; thematicAnswer=null; render(); window.scrollTo(0,0); } if (b.dataset.thematicChoice !== undefined) { thematicAnswer=Number(b.dataset.thematicChoice); render(); document.querySelector('.thematic-exercise')?.scrollIntoView({block:'center'}); } if (b.hasAttribute('data-thematic-retry')) { thematicAnswer=null; render(); document.querySelector('.thematic-exercise')?.scrollIntoView({block:'center'}); } if (b.dataset.sheetWord) { editingIndex=null; $('#word-memory').value=''; ++translationRequest; $('#word-input').value=b.dataset.sheetWord; $('#translation-input').value=b.dataset.sheetTranslation; $('#context-input').value=b.dataset.sheetContext; $('#translation-status').textContent=''; wordFolders.prepare(); $('#word-dialog').showModal(); } if (b.dataset.sheetPage !== undefined) { sheetPage=Number(b.dataset.sheetPage); render(); $(".album").scrollIntoView(); } if (b.dataset.vocabList) { vocabularyListCategory=b.dataset.vocabList; render(); window.scrollTo(0,0); } if (b.hasAttribute('data-vocab-list-back')) { vocabularyListCategory=null; render(); window.scrollTo(0,0); } if (b.hasAttribute('data-vocab-list-practice')) { vocabularyCategory=vocabularyListCategory; vocabularyIndex=0; vocabularyFlipped=false; vocabularyListCategory=null; render(); document.querySelector('.vocabulary-panel')?.scrollIntoView({behavior:'smooth'}); } if (b.dataset.vocabEntry !== undefined) { const item=usefulWords[Number(b.dataset.vocabEntry)]; if (item) { editingIndex=null; $('#word-memory').value=''; ++translationRequest; $('#word-input').value=item.word; $('#translation-input').value=item.translation; $('#context-input').value=item.context || ''; $('#translation-status').textContent=''; wordFolders.prepare(); $('#word-dialog').showModal(); } } if (b.dataset.vocabCategory) { vocabularyCategory=b.dataset.vocabCategory; vocabularyIndex=0; vocabularyFlipped=false; render(); } if (b.hasAttribute('data-vocab-flip')) { vocabularyFlipped=!vocabularyFlipped; render(); } if (b.hasAttribute('data-vocab-prev') || b.hasAttribute('data-vocab-next')) { const pool=cardPool(); vocabularyIndex=(vocabularyIndex+(b.hasAttribute('data-vocab-next')?1:-1)+pool.length)%pool.length; vocabularyFlipped=false; render(); } if (b.hasAttribute('data-vocab-save')) { const pool=cardPool(), item=pool[vocabularyIndex%pool.length]; openWord(item.word,item.context||'',null,item.translation); } if (b.hasAttribute('data-vocab-speak')) { const pool=cardPool(), item=pool[vocabularyIndex%pool.length]; if ('speechSynthesis' in window) {const utterance=new SpeechSynthesisUtterance(item.word); utterance.lang='en-US'; speechSynthesis.cancel(); slovoVoice.speak(utterance);} else flash('Произношение недоступно в браузере'); } if (b.dataset.grammarLevel) { grammarLevel=b.dataset.grammarLevel; grammarLessonId=null; render(); } if (b.hasAttribute('data-grammar-back')) { grammarLessonId=null; render(); window.scrollTo(0,0); } if (b.dataset.grammarOpen) showGrammarLesson(b.dataset.grammarOpen); if (b.dataset.grammarTrain) grammarLab.start(b.dataset.grammarTrain); if (b.hasAttribute('data-grammar-return') && grammarQuiz) showGrammarLesson(grammarQuiz.lessonId); if (b.hasAttribute('data-grammar-retry') && grammarQuiz) grammarLab.start(grammarQuiz.lessonId); if (b.dataset.overlayWord) openWord(b.dataset.overlayWord,b.dataset.context); if (b.dataset.edit !== undefined) { const index=Number(b.dataset.edit), w=words[index]; openWord(w.word,w.context || '',index); $('#translation-input').value=w.translation; } if (b.dataset.go) go(b.dataset.go); const lines = cues.length ? cues : demo; if (b.dataset.word) openWord(b.dataset.word, lines[Number(b.dataset.index)]?.text || ''); if (b.dataset.phrase !== undefined) { const c = lines[Number(b.dataset.phrase)]; openWord(c.text,c.text,null,readingRoom.translation(Number(b.dataset.phrase)),true); } if (b.dataset.time !== undefined && $('#player') && cues.length) $('#player').currentTime = Number(b.dataset.time);  });
$('#word-form').addEventListener('submit', event => { if (event.submitter?.value === 'cancel') return; event.preventDefault(); const word = $('#word-input').value.trim(), translation = $('#translation-input').value.trim(); if (!word || !translation) return; const entry={ word, translation, context: $('#context-input').value.trim() };
const association=$('#word-memory').value.trim();
if (association) entry.mnemonic=association;
const folder=$('#word-folder').value;
if(folder)entry.folder=folder;

const duplicate=words.findIndex((w,i)=>i!==editingIndex&&w.word.toLowerCase()===word.toLowerCase()&&w.translation.toLowerCase()===translation.toLowerCase()&&(w.context||'')===entry.context);
if(duplicate!==-1){
  const existing=words[duplicate];
  if(editingIndex!==null){
    $('#translation-status').textContent='Такая запись уже есть в словаре.';
    return;
  }
  if((existing.folder||'')!==folder){
    if(!confirm('Переместить существующую запись из «'+(existing.folder||'Без папки')+'» в «'+(folder||'Без папки')+'»?'))return;
    if(folder)existing.folder=folder;else delete existing.folder;
  }
  if(association)existing.mnemonic=association;
}else if(editingIndex===null)words.push(entry);
else words[editingIndex]=entry;
wordFolders.saved(entry);
saveWords();
$('#word-dialog').close();
if(page==='words')render();
else if(page==='vocab'&&study.size)study.refresh();
flash('Сохранено · '+(folder||'Без папки'));
});
initialSection();

// Filter only the visible list so the search field keeps focus while typing.
document.addEventListener('input', event => {
  if (event.target.id !== 'vocab-list-search') return;
  const query = event.target.value.trim().toLocaleLowerCase();
  const entries = [...document.querySelectorAll('.vocab-list-entry')];
  let visible = 0;
  for (const entry of entries) { entry.hidden = !entry.dataset.vocabSearch.includes(query); if (!entry.hidden) visible++; }
  document.querySelector('.vocab-list-count').textContent = `Показано: ${visible}`;
  document.querySelector('.vocab-list-empty').hidden = visible !== 0;
});
