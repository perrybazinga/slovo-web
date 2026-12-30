// Populate only with the public project URL and publishable key after applying the migration.
const yapAccount = (() => {
  const url='https://rcwvgdtsjwzhhaapchde.supabase.co', publicKey='sb_publishable_0XCc2qziNk2LMKEc35wLJg_QhQ-qJO2';
  if (!url || !publicKey) return null;
  // Confirmation links return to the sign-in form. Never leave credentials in shared URLs.
  const confirmed=location.hash.startsWith('#access_token=');
  if(confirmed)history.replaceState(null,'',location.pathname);
  const sessionKey='yap.auth.v1', cacheKey='yap.account.v1';
  const synced=new Set(['slovo_words_v1','slovo-folders-v1','slovo-mastery-v1','slovo-study-v1',
    'slovo_grammar_progress_v1','slovo.workbook.v1','slovo-grammar-recall-v1','slovo.courses.v1',
    'slovo-grammar-lab-1','slovo.monstera.v1','slovo-last-grammar-level','slovo-skip-known',
    'slovo.scene.1','yap.movies.v1','yap.friends.v1']);
  const cache=JSON.parse(sessionStorage.getItem(cacheKey)||'null');
  const current=cache?.owner===JSON.parse(sessionStorage.getItem(sessionKey)||'null')?.user?.id ? cache : null;
  let sdk, timer, status, busy=false, conflict=false, stopped=false;
  const persist=()=>sessionStorage.setItem(cacheKey,JSON.stringify(current));
  const say=text=>{
    if(status)status.textContent=text;
    const bar=document.querySelector('.current-learner');
    if(current&&bar)bar.textContent='Аккаунт · '+text;
  };
  function client(){
    if(!sdk)sdk=new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      tag.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.8/dist/umd/supabase.js';
      tag.crossOrigin='anonymous';
      tag.integrity='sha384-l7yJnh/cWKcqeTC5adHUdc5b+J4Kb2QTGRSkCQehn1YT5xEFlrgwnXOYuvrtI1F6';
      tag.onload=()=>resolve(window.supabase.createClient(url,publicKey,{auth:{
        storage:sessionStorage,storageKey:sessionKey,detectSessionInUrl:false
      }}));
      tag.onerror=()=>{sdk=null;reject(new Error('SDK'))};
      document.head.append(tag);
    });
    return sdk;
  }
  function change(k,v){
    if(stopped||current.payload[k]===v)return;
    if(v===undefined)delete current.payload[k];else current.payload[k]=String(v);
    if(synced.has(k)){
      current.dirty=true;
      if(conflict){persist();return}
      say('Сохраняю…');
      clearTimeout(timer);
      timer=setTimeout(sync,450);
    }
    persist();
  }
  function reset(){
    history.replaceState(null,'',location.pathname);
    location.reload();
  }
  async function sync(){
    if(busy||stopped||!current||conflict)return;
    busy=true;
    try{
      const db=await client();
      const {data:{user},error}=await db.auth.getUser();
      if(error||user?.id!==current.owner)throw Error('session');
      const table=()=>db.from('yap_progress');
      if(!current.dirty){
        const {data,error}=await table().select('revision').eq('owner',current.owner).single();
        if(error)throw error;
        if(data.revision!==current.revision){
          conflict=true;
          say('Есть новая версия. Войдите заново, чтобы загрузить её.');
          return;
        }
      } else {
        const payload=Object.fromEntries(Object.entries(current.payload).filter(([k])=>synced.has(k)));
        const revision=current.revision+1;
        const {data,error}=await table().update({payload,revision}).eq('owner',current.owner)
          .eq('revision',current.revision).select('revision');
        if(error)throw error;
        if(data?.[0]?.revision!==revision){
          conflict=true;
          say('Прогресс изменён на другом устройстве. Скачайте копию перед выходом и войдите заново.');
          return;
        }
        current.revision=revision;
        current.dirty=[...synced].some(k=>payload[k]!==current.payload[k]);
        if(!stopped)persist();
      }
      say(current.dirty?'Сохраняю…':'Сохранено в аккаунте');
      if(current.dirty)timer=setTimeout(sync,300);
    }catch{say('Нет синхронизации. Проверьте сеть и повторите.');}
    finally{busy=false}
  }
  function attach(panel){
    const block=document.createElement('section');
    block.className='yap-login';
    panel.querySelector('#access-heading').after(block);
    if(current){
      panel.querySelectorAll('.learner-controls,details,.learner-warning').forEach(el=>el.hidden=true);
      block.innerHTML=`<strong></strong><p aria-live="polite"></p><button data-sync>Сохранить сейчас</button>
        <button data-signout>Выйти</button>`;
      block.querySelector('strong').textContent=(current.login || current.email);
      status=block.querySelector('p');
      block.querySelector('[data-sync]').onclick=sync;
      block.querySelector('[data-signout]').onclick=async()=>{
        if(busy){say('Дождитесь окончания синхронизации.');return}
        if(current.dirty)await sync();
        if(current.dirty&&!confirm('Остались несохранённые изменения. Выйти и потерять их?'))return;
        stopped=true;
        clearTimeout(timer);
        try{await (await client()).auth.signOut({scope:'local'})}catch{}
        sessionStorage.removeItem(cacheKey);
        sessionStorage.removeItem(sessionKey);
        reset();
      };
      window.addEventListener('online',sync);
      window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
      window.addEventListener('beforeunload',event=>{
        if(current.dirty&&!stopped){event.preventDefault();event.returnValue=''}
      });
      document.addEventListener('visibilitychange',()=>{if(!document.hidden||current.dirty)sync()});
      sync();
      return;
    }
    block.innerHTML=`<form>
      <label>Логин<input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="128" placeholder="Например, luna_27" required></label>
      <label>Пароль<input type="password" name="password" placeholder="Не менее 8 символов" minlength="8" autocomplete="current-password" required></label>
      <button value="login">Войти</button> <button value="register">Регистрация</button>
      <p aria-live="polite"></p>
      <small>Для регистрации придумайте логин из 3–30 латинских букв, цифр или знаков _ и -. Сохраните пароль — восстановить его по почте нельзя.</small>
      <small>Словарь, прогресс и список фильмов сохраняются в Supabase. При первом входе можно перенести данные гостя.</small>
      </form><h3>Без входа · на этом устройстве</h3>`;
    status=block.querySelector('p');
    if(confirmed){
      say('Почта подтверждена. Войдите в аккаунт.');
      queueMicrotask(()=>{if(!panel.open)panel.showModal()});
    }
    block.querySelector('form').onsubmit=async e=>{
      e.preventDefault();
      if(busy)return;
      busy=true;
      say('Подключаюсь…');
      const form=e.target, login=form.elements.username.value.trim().toLowerCase(),password=form.elements.password.value;
      const register=e.submitter?.value==='register';
      try{
        // Map names to non-deliverable identifiers. Keep access for existing email accounts.
        const legacy=!register && /^[^@ ]+@[^@ ]+\.[^@ ]+$/.test(login);
        if(!legacy&&!/^[a-z0-9_-]{3,30}$/.test(login)){
          say('Логин должен содержать от 3 до 30 символов. Используйте латинские буквы, цифры, _ или -.');return;
        }
        const email=legacy?login:login+'@accounts.yapslay.invalid';
        const db=await client();
        const {data,error}=register?await db.auth.signUp({email,password}):
          await db.auth.signInWithPassword({email,password});
        if(error?.status===429){say('Слишком много попыток. Попробуйте позже.');return}
        if(error?.code==='user_already_exists'||error?.code==='email_exists'){say('Логин уже занят. Выберите другой или нажмите «Войти».');return}
        if(error){say(register?'Не удалось зарегистрироваться. Попробуйте другой логин или повторите позже.':'Проверьте логин и пароль.');return}
        form.reset();
        if(!data.session){say('Не удалось открыть аккаунт. Попробуйте войти позже.');return}
        const owner=data.user.id;
        const table=db.from('yap_progress');
        let row=await table.select('payload,revision').eq('owner',owner).maybeSingle();
        if(row.error)throw row.error;
        if(!row.data)row=await db.from('yap_progress').insert({owner,payload:{}}).select('payload,revision').single();
        if(row.error)throw row.error;
        const payload=Object.fromEntries(Object.entries(row.data.payload).filter(([k,v])=>synced.has(k)&&typeof v==='string'));
        let dirty=false;
        if(!Object.keys(payload).length){
          const guest=Object.fromEntries([...synced].map(k=>[k,learnerStore.getItem(k)]).filter(([,v])=>v!==null));
          if(Object.keys(guest).some(k=>!['slovo.monstera.v1','slovo-last-grammar-level'].includes(k)) &&
            confirm('Это пустой аккаунт. Скопировать в него словарь и прогресс из профиля «'+learnerStore.name+'» на этом устройстве? Если профиль чужой, нажмите «Отмена», чтобы начать с нуля.')){
            Object.assign(payload,guest);
            dirty=true;
          }
        }
        sessionStorage.setItem(cacheKey,JSON.stringify({owner,login,payload,revision:row.data.revision,dirty}));
        reset();
      }catch{say('Не удалось загрузить аккаунт. Проверьте подключение и повторите вход.')}
      finally{busy=false}
    };
  }
  return {current,attach,store:current&&{
    name:(current.login || current.email),shared:true,choose:false,showProfiles(){},
    key:k=>'yap.'+current.owner+'.'+k,
    getItem:k=>current.payload[k]??null,setItem:change,removeItem:k=>change(k,undefined)
  }};
})();
