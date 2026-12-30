// External catalog. Load the official clip only when the viewer expands the scene.
const filmShelf=(()=>{
  const key='yap.movies.v1', size=12;
  let saved=new Set(),offset=0;
  try {saved=new Set(JSON.parse(learnerStore.getItem(key)||'[]'))} catch {}
  const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g,' ').trim();
  const records=movieLinks.map(([id,title,year])=>({id,title,year,text:norm(title+' '+id+' '+year)}));
  // WatchEnglish combines some two-part episodes. Use its own numbering.
  const counts=[24,24,25,24,24,25,24,24,23,17], seriesKey='yap.friends.v1';
  const options=(count,label)=>Array.from({length:count},(_,i)=>`<option value="${i+1}">${label} ${i+1}</option>`).join('');
  const picks=()=>`<section class="screen-picks" aria-label="Быстрый просмотр">
    <article>
      <small>FRIENDS · A2 · 18+</small>
      <h2>Друзья</h2>
      <div class="episode-picker">
        <select aria-label="Сезон Друзей">${options(counts.length,'Сезон')}</select>
        <select aria-label="Серия Друзей"></select>
        <a target="_blank" rel="noopener noreferrer">На WatchEnglish ↗</a>
      </div>
      <button class="secondary" data-note>＋ Фраза из серии</button>
    </article>
    <article>
      <small>HOME ALONE · A2 · 6+</small>
      <h2>Один дома</h2>
      <div class="episode-picker"><span>1990 · 1 ч 43 мин</span>
        <a href="https://watchenglish.tv/movies/один-дома?play=1" target="_blank" rel="noopener noreferrer">На WatchEnglish ↗</a>
      </div>
      <button class="secondary" data-note>＋ Фраза из фильма</button>
    </article>
    <p>Плеер WatchEnglish откроется в новой вкладке. Закройте подсказку и нажмите ▶. В меню субтитров выберите «Английские + русские». Чтобы сохранить фразу в YapSlay, вернитесь сюда и введите её через «＋ Фраза».</p>
    <details><summary>Друзья · В кофейне — отрывок и практика в YapSlay</summary>
      <div class="perk-scene">
        <div data-clip></div>
        <div><b>Фразы для практики</b><p>Учебные примеры по теме сцены. Нажмите на выражение для перевода и сохранения.</p>
        ${practice.map(([en],i)=>`<button class="secondary" data-perk="${i}">${en}</button>`).join('')}
        <p><a href="https://www.youtube.com/watch?v=Rc0NmVpQuqo" target="_blank" rel="noopener noreferrer">Канал Friends на YouTube ↗</a></p></div>
      </div>
    </details>
  </section>`;
  const practice=[['take an order','принять заказ'],['work a shift','отработать смену'],['cover for me','подменить меня'],['run out of milk','остаться без молока'],['keep the change','сдачи не надо']];
  function initPicks(){
    const box=$('.screen-picks'),[season,episode]=box.querySelectorAll('select');
    const play=box.querySelector('a');
    let last;
    try {last=JSON.parse(learnerStore.getItem(seriesKey))} catch {}
    if(Number.isInteger(last?.season)&&counts[last.season-1])season.value=last.season;
    function populate(){
      episode.innerHTML=options(counts[season.value-1],'Серия');
    }
    function update(save){
      play.href='https://watchenglish.tv/shows/friends?season='+season.value+'&episode='+episode.value;
      if(save)try{
        learnerStore.setItem(seriesKey,JSON.stringify({season:+season.value,episode:+episode.value}));
      }catch{flash('Не удалось запомнить серию')}
    }
    populate();
    if(Number.isInteger(last?.episode)&&last.episode>=1&&last.episode<=episode.length)episode.value=last.episode;
    update(false);
    season.onchange=()=>{populate();update(true)};
    episode.onchange=()=>update(true);
    const clip=box.querySelector('[data-clip]');
    function pause(){
      $('#player')?.pause();
      clip.querySelector('iframe')?.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}), 'https://www.youtube-nocookie.com');
    }
    box.querySelectorAll('a').forEach(a=>a.onclick=pause);
    box.querySelectorAll('[data-note]').forEach((btn,i)=>btn.onclick=()=>{
      pause();
      openWord('',i?'Один дома (1990)':`Friends · Сезон ${season.value} · Серия ${episode.value}`);
    });
    box.querySelector('details').ontoggle=e=>{
      clip.replaceChildren();
      if(!e.target.open)return;
      pause();
      clip.innerHTML='<iframe title="Friends · Работа в Central Perk" src="https://www.youtube-nocookie.com/embed/Rc0NmVpQuqo?playsinline=1&amp;cc_load_policy=1&amp;cc_lang_pref=en&amp;enablejsapi=1" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    };
    box.querySelectorAll('[data-perk]').forEach(btn=>btn.onclick=()=>{
      pause();
      const [word,translation]=practice[btn.dataset.perk];
      openWord(word,'Friends · Central Perk',null,translation);
    });
  }
  const html=()=>`<details class="external-catalog"><summary>WatchEnglish · Возможна подписка ↗</summary>
    <p>Это внешний сервис. Даже если начало фильма доступно бесплатно, для продолжения может потребоваться оплата.</p>
    ${picks()}<details class="movie-library">
    <summary>Каталог WatchEnglish · ${records.length.toLocaleString('ru-RU')} фильмов ↗</summary>
    <p>Фильмы открываются на WatchEnglish в новой вкладке. Там действуют условия сервиса. Для сохранения слов в YapSlay выберите фильм выше или загрузите своё видео.</p>
    <div class="movie-tools">
      <input type="search" aria-label="Поиск фильма" placeholder="Название или год">
      <select aria-label="Годы выхода"><option value="">Все годы</option>${[...new Set(records.map(r=>Math.floor(r.year/10)*10))].sort((a,b)=>b-a).map(y=>`<option value="${y}">${y}-е</option>`).join('')}</select>
      <select aria-label="Сортировка фильмов"><option>По популярности</option><option>Сначала новые</option><option>По названию</option></select>
      <button aria-pressed="false" class="secondary" data-saved>Посмотреть позже</button>
    </div>
    <div class="movie-pages"><span role="status"></span><button class="secondary" data-prev>Назад</button><button class="secondary" data-next>Далее →</button></div>
    <div class="movie-results"></div>
  </details></details>`;
  function init(){
    initPicks();
    const external=$('.external-catalog');
    external.ontoggle=()=>{
      if(external.open)$('#player')?.pause();
      else external.querySelector('.screen-picks details').open=false;
    };
    const root=$('.movie-library'),find=root.querySelector('input'),[years,sort]=root.querySelectorAll('select');
    const later=root.querySelector('[data-saved]'),prev=root.querySelector('[data-prev]'),next=root.querySelector('[data-next]');
    offset=0;
    function list(){
      const q=norm(find.value).split(' ');
      const hits=records.filter(r=>(later.ariaPressed!=='true'||saved.has(r.id))&&(!years.value||Math.floor(r.year/10)*10===Number(years.value))&&q.every(w=>r.text.includes(w)));
      if(sort.selectedIndex===1)hits.sort((a,b)=>b.year-a.year);
      if(sort.selectedIndex===2)hits.sort((a,b)=>a.title.localeCompare(b.title,'ru'));
      if(offset>=hits.length)offset=Math.max(0,offset-size);
      prev.disabled=!offset;next.disabled=offset+size>=hits.length;
      later.textContent='Посмотреть позже · '+saved.size;
      root.querySelector('[role=status]').textContent=hits.length?`${offset+1}–${Math.min(hits.length,offset+size)} из ${hits.length}`:'Список пуст';
      root.querySelector('.movie-results').innerHTML=hits.slice(offset,offset+size).map(r=>`
        <article><a href="https://watchenglish.tv/movies/${encodeURIComponent(r.id)}?play=1" target="_blank" rel="noopener noreferrer"><small>${r.year} · WatchEnglish ↗</small>${escapeHTML(r.title)}</a>
        <button data-later="${escapeHTML(r.id)}" aria-label="Посмотреть позже · ${escapeHTML(r.title)}" aria-pressed="${saved.has(r.id)}">${saved.has(r.id)?'✓':'＋'}</button></article>`).join('');
    }
    find.oninput=years.onchange=sort.onchange=()=>{offset=0;list()};
    later.onclick=()=>{later.ariaPressed=String(later.ariaPressed!=='true');offset=0;list()};
    prev.onclick=()=>{offset-=size;list()};
    next.onclick=()=>{offset+=size;list()};
    root.onclick=e=>{
      const b=e.target.closest('[data-later]');
      if(!b)return;
      const id=b.dataset.later,copy=new Set(saved);
      if(copy.has(id))copy.delete(id);else copy.add(id);
      try {learnerStore.setItem(key,JSON.stringify([...copy]));saved=copy;list()}catch{flash('Не удалось сохранить список')}
    };
    root.ontoggle=()=>{if(root.open)$('#player')?.pause()};
    list();
  }
  return {html,init};
})();
