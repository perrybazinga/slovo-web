(()=>{
 const open=document.querySelector('#tutor-open');
 const box=document.createElement('section');
 box.id='slovo-tutor';
 box.hidden=true;
 box.setAttribute('aria-label','Разговор на английском');
 box.innerHTML=`
 <div class="tu-head">${open.innerHTML}<strong>YapSlay AI</strong><strong class="tu-name">Томас Шелби</strong>
 <select aria-label="Уровень английского"><option>A1</option><option selected>A2</option><option>B1</option><option>B2</option><option>C1</option></select>
 <button class="tu-new" title="Новый разговор" aria-label="Новый разговор">↻</button>
 <button class="tu-close" aria-label="Свернуть чат">×</button></div>
 <div class="tu-info">
 <svg class="tu-teacher" viewBox="0 0 522 526" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
 <g class="tom-portrait">
 <image href="assets/thomas-tutor.png" width="522" height="526"/>
 <g class="tom-eyes" fill="#e6cfc0">
   <path d="M108 194Q134 158 167 196L164 215Q134 226 106 209ZM206 193Q231 158 265 188L265 211Q234 222 205 210Z"/>
   <path d="M111 196Q135 216 163 197M210 197Q236 213 261 193" stroke="#805d4a" stroke-width="4" fill="none"/>
 </g>
 <g class="tom-mouth">
   <ellipse cx="189" cy="296" rx="26" ry="9" fill="#622f36"/>
   <path d="M167 292Q188 288 211 292L207 295H170Z" fill="#f3e1cf"/>
   <path d="M176 302Q189 295 201 302Q189 307 176 302" fill="#bf7c7d"/>
 </g>
 <g class="tom-arm" stroke="#433632" stroke-width="5">
   <path d="M38 514L54 477L111 371L162 402L93 532Z" fill="#544a47"/>
   <path d="M45 512L111 391" fill="none" stroke="#736764"/>
   <path d="M108 375L119 354L166 383L154 406Z" fill="#f1efea"/>
   <path d="M119 359L114 320L136 289Q146 279 164 287L170 300L161 314Q176 332 156 380Z" fill="#e7cebb" stroke="#94715e"/>
   <path d="M182 296L74 286" stroke-width="16"/><path d="M182 296L74 286" stroke="#fff9ee" stroke-width="11"/>
   <path d="M182 296L155 293" stroke="#c58855" stroke-width="11"/>
   <path d="M131 310L150 293Q165 287 165 305L142 332M118 318L143 331L135 346M120 335L136 346" stroke="#93715c" fill="#e7cebb"/>
   <circle cx="74" cy="286" r="7" stroke="none" fill="#e26338"/>
   <path class="tom-smoke" d="M73 277C32 229 102 230 58 181S67 119 35 92" fill="none" stroke="#fff" stroke-width="8"/>
 </g>
 </g>
 </svg>
 <div><strong>Томас Шелби</strong><span class="tu-quote">Ты думаешь, я шлюха? — Все мы шлюхи, Грейс</span><span role="status">Для свободной беседы нужна модель в браузере. Первая загрузка ≈ 1 ГБ. До запуска доступны подсказки и готовые вопросы.</span>
 <button class="tu-start">Включить ИИ</button></div></div>
 <div class="tu-feed" role="log" aria-label="Диалог"></div>
 <form><textarea rows="2" maxlength="500" aria-label="Сообщение" placeholder="Напишите по-английски…"></textarea>
 <button aria-label="Отправить" type="submit">↑</button></form>`;
 document.body.append(box);
 const $=s=>box.querySelector(s),feed=$('.tu-feed'),input=$('textarea'),level=$('select'),start=$('.tu-start'),status=$('[role=status]'),send=$('form button');
 let history=[],busy=false,scene='',returnTo=open;
 const voice=tutorEngine.onSite?tutorVoice(box,()=>busy):null;
 if(tutorEngine.onSite){
   status.textContent='';
   start.hidden=true;
 }
 // Mobile Safari pans the visual viewport without resizing the layout viewport.
 const mobile=matchMedia('(max-width: 760px), (max-height: 510px) and (pointer: coarse)');
 const viewport=window.visualViewport;
 let pageY=null,frame=0;
 function unlockPage(){
   if(pageY===null)return;
   document.documentElement.classList.remove('tu-full');
   document.body.style.removeProperty('--tu-page-top');
   window.scrollTo({top:pageY,behavior:'instant'});
   pageY=null;
   box.classList.remove('tu-tight');
   for(const name of ['top','height','width','left'])box.style.removeProperty('--tu-'+name);
 }
 function fit(){
   frame=0;
   if(box.hidden||!mobile.matches){unlockPage();return}
   const follow=feed.scrollHeight-feed.clientHeight-feed.scrollTop<45;
   if(pageY===null){
     pageY=window.scrollY;
     document.body.style.setProperty('--tu-page-top',-pageY+'px');
     document.documentElement.classList.add('tu-full');
   }
   const height=viewport?.height||innerHeight;
   const width=viewport?.width||innerWidth;
   box.style.setProperty('--tu-top',(viewport?.offsetTop||0)+'px');
   box.style.setProperty('--tu-left',(viewport?.offsetLeft||0)+'px');
   box.style.setProperty('--tu-height',height+'px');
   box.style.setProperty('--tu-width',width+'px');
   box.classList.toggle('tu-tight',height<580||innerHeight-height>120);
   if(follow)bottom();
 }
 function scheduleFit(){
   if(!box.hidden&&!frame)frame=requestAnimationFrame(fit);
 }
 viewport?.addEventListener('resize',scheduleFit);
 viewport?.addEventListener('scroll',scheduleFit);
 window.addEventListener('resize',scheduleFit);
 mobile.addEventListener('change',scheduleFit);
 function show(visible){
   if(visible)voice?.warm();else voice?.stop();
   if(!visible&&box.contains(document.activeElement))document.activeElement.blur();
   hideTranslation();box.hidden=!visible;
   open.setAttribute('aria-expanded',String(visible));
   cancelAnimationFrame(frame);frame=0;
   fit();
   if(visible){
     (mobile.matches?$('.tu-close'):input).focus({preventScroll:true});
     bottom();
   }else (returnTo.isConnected?returnTo:open).focus({preventScroll:true});
 }
 // A tap on Send should not dismiss and immediately reopen the keyboard.
 send.addEventListener('pointerdown',e=>{
   if(mobile.matches&&document.activeElement===input)e.preventDefault();
 });
 function bottom(){feed.scrollTop=feed.scrollHeight}
 function add(parent,tag,text,cls=''){
   const el=document.createElement(tag);
   el.className=cls;el.textContent=text;parent.append(el);return el;
 }
 const vocabulary=new Map((typeof slovoFrequency==='undefined'?[]:slovoFrequency).map(([en,ru])=>[en.toLowerCase(),ru]));
 for(const [en,ru] of Object.entries({
   "i'm":"я, я являюсь","you're":"ты / вы","he's":"он","she's":"она","it's":"это",
   "we're":"мы","they're":"они","what's":"что, что такое","don't":"не (do not)",
   "doesn't":"не (does not)","didn't":"не (did not)","can't":"не могу","i've":"я уже (I have)",
   "i'll":"я буду","i'd":"я бы","that's":"это","how's":"как","let's":"давай",
   thomas:'Томас',shelby:'Шелби',tell:'рассказывать, сказать',happened:'случилось, произошло',
   went:'пошёл, поехал',was:'был, была, было',were:'были',hello:'привет',hi:'привет'
 }))vocabulary.set(en,ru);
 const tooltip=add(box,'div','','tu-translation');
 tooltip.id='tutor-translation';tooltip.hidden=true;tooltip.setAttribute('role','tooltip');
 let target,lookupTimer;
 function hideTranslation(){
   clearTimeout(lookupTimer);
   target?.removeAttribute('aria-describedby');
   target=null;tooltip.hidden=true;
 }
 const contexts=new WeakMap(), pendingTranslations=new Map();
 function markWords(parent,text){
   contexts.set(parent,text);
   parent.replaceChildren();
   for(const part of text.split(/([a-z]+(?:['’][a-z]+)*)/gi)){
     if(!part)continue;
     if(!/^[a-z]/i.test(part)){parent.append(part);continue}
     const word=add(parent,'span',part,'tu-word');
     word.tabIndex=0;
     word.setAttribute('role','button');
     word.setAttribute('aria-haspopup','dialog');
     word.setAttribute('aria-label',part+' — добавить в словарь');
   }
 }
 function translateWord(word){
   if(target===word)return;
   hideTranslation();
   target=word;
   function display(translation){
     if(target!==word||!word.isConnected)return;
     tooltip.textContent=translation;
     tooltip.hidden=false;word.setAttribute('aria-describedby',tooltip.id);
     const anchor=word.getBoundingClientRect(), panel=box.getBoundingClientRect();
     const x=anchor.left-panel.left+(anchor.width-tooltip.offsetWidth)/2;
     tooltip.style.left=Math.max(6,Math.min(x,box.clientWidth-tooltip.offsetWidth-6))+'px';
     const y=anchor.top-panel.top-tooltip.offsetHeight-7;
     tooltip.style.top=(y<5?anchor.bottom-panel.top+6:y)+'px';
   }
   const {key,known}=translationInfo(word);
   if(known)return display(known);
   display('Перевожу…');
   lookupTimer=setTimeout(async()=>{
     try{display(await lookup(key)||'Нет в словаре')}
     catch{display('Перевод недоступен')}
   },320);
 }
 function translationInfo(word){
   const key=word.textContent.toLowerCase().replace(/’/g,"'");
   const context=contexts.get(word.parentNode);
   const matches=words.filter(w=>w.word.toLowerCase().replace(/’/g,"'")===key);
   const existing=matches.find(w=>w.context===context);
   const contextual=key==='most'&&/the most /i.test(context)?'самый, наиболее':'';
   const known=existing?.translation||contextual||matches[0]?.translation||vocabulary.get(key);
   return {key,context,known,existing};
 }
 function lookup(key){
   if(!tutorEngine.onSite)return '';
   if(!pendingTranslations.has(key)){
     const request=tutorEngine.macChat(key,[],'A2','translate').then(({translation})=>{
       if(translation)vocabulary.set(key,translation);
       return translation;
     }).finally(()=>pendingTranslations.delete(key));
     pendingTranslations.set(key,request);
   }
   return pendingTranslations.get(key);
 }
 function saveChatWord(e){
   const word=e.target.closest('.tu-word');
   if(!word||e.type==='keydown'&& !['Enter',' '].includes(e.key))return;
   e.preventDefault();
   hideTranslation();
   const {key,context,known,existing}=translationInfo(word);
   openWord(word.textContent,context,null,known||(()=>lookup(key)));
   if(existing)document.querySelector('#word-folder').value=existing.folder||'';
 }
 feed.addEventListener('click',saveChatWord);
 feed.addEventListener('keydown',saveChatWord);
 for(const event of ['pointerover','focusin']){
   feed.addEventListener(event,e=>{
     const word=e.target.closest('.tu-word');
     if(word)translateWord(word);else hideTranslation();
   });
 }
 feed.addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&e.target===target)hideTranslation()});
 feed.addEventListener('focusout',e=>{if(e.target===target)hideTranslation()});
 feed.addEventListener('scroll',hideTranslation);
 box.addEventListener('pointerdown',e=>{if(!e.target.closest('.tu-word'))hideTranslation()});
 window.addEventListener('resize',hideTranslation);
 function assistant(text,bubble=add(feed,'div','','tu-answer')){
   history.push({role:'assistant',content:text});
   markWords(bubble,text);
   const listen=add(bubble,'button','▷ Слушать');
   listen.onclick=()=>voice?voice.read(text,true):study.speak({word:text});
   bottom();
 }
 function reset(id=''){
   if(voice?.active||busy || ((history.length>1||input.value.trim())&&!confirm('Удалить текущую переписку и начать новый разговор?')))return false;
   hideTranslation();voice?.clear();history=[];input.value='';feed.replaceChildren();scene=id;
   const topic=speakingScenes[id];
   if(topic)add(feed,'small',topic[1]+' · '+topic[3]);
   assistant(topic?.[2]||"I’m Thomas. Tell me, what’s the most interesting thing that happened to you today?");
   if(!topic){
     const chips=add(feed,'div','','tu-chips');
     for(const [name,q] of [['Кино','What was the last movie you watched?'],['Поездки','Where would you love to travel and why?'],['Работа','What do you do for work?']]){
       add(chips,'button',name).onclick=()=>{chips.remove();history=[];feed.replaceChildren();assistant(q);input.focus({preventScroll:true})};
     }
   }
   return true;
 }
 reset();
 open.onclick=()=>{returnTo=open;show(box.hidden)};
 $('.tu-close').onclick=()=>show(false);
 $('.tu-new').onclick=()=>{if(reset())input.focus({preventScroll:true})};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden&&!document.querySelector('dialog[open]'))show(false)});
 document.addEventListener('click',e=>{
   const trigger=e.target.closest('[data-tutor]');
   if(!trigger)return;
   returnTo=trigger;
   const {tutor,scene:id}=trigger.dataset;
   if(id&&scene!==id&&!reset(id)){show(true);return}
   if(tutor)level.value=tutor;
   show(true);
 });
 start.onclick=async()=>{
   start.disabled=true;
   status.textContent='Подготовка модели…';
   try{
     await tutorEngine.load(n=>status.textContent='Загрузка ИИ · '+n+' %');
     start.hidden=true;status.textContent='ИИ готов · Переписка остаётся в этой вкладке';
   }catch(error){
     status.textContent=error.message==='gpu'?'Нужен браузер с WebGPU. Попробуйте Chrome с аппаратным ускорением. Пока доступны готовые вопросы.':'ИИ не загрузился. Проверьте сеть и свободное место. Пока доступны готовые вопросы.';
     start.disabled=false;start.textContent='Повторить';
   }
 };
 const past={go:'went',see:'saw',buy:'bought',eat:'ate',meet:'met',watch:'watched',play:'played',visit:'visited',work:'worked',do:'did',come:'came',take:'took',write:'wrote',make:'made',get:'got',drink:'drank',have:'had'};
 function check(text){
   let corrected=text;
   function rule(pattern,replacement){
     corrected=corrected.replace(pattern,replacement);
   }
   rule(/^he+l+o+[!,. ]+how (?:are )?you[?!. ]*$/i,'Hello! How are you?');
   rule(/^how you[?!. ]*$/i,'How are you?');
   rule(/\b(I|we|you|they) (?:am|are) agree\b/gi,'$1 agree');
   rule(/\bI have (\d{1,3}) years old\b/gi,'I am $1 years old');
   rule(/\b(he|she|it) don['’]t\b/gi,"$1 doesn't");
   rule(/\b(he|she|it) (?:are|am)\b/gi,'$1 is');
   rule(/\b(we|you|they) is\b/gi,'$1 are');
   rule(/\bI (?:is|are)\b/gi,'I am');
   rule(/\b(did(?:n['’]t| not)?|does(?:n['’]t| not)?) (went|saw|bought|ate|met|watched|played|came|took|wrote|made|got|drank|had|goes|likes|works|plays)\b/gi,(_,aux,v)=>aux+' '+(Object.keys(past).find(k=>past[k]===v.toLowerCase())||v.replace(/es$|s$/,'').replace(/^lik$/,'like')));
   rule(/\b(I|we|you|they) was\b/gi,(all,p)=>p.toLowerCase()==='i'?all:p+' were');
   rule(/\b(I|we|you|they) (has|likes|goes|wants|plays)\b/gi,(_,p,v)=>p+' '+({has:'have',goes:'go'}[v.toLowerCase()]||v.slice(0,-1)));
   rule(/\bI (?:am|was) (\w+ing) to home\b/gi,all=>all.replace(/to home/i,'home'));
   rule(/\b(go|buy|eat|see)ed\b/gi,(_,v)=>past[v.toLowerCase()]);
   rule(/(?<![a-z] )\b(yesterday,? |last (?:night|week|month|year),? )?(I|we|you|they|he|she|it) (go|see|buy|eat|meet|watch|play|visit|work|come|take|write|make|drink)\b([^.!?\n]*)/gi,
     (all,when,p,v,end)=>when||/\b(yesterday|last (night|week|year|month))\s*$/i.test(end)?(when||'')+p+' '+past[v.toLowerCase()]+end:all);
   rule(/(?<![a-z] )\b(he|she|it) (go|do|work|like|want|love|play|study|watch|live|have)\b/gi,(_,p,v)=>p+' '+({go:'goes',do:'does',study:'studies',watch:'watches',have:'has'}[v.toLowerCase()]||v+'s'));
   return {corrected,changed:text!==corrected};
 }
 function explain(node,text,{corrected,changed}){
   if(typeof corrected!=='string')return;
   const words=s=>s.toLowerCase().replace(/’/g,"'").match(/[a-zа-яё0-9']+/gi)||[];
   if(!corrected||!/[a-z]/i.test(text))return;
   const a=words(text),b=words(corrected);
   let i=0,j=0;
   while(i<a.length&&a[i]===b[i])i++;
   if(i===a.length&&i===b.length)return;
   while(j<Math.min(a.length,b.length)-i&&a[a.length-1-j]===b[b.length-1-j])j++;
   if(!changed&&(text.includes("?")&&/^(does|did|can|will) /i.test(text)||i+j<Math.min(a.length,b.length)/2||Math.abs(a.length-b.length)>4))return;
   add(node,'b','Я бы ответил так');
   markWords(add(node,'strong',''),corrected.trim());
 }
 function guided(text){
   const topics=[
    [/movie|film|series|watch/i,'Which character did you like most, and why?'],
    [/coffee|tea|eat|ate|food|dinner/i,'What would you order at your favorite café?'],
    [/school|stud(y|ied)|learn/i,'What was the most interesting thing you learned?'],
    [/travel|trip|city|visit/i,'What would you like to see there?'],
    [/work|job/i,'What do you enjoy most about your work?']
   ];
   return [...topics.filter(([re])=>re.test(text)).map(x=>x[1]),'How did you feel about it?','Could you tell me a little more?','What are your plans for tomorrow?'].find(q=>!history.some(m=>m.content===q))||'What else would you like to talk about?';
 }
 input.onkeydown=e=>{
   if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('form').requestSubmit()}
 };
 $('form').onsubmit=async e=>{
   e.preventDefault();
   const text=input.value.trim();
   if(!text||busy||voice?.active||text.length>input.maxLength)return;
   voice?.clear();
   busy=send.disabled=$('.tu-new').disabled=true;voice?.sync();
   try{
   $('.tu-chips')?.remove();
   input.value='';if(!mobile.matches||document.activeElement===input)input.focus({preventScroll:true});
   const userBubble=add(feed,'div','','tu-user');
   markWords(userBubble,text);
   const feedback=add(feed,'div','','tu-tip');
   const quick=check(text);
   explain(feedback,text,quick);
   const bubble=add(feed,'div','Печатает…','tu-answer');
   bottom();
   let answer,spoken=0;
   if(tutorEngine.onSite&&!tutorEngine.ready){
     const pending=setTimeout(()=>{bubble.textContent='Жду ответа от Mac… Первый ответ может занять до минуты.'},3000);
     try{
       answer=await tutorEngine.macChat(quick.corrected,history,level.value,'reply',partial=>{
         clearTimeout(pending);
         bubble.textContent=partial;bottom();
         const first=partial.trim().match(/^.{5,}?[.!?](?=\s)/);
         if(!spoken&&first&&voice.read(first[0]))spoken=first[0].length;
       });
       status.textContent='';
       start.hidden=true;
       if(!quick.changed){
         tutorEngine.macChat(text,[],level.value,'review').then(result=>{
           if(!feedback.isConnected)return;
           const follow=feed.scrollHeight-feed.scrollTop-feed.clientHeight<45;
           feedback.replaceChildren();
           explain(feedback,text,result);
           if(follow)bottom();
         }).catch(()=>{feedback.textContent='Проверка грамматики недоступна.'});
       }
     }catch{
       status.textContent='Нет связи с Mac. Проверьте доступ к локальной сети и запустите на Mac приложение Slovo AI. Можно также загрузить модель в браузер.';
       start.hidden=false;
       start.textContent='Загрузить ≈ 1 ГБ';
       bubble.textContent='Сообщение не доставлено.';
       const retry=add(bubble,'button','Повторить');
       retry.onclick=()=>{
         if(busy||input.value.trim())return;
         userBubble.remove();
         feedback.remove();bubble.remove();
         input.value=text;$('form').requestSubmit();
       };
       bottom();return;
     }finally{clearTimeout(pending)}
   }else if(tutorEngine.ready){
     try{
       answer=await tutorEngine.respond(quick.corrected,history,level.value,prefix=>{bubble.textContent=prefix;bottom()});
       if(!quick.changed)explain(feedback,text,answer);
     }catch{bubble.before(Object.assign(document.createElement('small'),{textContent:'ИИ не ответил. Продолжим с готовым вопросом.'}))}
   }
   history.push({role:'user',content:quick.corrected});
   assistant(answer?.reply||guided(text),bubble);
   if(answer?.reply)voice?.read(answer.reply.slice(spoken).trim(),false,spoken>0);
   }finally{busy=send.disabled=$('.tu-new').disabled=false;voice?.sync()}
 };
})();
