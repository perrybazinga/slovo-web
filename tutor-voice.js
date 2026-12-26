// Only the YapSlay service on this Mac receives the short, mono PCM recording.
function tutorVoice(box, isBusy) {
 const $=s=>box.querySelector(s), form=$('form'), input=$('textarea');
 const bar=document.createElement('div');
 bar.className='tu-voice';
 bar.innerHTML=`
   <div><label><input type="checkbox" checked> Ответ вслух</label>
   <label><input type="checkbox"> Проверить текст</label></div>
   <div><span role="status"></span><button type="button" hidden>Отмена</button></div>`;
 form.before(bar);
 const mic=document.createElement('button');
 mic.type='button';
 mic.className='tu-mic';
 mic.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0014 0v-2M12 19v3M9 22h6"/></svg>';
 input.before(mic);
 const [speak,review]=bar.querySelectorAll('input'), note=bar.querySelector('span'),cancel=bar.querySelector('button');
 const synth=window.speechSynthesis;
 let active=null, utterance=null, warmed=false;
 function warm(){
   if(warmed)return;
   warmed=true;
   tutorEngine.macChat('',[],'A2','warm').catch(()=>{warmed=false});
 }
 function quiet(){
   box.classList.remove('speaking');
   if(utterance){utterance=null;synth?.cancel()}
 }
 function read(text,manual=false,append=false){
   if(!text||active||box.hidden||document.hidden||(!manual&&!speak.checked))return;
   if(!append)quiet();
   if(!synth){note.textContent='Озвучка недоступна в этом браузере.';return}
   const u=utterance=new SpeechSynthesisUtterance(text);
   u.lang='en-US';u.rate=0.93;
   u.onstart=()=>{if(!box.hidden&&!active)box.classList.add('speaking')};
   u.onend=()=>{if(utterance===u){utterance=null;box.classList.remove('speaking')}};
   u.onerror=()=>{
     if(utterance===u){utterance=null;box.classList.remove('speaking');note.textContent='Озвучка не запустилась. Нажмите «Слушать».'}
   };
   const local=synth.getVoices().filter(v=>v.localService&&/^en[-_]/.test(v.lang));
   const preferred=local.find(v=>/Daniel|Дэниел|Oliver|Arthur|Alex|Даниэль/i.test(v.name))||local.find(v=>v.lang==='en-GB')||local.find(v=>v.lang==='en-US');
   if(preferred){u.voice=preferred;u.lang=preferred.lang}
   try{synth.speak(u);return true}catch{u.onerror()}
 }
 speak.onchange=()=>{if(!speak.checked)quiet()};
 function sync(){
   const recording=active?.recorder?.state==='recording';
   box.classList.toggle('listening',!!recording);
   mic.disabled=isBusy()||!!active&&!recording;
   mic.title=recording?'Завершить запись':'Записать голосовое сообщение';
   mic.setAttribute('aria-label',mic.title);
   mic.setAttribute('aria-pressed',String(!!recording));
   input.readOnly=!!active;
   cancel.hidden=!active;
   $('button[type=submit]').disabled=$('.tu-new').disabled=!!active||isBusy();
 }
 function release(job){
   clearInterval(job.timer);
   job.stream?.getTracks().forEach(t=>t.stop());
 }
 function stop(){
   quiet();
   const job=active;
   if(!job)return;
   active=null;
   job.controller.abort();
   if(job.recorder?.state==='recording')job.recorder.stop();
   release(job);note.textContent='';sync();
 }
 async function transcribe(job){
   release(job);
   if(active!==job)return;
   sync();note.textContent='Распознаю речь на Mac…';
   try{
     const bytes=await new Blob(job.chunks).arrayBuffer();
     const decoded=await new OfflineAudioContext(1,1,16000).decodeAudioData(bytes);
     const samples=decoded.getChannelData(0).subarray(0,480000);
     const pcm=Int16Array.from(samples,v=>Math.max(-32768,Math.min(32767,Math.round(v*32768))));
     const response=await fetch('http://localhost:38471/transcribe',{
       method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
       headers:{'Content-Type':'application/octet-stream'},body:pcm,
       signal:AbortSignal.any([job.controller.signal,AbortSignal.timeout(60000)])
     });
     const result=await response.json();
     if(active!==job)return;
     const text=result.transcript?.trim();
     if(!response.ok||!text){
       note.textContent=result.error||'Не удалось разобрать речь. Повторите запись.';
       return;
     }
     active=null;sync();
     input.value=text;
     if(review.checked||text.length>input.maxLength){
       note.textContent=text.length>input.maxLength?'Сократите сообщение до 500 знаков.':'Проверьте текст и нажмите ↑';
       input.focus({preventScroll:true});
     }else{
       note.textContent='';form.requestSubmit();
     }
   }catch(error){
     if(active===job)note.textContent=error.name==='EncodingError'?'Запись слишком короткая. Повторите фразу.':'Не удалось распознать речь. Проверьте подключение к голосовому помощнику на Mac.';
   }finally{
     if(active===job){active=null;sync()}
   }
 }
 mic.onclick=async()=>{
   if(isBusy())return;
   if(active){if(active.recorder?.state==='recording')active.recorder.stop();sync();return}
   if(input.value.trim()){note.textContent='Сначала отправьте или уберите черновик.';return}
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){note.textContent='Для записи откройте YapSlay в Chrome.';return}
   quiet();warm();
   const job=active={chunks:[],controller:new AbortController()};
   sync();note.textContent='Жду доступа к микрофону…';
   try{
     job.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,channelCount:1}});
     if(active!==job){release(job);return}
     const recorder=job.recorder=new MediaRecorder(job.stream);
     recorder.ondataavailable=e=>job.chunks.push(e.data);
     recorder.onstop=()=>transcribe(job);
     recorder.onerror=()=>{if(active===job){stop();note.textContent='Ошибка записи. Попробуйте ещё раз.'}};
     recorder.start();
     const started=performance.now();
     const tick=()=>{
       const seconds=Math.floor((performance.now()-started)/1000);
       note.textContent='● Говорите · 0:'+String(seconds).padStart(2,'0')+' / 0:30';
       if(seconds>=30&&recorder.state==='recording')recorder.stop();
     };
     job.timer=setInterval(tick,250);tick();sync();
   }catch(error){
     if(active!==job)return;
     stop();
     note.textContent=error.name==='NotAllowedError'?'Разрешите микрофон для YapSlay в настройках браузера.':'Микрофон недоступен. Проверьте устройство.';
   }
 };
 cancel.onclick=stop;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 window.addEventListener('pagehide',stop);
 sync();
 return {sync,stop,warm,read,get active(){return !!active},clear(){note.textContent='';quiet()}};
}
