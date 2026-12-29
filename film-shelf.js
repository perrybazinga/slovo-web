// External links only. No external players, artwork or remote requests on page load.
const filmShelf=(()=>{
  const key='yap.movies.v1', size=12;
  let saved=new Set(),offset=0;
  try {saved=new Set(JSON.parse(learnerStore.getItem(key)||'[]'))} catch {}
  const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g,' ').trim();
  const records=movieLinks.map(([id,title,year])=>({id,title,year,text:norm(title+' '+id+' '+year)}));
  const html=()=>`<details class="movie-library">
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
  </details>`;
  function init(){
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
        <article><a href="https://watchenglish.tv/movies/${encodeURIComponent(r.id)}" target="_blank" rel="noopener noreferrer"><small>${r.year} · WatchEnglish ↗</small>${escapeHTML(r.title)}</a>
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
