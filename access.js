(() => {
  // A local preview should share the hosted edition, never a path on the Mac.
  const official = 'https://perrybazinga.github.io/slovo-web/';
  const url = location.protocol === 'https:' ? new URL('.',location.href).href : official;
  const panel = document.createElement('dialog');
  panel.className = 'voice-picker access-picker';
  panel.setAttribute('aria-labelledby','access-heading');
  panel.innerHTML = `<button class="voice-close" aria-label="Закрыть" type="button">×</button>
    <h2 id="access-heading">Поделиться Slovo</h2>
    <p>Открыть сайт может любой, у кого есть ссылка. У каждого свой словарь и прогресс в браузере.</p>
    <label>Ссылка на платформу<input readonly type="url"></label>
    <button type="button" data-copy-address>Скопировать ссылку</button>
    <div role="status"></div>`;
  document.body.append(panel);
  const input=panel.querySelector('input'),status=panel.querySelector('[role=status]');
  input.value=url;
  document.querySelector('.access-open').onclick=()=>panel.showModal();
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
