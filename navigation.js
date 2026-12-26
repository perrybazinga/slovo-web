const navigatorSlovo=(()=>{
  const dialog=document.createElement('dialog');
  dialog.className='sl-finder';
  dialog.setAttribute('aria-label','Поиск по Slovo');
  dialog.innerHTML=`<div class="sl-head"><input type="search" aria-label="Что найти" placeholder="Слово, перевод, тема или фильм" autocomplete="off"><button aria-label="Закрыть поиск">×</button></div>
    <div class="sl-results"></div><small>Enter — открыть первый результат · Esc — закрыть</small>`;
  document.body.append(dialog);
  const input=dialog.querySelector('input'), list=dialog.querySelector('.sl-results');
  const top=document.createElement('button');
  top.type='button';
  top.className='sl-up';
  top.textContent='↑';
  top.setAttribute('aria-label','В начало страницы');
  top.onclick=()=>window.scrollTo(0,0);
  top.hidden=true;
  document.body.append(top);
  window.addEventListener('scroll',()=>top.hidden=scrollY<innerHeight,{passive:true});
  const norm=t=>t.toLowerCase().replace(/ё/g,'е').replace(/’/g,"'").trim();
  const key='slovo-recent-v1';
  let recent=[];
  try {
    const data=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(data)) recent=data.filter(v=>typeof v==='string').slice(0,4);
  } catch {}
  const sections=[...document.querySelector('#chapter-picker').options].map(o=>({
    label:o.textContent,kind:'Раздел',id:o.value
  }));
  function lessons(){
    return [
      ...bookLessons.map(l=>({id:"b/"+l.n,kind:"Курс · "+l.level,label:l.n+". "+l.title,more:[l.rule,l.tip,l.example,l.q,l.reply,l.ar].join(" ")})),
      ...grammarLessons.map(l=>({id:'g/'+l.id,kind:'Грамматика · '+l.level,label:l.title,more:[l.pattern,screenQuotes[l.id][0],screenQuotes[l.id][2],...l.examples.flat()].join(' ')})),
      ...thematicLessons.map(l=>({id:'l/'+l.id,kind:'Урок · '+l.level,label:l.title,more:[l.description,...l.words.flat()].join(' ')})),
      ...sheets.map((s,i)=>({id:'s/'+i,kind:'Шпаргалка',label:s.title,more:s.items.flat().join(' ')}))
    ];
  }
  function open(id,term){
    dialog.close();
    if(id==='personal'||id==='word') return study.lookup(term,id==='personal');
    if(id.startsWith('b/'))return workbook.open(Number(id.slice(2)));
    if(id.startsWith('g/')) return showGrammarLesson(id.slice(2));
    if(id.startsWith('l/')){
      go('lessons');
      thematicLessonId=id.slice(2);
      thematicAnswer=null;
      render();
    }else if(id.startsWith('s/')){
      sheetPage=Number(id.slice(2));
      go('sheets');
      $('.album').scrollIntoView();
    }else if(sections.some(s=>s.id===id)){
      if(id==='grammar') grammarLessonId=null;
      go(id);
    }
  }
  function row(item){
    const b=document.createElement('button');
    b.type='button';
    const title=document.createElement('strong'),kind=document.createElement('span');
    title.textContent=item.label;
    kind.textContent=item.kind;
    b.append(title,kind);
    b.onclick=()=>open(item.id,item.term);
    return b;
  }
  function group(parent,label,items){
    if(!items.length) return;
    const h=document.createElement('h3');
    h.textContent=label;
    parent.append(h,...items.map(row));
  }
  function last(items){
    return recent.map(id=>items.find(l=>l.id===id)).filter(Boolean);
  }
  let catalogue=[];
  function search(){
    const q=norm(input.value);
    list.replaceChildren();
    list.scrollTop=0;
    if(!q){
      group(list,'Недавно открывали',last(catalogue));
      group(list,'Все разделы',sections);
      return;
    }
    const rank=x=>x===q?0:x.startsWith(q)?1:x.includes(q)?2:3;
    const terms=(data,id)=>data.filter(([a,b])=>norm(a+' '+b).includes(q))
      .sort(([a],[b])=>rank(norm(a))-rank(norm(b))).slice(0,6)
      .map(([term,kind])=>({id,term,kind,label:term}));
    group(list,'Разделы',sections.filter(s=>norm(s.label).includes(q)));
    group(list,'Мой словарь',terms(words.map(w=>[w.word,w.translation]),'personal'));
    group(list,'Темы',catalogue.filter(l=>norm(l.label).includes(q)).slice(0,7));
    group(list,'Популярные слова',terms(slovoFrequency,'word'));
    group(list,'В примерах и цитатах',catalogue.filter(l=>!norm(l.label).includes(q)&&norm(l.more.replace(/[\[\]]/g,'')).includes(q)).slice(0,8));
    if(!list.children.length) list.textContent='Ничего не найдено. Попробуйте часть слова или перевод.';
  }
  function show(){
    catalogue=lessons();
    input.value='';
    search();
    dialog.showModal();
    input.focus();
  }
  dialog.querySelector('button').onclick=()=>dialog.close();
  input.oninput=search;
  document.querySelector('.find-open').onclick=show;
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.code==='KeyK'&&!document.querySelector('dialog[open]')){
      e.preventDefault();
      show();
    } else if(dialog.open){
      const buttons=[...list.querySelectorAll('button')];
      const i=buttons.indexOf(document.activeElement);
      if(e.key==='Enter'&&document.activeElement===input) buttons[0]?.click();
      if(['ArrowDown','ArrowUp'].includes(e.key)){
        e.preventDefault();
        (buttons[i+(e.key==='ArrowDown'?1:-1)]||input).focus();
      }
    }
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.hasAttribute('data-sheet-quiz'))study.trainSheet();
    if(b.hasAttribute('data-recall')){
      const hidden=$('.study-sheet').classList.toggle('sl-recall');
      b.setAttribute('aria-pressed',String(hidden));
      b.textContent=hidden?'Показать переводы':'Скрыть переводы';
      document.querySelectorAll('.sheet-reveal').forEach(x=>x.remove());
      document.querySelectorAll('.sheet-item').forEach(item=>{
        item.classList.remove('revealed');
        if(!hidden)return;
        const show=document.createElement('button');
        show.className='sheet-reveal';
        show.textContent='Проверить себя';
        show.onclick=()=>{item.classList.add('revealed');show.remove()};
        item.append(show);
      });
    }
  });
  let lessonQuery='',lessonStatus='';
  function lessonFinder(grid){
    const controls=document.createElement('div');
    controls.className='sl-filter';
    controls.innerHTML=`<input type="search" aria-label="Поиск уроков" placeholder="Название, слово или перевод">
      <select aria-label="Статус урока"><option value="">Все уроки</option><option value="started">В процессе</option><option value="new">Новые</option><option value="done">Пройденные</option></select>
      <button>Сбросить</button><span role="status"></span>`;
    grid.before(controls);
    const field=controls.querySelector('input'),status=controls.querySelector('select');
    field.value=lessonQuery;
    status.value=lessonStatus;
    const items=course.visible().map(l=>({text:norm([l.title,l.description,...l.words.flat()].join(' ')),state:course.progress(l.id)}));
    function filter(){
      lessonQuery=field.value;
      lessonStatus=status.value;
      let shown=0;
      Array.from(grid.children).forEach((el,i)=>{
        const item=items[i];
        el.hidden=!(item.text.includes(norm(lessonQuery))&&(!lessonStatus||lessonStatus===item.state));
        if(!el.hidden) shown++;
      });
      controls.querySelector('span').textContent=shown?'Найдено '+shown+' из '+items.length:'Нет совпадений. Проверьте уровень или сбросьте фильтры.';
    }
    field.oninput=status.onchange=filter;
    controls.querySelector('button').onclick=()=>{field.value=status.value='';filter();field.focus()};
    filter();
  }
  function sync(){
    if(page==='lessons' && $('.lesson-topic-grid')) lessonFinder($('.lesson-topic-grid'));
    const id=page==='lessons'&&workbook.current>0?'b/'+workbook.current:page==='grammar'&&grammarLessonId?'g/'+grammarLessonId:
      page==='lessons'&&thematicLessonId?'l/'+thematicLessonId:page==='sheets'?'s/'+sheetPage:'';
    if(id&&recent[0]!==id){
      recent=[id,...recent.filter(k=>k!==id)].slice(0,4);
      try{localStorage.setItem(key,JSON.stringify(recent))}catch{}
    }
    if(page==='home'&&recent.length){
      const container=document.createElement('section');
      container.className='sl-recent';
      group(container,'Вернуться к материалам',last(lessons()).slice(0,3));
      if(container.children.length) $('.folio')?.after(container);
    }
  }
  return {sync};
})();
