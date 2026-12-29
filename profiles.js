// Local workspaces separate data, not access. Keep the original keys for the
// existing learner. A switch reloads all modules, including pending exercises.
const learnerStore = yapAccount?.store || (() => {
  const listKey='slovo.profiles.v1', tabKey='slovo.learner.tab';
  const profiles=()=>{
    try {
      return JSON.parse(localStorage.getItem(listKey)||'[]').filter(p=>
        typeof p.name==='string' && /^[a-f0-9]{24}$/.test(p.id));
    } catch {return []}
  };
  const id=profiles().find(p=>p.id===sessionStorage.getItem(tabKey))?.id||'main';
  const key=name=>id==='main'?name:'slovo.student.'+id+'.'+name;
  function showProfiles(panel){
    const select=panel.querySelector('#local-learner');
    select.replaceChildren(new Option('Основной профиль','main'));
    for(const entry of profiles())select.add(new Option(entry.name,entry.id));
    select.value=id;
    const enter=target=>{
      sessionStorage.setItem(tabKey,target);
      if(target===id){panel.close();return}
      // A URL can contain the previous learner's open section.
      history.replaceState(null,'',location.pathname);
      location.reload();
    };
    panel.querySelector('[data-enter]').onclick=()=>enter(select.value);
    const form=panel.querySelector('[data-profile-form]');
    form.onsubmit=e=>{
      e.preventDefault();
      const input=form.elements.nickname, name=input.value.trim();
      const list=profiles();
      if(!name||[...select.options].some(o=>o.text.toLowerCase()===name.toLowerCase())){
        input.setCustomValidity('Введите другое имя');input.reportValidity();return;
      }
      const newId=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
      try{
        localStorage.setItem(listKey,JSON.stringify([...list,{id:newId,name}]));
        enter(newId);
      }catch{input.setCustomValidity('Браузер не смог сохранить профиль');input.reportValidity()}
    };
    form.oninput=()=>form.elements.nickname.setCustomValidity('');
  }
  return {
    key,showProfiles,
    name:profiles().find(p=>p.id===id)?.name||'Основной профиль',
    shared:profiles().length>0,
    choose:profiles().length>0&&!sessionStorage.getItem(tabKey),
    getItem:k=>localStorage.getItem(key(k)),
    setItem:(k,v)=>localStorage.setItem(key(k),v),
    removeItem:k=>localStorage.removeItem(key(k)),
  };
})();
