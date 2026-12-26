// Existing records without a folder remain in the inbox. Names travel with each exported word.
const wordFolders=(()=>{
  const key='slovo-folders-v1';
  const clean=s=>typeof s==='string'?s.trim().replace(/\s+/g,' ').slice(0,50):'';
  const lower=s=>clean(s).toLowerCase();
  const reserved=['Все слова','Без папки'];
  const esc=s=>escapeHTML(s);
  let current=null, lastChoice=null;
  function names(){
    let stored=[];
    try{const a=JSON.parse(learnerStore.getItem(key));if(Array.isArray(a))stored=a}catch{}
    return [...new Set([...stored,...words.map(w=>w.folder)].map(clean).filter(Boolean))];
  }
  function save(list){learnerStore.setItem(key,JSON.stringify([...new Set(list)]))}
  function select(name){
    current=name;
    study.resetWordFilters();
    render();
  }
  const inFolder=(w,name=current)=>name===null||clean(w.folder)===name;
  const items=(name=current)=>words.filter(w=>inFolder(w,name));
  const options=(chosen='')=>['',...names()].map(n=>`<option value="${esc(n)}" ${n===chosen?'selected':''}>${esc(n||reserved[1])}</option>`).join('');
  function prepare(){
    const w=editingIndex===null?null:words[editingIndex];
    document.querySelector('#word-folder').innerHTML=options(w?clean(w.folder):page==='words'?current:lastChoice??current);
  }
  function panel(stats){
    const labels=names();
    if(current&&!labels.includes(current))current=null;
    return `<div class="wf-head"><h2>Папки</h2><button class="secondary" data-wf="new">＋ Создать папку</button></div>
      <div class="wf-grid">${[null,'',...labels].map(name=>{
        const list=items(name),{count,percent}=stats(list);
        return `<button class="wf-card" data-wf="select" ${name===null?'':'data-folder="'+esc(name)+'"'} aria-pressed="${current===name}">
        <strong>${esc(name===null?reserved[0]:name||reserved[1])}</strong>
        <span>${list.length?'Выучено '+count+' из '+list.length+' · '+percent:'Пока пусто'}</span>
        <progress value="${count}" max="${list.length||1}"></progress></button>`;
      }).join('')}</div>
      ${current?`<div class="wf-head wf-edit"><button data-wf="rename">Переименовать</button><button data-wf="delete">Удалить папку</button></div>`:''}`;
  }
  const modal=document.createElement('dialog');
  modal.className='wf-dialog';
  modal.setAttribute('aria-labelledby','wf-title');
  modal.innerHTML=`<form><h2 id="wf-title"></h2><label>Название папки<input maxlength="50" required autocomplete="off" placeholder="Например, Из сериалов"></label><p role="status"></p><div class="wf-head"><button type="button" class="secondary">Отмена</button><button class="primary" type="submit"></button></div></form>`;
  document.body.append(modal);
  const input=modal.querySelector('input'),note=modal.querySelector('p');
  modal.querySelector('[type=button]').onclick=()=>modal.close();
  function edit(action){
    const deleting=action==='delete',rename=action==='rename',inline=action==='inline';
    const old=current;
    modal.querySelector('h2').textContent=deleting?'Удалить «'+old+'»?':rename?'Переименовать папку':'Новая папка';
    input.parentElement.hidden=input.disabled=deleting;
    input.value=rename?old:'';
    note.textContent=deleting?'Записи перейдут в «Без папки». Прогресс сохранится.':'';
    modal.querySelector('[type=submit]').textContent=deleting?'Удалить папку':rename?'Сохранить':'Создать';
    modal.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      const name=deleting?'':clean(input.value);
      const list=names().filter(n=>!(rename||deleting)||n!==old);
      if(!deleting&&(!name||[...list,...reserved].some(n=>lower(n)===lower(name)))){
        note.textContent=name?'Такая папка уже есть. Выберите другое название.':'Введите название папки.';
        input.focus();
        return;
      }
      if(name)list.push(name);
      save(list);
      if(rename||deleting){
        if(lastChoice===old)lastChoice=name;
        for(const w of words)if(inFolder(w,old)){
          if(name)w.folder=name;else delete w.folder;
        }
        saveWords();
        study.folderChanged(old,name);
      }
      modal.close();
      if(inline)$('#word-folder').innerHTML=options(name);
      else select(name);
    };
    modal.showModal();
    if(!deleting)input.select();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-wf]');
    if(!b)return;
    const cmd=b.dataset.wf;
    if(cmd==='select')select(b.dataset.folder??null);
    else edit(cmd);
  });
  document.addEventListener('change',e=>{
    const field=e.target;
    if(!field.matches('[data-wf-move]'))return;
    const w=words[Number(field.dataset.wfMove)];
    if(!w)return;
    if(field.value)w.folder=field.value;else delete w.folder;
    saveWords();render();flash('Перемещено в «'+(field.value||reserved[1])+'»');
  });
  window.addEventListener('storage',e=>{
    if(e.key!==learnerStore.key(key))return;
    if(page==='words')render();
    const field=$('#word-folder');
    if($('#word-dialog').open)field.innerHTML=options(field.value);
  });
  function restore(data){
    const all=names();
    const resolve=v=>{
      const name=clean(v);
      if(!name||reserved.some(r=>lower(r)===lower(name)))return '';
      const existing=all.find(n=>lower(n)===lower(name));
      if(existing)return existing;
      all.push(name);
      return name;
    };
    if(Array.isArray(data.folders))data.folders.forEach(resolve);
    for(const w of data.words)if(w&&typeof w==='object')w.folder=resolve(w.folder);
    save(all);
  }
  return {panel,prepare,items,inFolder,options,names,restore,
    get active(){return current},
    restoreSelection(name){current=name===''||names().includes(name)?name:null},
    reset(){current=null},
    saved(w){lastChoice=clean(w.folder);if(page==='words'&&current!==null)current=lastChoice},
    sources(opt){return ['',...names()].map(n=>{
      const count=items(n).length;
      return count?opt('folder:'+n,(n||reserved[1])+' · '+count):'';
    }).join('')}
  };
})();
