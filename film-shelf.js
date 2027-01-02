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
  </section>`;
  // Original exercises. VoiceTube provides the full interactive transcript on its own site.
  const scenes=[
    ['Лучшие шутки','Lhpu3GdlV3w','208841',[
      ['Are you kidding me?','Ты шутишь?','ты шутишь?'],
      ['Hold on a second.','Погоди секунду.','погоди'],
      ['I used to live here.','Я раньше здесь жил.','раньше'],
      ['Look at his face!','Посмотри на его лицо!','посмотри на'],
      ['How do I get out of this?','Как мне из этого выкрутиться?','выкрутиться из']]],
    ['Росс и Рейчел','iKa52xZO7t0','11342',[
      ['Do you need a hug?','Тебя обнять?','объятие'],
      ['I missed you.','Я скучал по тебе.','скучал'],
      ['You can count on me.','Можешь на меня рассчитывать.','рассчитывать на'],
      ['Is everything all right?','Всё в порядке?','в порядке'],
      ['I feel better now.','Мне уже лучше.','лучше']]],
    ['Свидание Джоуи','3aiJ3m4r2YQ','11331',[
      ['Would you like to go out?','Хочешь сходить на свидание?','сходить на свидание'],
      ['I booked a table.','Я забронировал столик.','забронировал'],
      ['You look amazing.','Ты потрясающе выглядишь.','потрясающе'],
      ['Shall we split the bill?','Разделим счёт?','разделить счёт'],
      ['I had a great time.','Я отлично провёл время.','отлично провёл время']]],
    ['В кофейне','Rc0NmVpQuqo',null,[
      ['Can I take your order?','Могу принять ваш заказ?','принять заказ'],
      ['My shift starts at eight.','Моя смена начинается в восемь.','смена'],
      ['Can you cover for me?','Можешь меня подменить?','подменить'],
      ['We ran out of milk.','У нас закончилось молоко.','закончилось'],
      ['Keep the change.','Сдачи не надо.','сдача']]]
  ];
  const chunks=[
    ['Are you kidding me','Hold on','used to','Look at','get out of'],
    ['hug','missed','count on','all right','better'],
    ['go out','booked','amazing','split the bill','had a great time'],
    ['take your order','shift','cover for','ran out of','change']
  ];
  // Context-specific glosses keep each example usable without a translation API.
  const glosses=[
    ['вспомогательный глагол|ты|шутишь|меня','подожди|часть hold on|артикль|секунду','я|раньше|часть used to|жить|здесь','посмотри|на|его|лицо','как|вспомогательный глагол|я|выбраться|наружу|из|этого'],
    ['вспомогательный глагол|тебе|нужно|артикль|объятие','я|скучал|по тебе','ты|можешь|рассчитывать|на|меня','глагол «быть»|всё|всё|в порядке','я|чувствую себя|лучше|сейчас'],
    ['вежливая форма вопроса|ты|хотел бы|частица инфинитива|пойти|часть go out','я|забронировал|артикль|столик','ты|выглядишь|потрясающе','предложение действия|мы|разделить|артикль|счёт','я|провёл|артикль|отличное|время'],
    ['могу|я|принять|ваш|заказ','моя|смена|начинается|в|восемь','можешь|ты|подменить|часть cover for|меня','у нас|закончилось|часть ran out of|часть ran out of|молоко','оставьте себе|артикль|сдачу']
  ];
  function studio(){
    return `<details class="friends-lab"><summary>Друзья <span>4 видео · 20 учебных фраз</span></summary>
      <div class="scene-nav">${scenes.map(([name],i)=>`<button data-friends-scene="${i}">${name}</button>`).join('')}</div>
      <div class="perk-scene"><div data-clip></div><div data-work></div></div></details>`;
  }
  function initStudio(){
    const lab=$('.friends-lab'),clip=lab.querySelector('[data-clip]'),work=lab.querySelector('[data-work]');
    let scene=0, step=0;
    function pause(){
      clip.querySelector('iframe')?.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}), 'https://www.youtube-nocookie.com');
    }
    function lesson(){
      const [name,video,vt]=scenes[scene];
      $('#player')?.pause();
      lab.querySelectorAll('[data-friends-scene]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.friendsScene===scene)));
      clip.innerHTML=`<iframe title="Friends · ${name}" src="https://www.youtube-nocookie.com/embed/${video}?playsinline=1&amp;cc_load_policy=1&amp;cc_lang_pref=en&amp;enablejsapi=1" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        ${vt?`<a class="vt-link" href="https://www.voicetube.com/videos/${vt}" target="_blank" rel="noopener noreferrer">Интерактивные субтитры в VoiceTube ↗</a>`:''}
        <a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener noreferrer">Открыть на YouTube ↗</a>
        <p>Доступность видео зависит от региона. У внешних сервисов могут быть ограничения.</p>`;
      step=0;
      exercise();
    }
    function exercise(){
      const lines=scenes[scene][3];
      if(step===lines.length){
        work.innerHTML='<h3>Все пять фраз разобраны!</h3><button data-restart>Повторить</button> <button data-next-scene>Следующее видео →</button>';
        return;
      }
      const [en]=lines[step],chunk=chunks[scene][step];
      let token=0;
      const phrase=en.split(/([a-zA-Z]+)/).map(t=>/[a-zA-Z]/.test(t)?`<button data-token="${token++}">${t}</button>`:t).join('');
      const options=[0,1,2].map(n=>lines[(step+n)%lines.length][2]);
      for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]]}
      work.innerHTML=`<small>Учебный пример · ${step+1} / 5</small>
        <div class="scene-line" lang="en">${phrase}</div>
        <p>Нажмите на слово для перевода или сохраните фразу целиком.</p>
        <button data-save-line>＋ Фраза в словарь</button>
        <h4>Как перевести «${chunk}»?</h4>
        ${options.map(o=>`<button data-answer>${o}</button>`).join(' ')}
        <p role="status"></p><button hidden data-advance>${step===4?'Завершить':'Дальше →'}</button>`;
    }
    lab.ontoggle=()=>{
      if(lab.open)lesson();
      else {clip.replaceChildren();work.replaceChildren()}
    };
    $('#player')?.addEventListener('play',pause);
    lab.onclick=e=>{
      if(e.target.closest('a'))pause();
      const b=e.target.closest('button');
      if(!b)return;
      const [name,,,lines]=scenes[scene];
      if(b.hasAttribute('data-friends-scene')){scene=+b.dataset.friendsScene;lesson();return}
      if(b.hasAttribute('data-next-scene')){scene=(scene+1)%scenes.length;lesson();return}
      if(b.hasAttribute('data-restart')){step=0;exercise();return}
      if(b.hasAttribute('data-advance')){step++;exercise();return}
      const [en,ru,meaning]=lines[step];
      if(b.hasAttribute('data-answer')){
        const correct=b.textContent===meaning;
        b.disabled=true;
        b.className=correct?'right':'wrong';
        work.querySelector('[role=status]').textContent=correct?'Верно! '+ru:'Попробуйте ещё раз';
        if(correct){
          work.querySelectorAll('[data-answer]').forEach(o=>o.disabled=true);
          work.querySelector('[data-advance]').hidden=false;
        }
        return;
      }
      pause();
      if(b.hasAttribute('data-token'))openWord(b.textContent,en,null,glosses[scene][step].split('|')[b.dataset.token]);
      if(b.hasAttribute('data-save-line'))openWord(en,'Friends · '+name,null,ru);
    };
  }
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
    function pause(){
      $('#player')?.pause();
      $('.friends-lab').open=false;
    }
    box.querySelectorAll('a').forEach(a=>a.onclick=pause);
    box.querySelectorAll('[data-note]').forEach((btn,i)=>btn.onclick=()=>{
      pause();
      openWord('',i?'Один дома (1990)':`Friends · Сезон ${season.value} · Серия ${episode.value}`);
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
    initStudio();
    const external=$('.external-catalog');
    external.ontoggle=()=>{
      if(external.open){
        $('#player')?.pause();
        $('.friends-lab').open=false;
      }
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
  return {html,init,studio};
})();
