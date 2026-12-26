// The extension uses local voices without reading preferences from video sites.
const slovoVoice = (() => {
  const synth = window.speechSynthesis;
  const key = 'slovo-english-voice';
  const isHelper = Boolean(globalThis.chrome?.runtime?.id);
  let selected = '';
  try { if (!isHelper) selected = localStorage.getItem(key) || ''; } catch {}
  const ranks = [
    /Google US English/i, /Google UK English Female/i,
    /natural|premium|enhanced|улучшенн|повышенн/i,
    /Samantha|Саманта/i, /Karen|Карен/i, /Moira|Мойра/i,
    /Tessa|Тесса/i, /Daniel|Дэниэл/i, /Google UK English Male/i
  ];
  function rank(v) {
    const n = ranks.findIndex(r=>r.test(v.name+' '+v.voiceURI));
    return n<0 ? ranks.length : n;
  }
  function voices() {
    return (synth?.getVoices?.() || []).filter(v=>/^en[-_]/i.test(v.lang) && (!isHelper || v.localService))
      .sort((a,b)=>rank(a)-rank(b));
  }
  function pick(id=selected,offline=false) {
    const pool=voices().filter(v=>!offline || v.localService);
    return pool.find(v=>v.voiceURI===id) || pool.find(v=>rank(v)<ranks.length) ||
      pool.find(v=>v.default);
  }
  function apply(u,voice) {
    if (voice) u.voice=voice;
    u.lang=voice?.lang || 'en-US';
  }
  function speak(u,id=selected,onFallback) {
    const voice=pick(id);
    apply(u,voice);
    const error=u.onerror;
    if (voice && !voice.localService) {
      u.onerror=e=>{
        if (['canceled','interrupted'].includes(e.error)) return error?.(e);
        const local=pick('',true);
        if (!local) return error?.(e);
        const retry=new SpeechSynthesisUtterance(u.text);
        apply(retry,local);
        retry.rate=u.rate;
        retry.onend=u.onend;
        retry.onerror=error;
        onFallback?.(local);
        synth.speak(retry);
      };
    }
    synth.speak(u);
  }
  // Some macOS engines enumerate voices synchronously on the first request.
  setTimeout(()=>synth?.getVoices?.(), 350);
  function settings(trigger) {
    const panel=document.createElement('dialog');
    panel.className='voice-picker';
    panel.setAttribute('aria-labelledby','voice-heading');
    panel.innerHTML=`<form method="dialog">
      <button value="close" class="voice-close" aria-label="Закрыть">×</button>
      <h2 id="voice-heading">Голос озвучки</h2>
      <label>Английский голос<select aria-label="Английский голос"></select></label>
      <p class="voice-info"></p>
      <blockquote lang="en">A little practice every day makes a big difference.</blockquote>
      <div role="status"></div>
      <footer><button type="button">▷ Послушать</button><button value="save">Сохранить</button></footer>
    </form>`;
    document.body.append(panel);
    const list=panel.querySelector('select');
    const info=panel.querySelector('.voice-info');
    const status=panel.querySelector('[role=status]');
    const preview=panel.querySelector('[type=button]');
    function describe() {
      const v=pick(list.value);
      info.textContent=!synth?'В этом браузере нет озвучки.':v && !v.localService ?
        'Онлайн-голос. Браузер отправляет текст сервису озвучки. При сбое включится голос устройства.' :
        'Озвучка на устройстве. Список зависит от браузера и установленных голосов.';
      preview.disabled=!synth;
    }
    function refresh(id) {
      const auto=pick('');
      list.replaceChildren(new Option('Авто · '+(auto?.name || 'English'),''));
      for(const v of voices()) list.add(new Option(v.name+' · '+v.lang+(v.localService?'':' · онлайн'),v.voiceURI));
      list.value=id;
      if(list.selectedIndex<0) list.selectedIndex=0;
      describe();
    }
    trigger.onclick=()=>{
      refresh(selected);
      status.textContent='';
      panel.returnValue='';
      panel.showModal();
    };
    synth?.addEventListener?.('voiceschanged',()=>{if(panel.open) refresh(list.value || selected)});
    list.onchange=()=>{synth?.cancel();status.textContent='';describe()};
    preview.onclick=()=>{
      synth.cancel();
      const u=new SpeechSynthesisUtterance(panel.querySelector('blockquote').textContent);
      u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error)) status.textContent='Этот голос недоступен. Выберите другой.'};
      status.textContent='';
      speak(u,list.value,v=>status.textContent='Онлайн-голос недоступен. Звучит '+v.name+'.');
    };
    panel.onclose=()=>{
      synth?.cancel();
      if(panel.returnValue==='save'){
        selected=list.value;
        try { localStorage.setItem(key,selected); } catch {}
      }
    };
  }
  return {speak,settings};
})();
