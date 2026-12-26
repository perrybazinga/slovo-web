// Small die-cut illustrations for the journal and grammar index.
const charms = (() => {
  const relics = {
    A1: {name:'Дневник Реддла', art:'diary', en:'This is my diary. It has a blue cover.', tr:'Это мой дневник. У него синяя обложка.'},
    A2: {name:'Кольцо Мракса', art:'ring', en:'I found the ring while I was looking for my keys.', tr:'Я нашла кольцо, пока искала ключи.'},
    B1: {name:'Медальон Слизерина', art:'locket', en:'If I had the key, I could open the locket.', tr:'Если бы у меня был ключ, я могла бы открыть медальон.'},
    B2: {name:'Чаша Пуффендуй', art:'cup', en:'We would have missed the cup if it hadn’t caught the light.', tr:'Мы бы не заметили чашу, если бы она не блеснула на свету.'},
    C1: {name:'Диадема Когтевран', art:'diadem', en:'Only when the dust settled did I notice the diadem.', tr:'Только когда пыль осела, я заметила диадему.'}
  };
  const art = {
    diary:`<g transform="rotate(-10 48 48)"><path fill="#183766" d="M19 11H78V85H20Q12 85 12 77V18Q12 11 19 11Z"/><path fill="#f3d9b2" d="M18 72H78L75 76 78 82H18Q11 77 18 72Z"/><path stroke="#b48b60" stroke-width="1" d="M23 76H75M30 79H75"/><path fill="#3b6297" d="M21 12v59l-8 3V18q0-6 8-6Z"/><path fill="#a12944" d="M27 77h9v16l-5-4-4 4z"/><g stroke="#ffdc8d" fill="none" stroke-width="1.3"><path d="M25 16h48v51H25zM25 25l9-9m30 0 9 9M25 58l9 9m30 0 9-9"/><path d="M49 24l12 17-12 17-12-17zM49 29v24m-8-12h16"/></g><circle cx="49" cy="41" r="4" fill="#e1ae55"/></g>`,
    ring:`<g transform="rotate(-24 48 48)"><path fill="#c88a44" fill-rule="evenodd" d="M14 54a34 34 0 1 0 68 0 34 34 0 1 0-68 0M25 54a23 23 0 1 0 46 0 23 23 0 1 0-46 0"/><path d="M19 63Q44 105 77 65" fill="none" stroke="#ffe0a2" stroke-width="3"/><path fill="#efb85b" d="M13 44l4-16 9-2 2-14 40 0 2 14 9 2 4 16-14 5-7-10H34l-7 10z"/><path fill="#172846" d="M28 17l6-9h28l6 9-5 18H33Z"/><path fill="#466697" d="M34 10l-4 7 11 14 12-21z"/><g stroke="#f8d48c" fill="none" stroke-width="1.4"><path d="M48 11L37 30H59ZM48 11v19"/><circle cx="48" cy="24" r="6"/></g><path fill="none" d="M18 40l6-6 4 4m50 2-6-6-4 4"/></g>`,
    locket:`<path fill="none" stroke="#8f562a" stroke-width="5" d="M16 8Q18 32 48 32T80 8"/><path fill="none" stroke="#ffdc8d" stroke-width="4" stroke-dasharray="2 4" d="M16 8Q18 32 48 32T80 8"/><circle cx="48" cy="28" r="8" fill="#e6a14a"/><path fill="#e5ad5d" d="M39 31H57L74 47V73L58 89H38L22 73V47Z"/><path fill="#ffe5a0" d="M40 36H56L69 49V71L56 84H40L27 71V49Z"/><path fill="#15474c" d="M42 40H54L65 51V69L54 80H42L31 69V51Z"/><path stroke="#93d2ae" stroke-width="2" fill="none" d="M37 67l9-22m-4 30 16-31m-6 30 9-21"/><path fill="none" stroke="#ffd681" stroke-width="4" d="M55 51C50 42 29 55 48 60S48 78 41 69"/>`,
    cup:`<g fill="none"><path stroke-width="9" d="M28 29Q3 9 11 36Q13 45 37 53M68 29Q93 9 85 36Q83 45 59 53"/><path stroke-width="5" stroke="#f4c274" d="M28 29Q3 9 11 36Q13 45 37 53M68 29Q93 9 85 36Q83 45 59 53"/></g><path fill="#c48239" d="M22 18H74Q73 48 54 57L52 69Q53 76 68 78L71 85H25L28 78Q43 76 44 69L42 57Q23 48 22 18Z"/><path fill="#f6c963" stroke="none" d="M25 22H58L50 57Q29 54 25 22"/><ellipse fill="#ffda7e" cx="48" cy="18" rx="27" ry="6"/><ellipse fill="#784431" cx="48" cy="18" rx="20" ry="3"/><path stroke="#fff1ba" fill="none" stroke-width="3" d="M31 28l5 13m-4 39h27M46 69v-8"/><path fill="#274466" d="M48 29l8 10-8 11-8-11z"/><path d="M41 57h14m-13 5h12M28 77h40"/>`,
    diadem:`<path fill="#b9c9de" d="M7 32Q28 54 21 24L39 45 48 11 57 45 75 24Q68 54 89 32L79 71Q48 88 17 71Z"/><path fill="#325793" d="M13 43l9 23Q48 81 74 66l9-23Q64 64 48 43Q32 64 13 43Z"/><path stroke="#ffdc8f" fill="none" d="M19 64Q48 79 77 64M29 43l-1 16 15 7m24-23 1 16-15 7"/><path fill="#fff1c0" d="M48 22L33 51 48 73 63 51Z"/><path fill="#4284bc" d="M48 32L38 51 48 65 58 51Z"/><path fill="#a8e8fd" stroke="none" d="M48 35L40 51 48 57Z"/><g fill="#e8faff"><circle cx="48" cy="12" r="5"/><circle cx="21" cy="24" r="4"/><circle cx="75" cy="24" r="4"/></g>`,
    letter:`<path fill="#fff0c8" d="M10 28h76v48H10z"/><path fill="#e2b780" d="M10 76l38-30 38 30z"/><path fill="#ffefc9" d="M10 28l38 32 38-32z"/><circle fill="#a72643" cx="48" cy="55" r="13"/><circle fill="#771b37" cx="48" cy="55" r="9"/><path stroke="#ffda91" d="M43 50l5 6 5-6m-5 6v5"/>`,
    hat:`<path fill="#58405a" d="M6 69Q6 61 24 57L38 19 70 9 55 27 72 56Q96 63 87 73Q48 91 6 69Z"/><path fill="#32263f" d="M38 19l17 8-11 9 8 6-16 7 8-8-7-6z"/><path fill="#b14b49" d="M24 55Q47 64 69 50L73 60Q50 73 21 64Z"/><path fill="#ffcf72" d="M43 56h13v13H43z"/><path stroke="#f9da8c" d="M28 52l12-30 18-7M15 70l20 5"/>`,
  };
  function sticker(id) {
    return `<svg class="charm charm-${id}" viewBox="0 0 96 96" aria-hidden="true" fill="#482438" stroke="#1d2c49" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">
      ${art[id]}<path stroke-width="1.5" fill="#ffcf72" d="M15 7l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM81 63l3 9 8 3-8 2-3 10-3-10-8-2 8-3z"/></svg>`;
  }
  function example(level,complete) {
    const s=relics[level.id];
    return `<div class="spell-note"><b>${complete?'✦ ':''}${level.id} · ${level.name}</b><details><summary lang="en">${s.en}</summary><div>${s.tr}</div></details></div>`;
  }
  // Gold tooling on the thematic book covers.
  const plates = {
    owl:'M15 22l1-13 9 6q7-3 14 0l9-6-1 14q6 19-15 30Q11 42 15 22M17 25a7 7 0 1 0 14 0a7 7 0 1 0-14 0M33 25a7 7 0 1 0 14 0a7 7 0 1 0-14 0M29 31l3 5 3-5m-13 3 6 11m14-11-6 11M24 24v2m16-2v2',
    frost:'M32 9v46M12 20l40 24M12 44l40-24M25 14l7 7 7-7M25 50l7-7 7 7M12 29l10-3-3-10m33 19-10 3 3 10M12 35l10 3-3 10m33-19-10-3 3-10M32 24l7 4v8l-7 4-7-4v-8z',
    tea:'M12 27h31q0 17-11 20H23Q12 43 12 27ZM43 29q15-3 7 7l-9 4M10 48q19 7 39 0M22 22q-5-4 0-9m7 9q6-5 0-12m7 12q-3-3 0-7M28 30l2 5 5 1-5 1-2 5-2-5-5-1 5-1z',
    key:'M16 49l20-20m-16 16 6 6 5-5-6-6M35 28a8 8 0 0 1 3-15 8 8 0 0 1 13 13 8 8 0 0 1-15 3M41 20a3 3 0 1 0 6 0 3 3 0 1 0-6 0M31 30l4 4M15 35Q2 8 28 25L19 24l4 5-8-1z',
    time:'M16 12h32M16 52h32M20 13q0 13 12 19-12 6-12 19M44 13q0 13-12 19 12 6 12 19M16 17v30m32-30v30M24 22h16l-8 7zM24 48l8-6 8 6zM32 35v3',
    star:'M32 13a19 19 0 1 1 0 38 19 19 0 1 1 0-38M32 6l4 22 22 4-22 4-4 22-4-22-22-4 22-4zM18 18l9 9m10 10 9 9m-28 0 9-9m10-10 9-9',
    quill:'M13 53l31-35M20 44Q14 15 50 10l-2 11-9 5 8-1-6 9-8 1 4 3Q30 44 20 44M29 34l-1-10M25 39l-2-7M32 52h18',
    letter:'M10 20h44v28H10zM10 20l18 13m8 0 18-13M10 48l15-13m14 0 15 13M27 34a5 5 0 1 0 10 0 5 5 0 1 0-10 0M28 12h8m-4-4v8',
    glasses:'M10 35a10 10 0 1 0 20 0 10 10 0 1 0-20 0M34 35a10 10 0 1 0 20 0 10 10 0 1 0-20 0M30 33q2-3 4 0M15 34l4-4m20 4 4-4M32 7l-6 10h6l-3 7 10-11h-7z',
    moon:'M43 14a20 20 0 1 0 7 29Q24 42 43 14ZM46 19l2 7 6 2-6 2-2 7-2-7-6-2 6-2zM21 25l-2 7m7 9 3 2'
  };
  const symbols = {
    meeting:'owl',winter:'frost',cafe:'tea',family:'letter',home:'key',day:'time',
    film:'glasses',rail:'time',shop:'quill',hotel:'key',invite:'letter',cook:'tea',
    work:'quill',lost:'star',flat:'key',friend:'owl',hike:'moon',reviews:'tea',
    negotiation:'time',news:'owl',feedback:'letter',green:'moon',mystery:'glasses',career:'quill',
    research:'glasses',diplomacy:'letter',criticism:'moon',policy:'quill',conflict:'owl',ethics:'star'
  };
  function plate(id) {
    return `<svg class="book-plate" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="32" cy="32" r="30" stroke-width=".8" stroke-dasharray="1 3"/>
      <path d="${plates[symbols[id]] || plates.star}"/></svg>`;
  }
  return {sticker, relics, example, plate};
})();
