(() => {
  // A local preview should share the hosted edition, never a path on the Mac.
  const official = 'https://perrybazinga.github.io/slovo-web/';
  const url = location.protocol === 'https:' ? new URL('.',location.href).href : official;
  const panel = document.createElement('dialog');
  panel.className = 'voice-picker access-picker';
  panel.setAttribute('aria-labelledby','access-heading');
  panel.innerHTML = `<button class="voice-close" aria-label="Закрыть" type="button">×</button>
    <h2 id="access-heading">Кто занимается?</h2>
    <div class="learner-controls"><select id="local-learner" aria-label="Профиль на этом устройстве"></select><button type="button" data-enter>Открыть</button></div>
    <details><summary>＋ Новый профиль</summary>
      <form data-profile-form><label>Имя или псевдоним<input name="nickname" required maxlength="32" autocomplete="off"></label>
      <button>Создать и открыть</button></form>
    </details>
    <p class="learner-warning">Профили хранятся в этом браузере без пароля. На общем устройстве любой может выбрать любой профиль. Для приватности используйте разные профили браузера.</p>
    <h2>Поделиться YapSlay</h2>
    <p>Открыть сайт может любой, у кого есть ссылка. Ссылка не содержит словаря и прогресса.</p>
    <label>Ссылка на платформу<input readonly type="url"></label>
    <button type="button" data-copy-address>Скопировать ссылку</button>
    <div role="status"></div>`;
  document.body.append(panel);
  yapAccount?.attach(panel);
  const input=panel.querySelector('input[readonly]'),status=panel.querySelector('[role=status]');
  input.value=url;
  const trigger=document.querySelector('.access-open');
  trigger.title=learnerStore.name+' · Профили и ссылка на YapSlay';
  if(yapAccount){
    panel.querySelector('#access-heading').textContent=yapAccount.current?'Мой аккаунт':'Вход в YapSlay';
    trigger.setAttribute('aria-label',yapAccount.current?'Мой аккаунт':'Войти или зарегистрироваться');
    trigger.title=trigger.getAttribute('aria-label');
  }
  function choose(){
    learnerStore.showProfiles(panel);
    panel.showModal();
  }
  trigger.onclick=choose;
  if(learnerStore.shared){
    const active=document.createElement('button');
    active.type='button';
    active.className='current-learner';
    active.textContent='Профиль · '+learnerStore.name+'　Сменить';
    active.onclick=choose;
    document.querySelector('main header').after(active);
  }
  if(learnerStore.choose){
    panel.classList.add('choose-learner');
    panel.oncancel=e=>e.preventDefault();
    panel.addEventListener('close',()=>{panel.oncancel=null;panel.classList.remove('choose-learner')},{once:true});
    choose();
  }
  panel.querySelector('.voice-close').onclick=()=>panel.close();
  panel.onclose=()=>{status.textContent=''};
  panel.querySelector('[data-copy-address]').onclick=async()=>{
    try {
      await navigator.clipboard.writeText(url);
      status.textContent='Ссылка скопирована';
    } catch {
      input.select();
      status.textContent='Скопируйте выделенную ссылку вручную.';
    }
  };
})();
