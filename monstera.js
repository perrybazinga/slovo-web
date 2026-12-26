const monstera=(()=>{
 const key='slovo.monstera.v1',day=86400000;
 let state;
 function visit(){
   const now=Date.now();
   try{state=JSON.parse(learnerStore.getItem(key))||state}catch{}
   if(!state||!Number.isFinite(state.last))state={last:now,water:now,growth:0,dry:0};
   state.dry=Math.max(state.dry||0,Math.min(3,Math.floor((now-state.last)/day)),Math.min(3,Math.floor((now-state.water)/(2*day))));
   state.last=now;save();
 }
 function save(){try{learnerStore.setItem(key,JSON.stringify(state))}catch{}}
 function label(){
   return ['Полить','Хочу пить','Вяну…','Спаси меня'][state.dry];
 }
 function render(){
   visit();
   return `<button class="sprout" type="button" aria-label="Полить монстеру" data-dry="${state.dry}" style="--size:${.75+.05*state.growth}">
   <svg viewBox="0 0 170 178" aria-hidden="true">
   <defs>
   <linearGradient id="sp-clay"><stop stop-color="#883b31"/><stop offset=".38" stop-color="#e09764"/><stop offset="1" stop-color="#a44b32"/></linearGradient>
   <linearGradient id="sp-leaf" x2="0.8" y2="1"><stop stop-color="#c1d343"/><stop offset=".55" stop-color="#72953b"/><stop offset="1" stop-color="#245640"/></linearGradient>
   <linearGradient id="sp-petal" x2="0" y2="1"><stop stop-color="#99c744"/><stop offset=".5" stop-color="#41944c"/><stop offset="1" stop-color="#114f37"/></linearGradient>
   <g id="sp-lobe" stroke="#264736" stroke-width="1.7" fill="url(#sp-leaf)">
   <path fill-rule="evenodd" d="M0 0Q-25 16 -29 -9L-10 -16L-30 -14Q-31 -26 -24 -34L-8 -28L-22 -39Q-18 -48 1 -62Q18 -55 23 -43L9 -32L26 -38Q32 -26 30 -21L11 -19L29 -16Q32 9 10 5Q4 4 0 0M-8 -39q-7 -7 -3 -7t3 7M10 -12q8 -3 7 0t-7 0"/>
   <path fill="none" d="M0 0L1 -56M0 -34l8 -10M0 -9l-8 -2" stroke="#d3d87a"/></g>
   <path id="sp-tip" d="M0 0Q-18 -21 0 -43Q19 -18 0 0" fill="url(#sp-petal)" stroke="#183f33" stroke-width="2"/>
   <path id="sp-stripe" d="M0 -23Q-5 -30 0 -41L2 -33L1 -29L3 -24Z" fill="#204b36"/>
   </defs>
   <ellipse cx="85" cy="164" rx="45" ry="7" fill="#61341e" opacity=".17"/>
   <ellipse cx="85" cy="124" rx="37" ry="9" fill="#482c2a" stroke="#b65c39" stroke-width="4"/>
   <g class="sp-grow"><g class="sp-sway">
   <path d="M86 128C59 85 143 84 96 48" stroke="#302544" stroke-width="14" fill="none"/>
   <path d="M86 128C59 85 143 84 96 48" stroke="#9cbd42" stroke-width="9" fill="none"/>
   <path d="M89 127Q70 110 91 103T108 83T115 63T96 48" stroke="#22533a" stroke-width="5" fill="none"/>
   <path d="M84 120Q67 70 46 90T51 103Q59 99 53 94M94 110Q157 112 146 86Q141 76 136 89" stroke="#638436" fill="none" stroke-width="4" stroke-linecap="round"/>
   <use href="#sp-lobe" transform="translate(89 105) rotate(59) scale(.93)"/>
   <use href="#sp-lobe" transform="translate(83 113) rotate(-63) scale(.88)"/>
   <use href="#sp-lobe" transform="translate(113 75) rotate(32) scale(.73)"/>
   <use href="#sp-lobe" transform="translate(85 123) rotate(85) scale(.6)"/>
   <g transform="translate(79 49)"><g class="sp-bloom">
   ${Array.from({length:9},(_,i)=>`<g transform="rotate(${i*40})"><use href="#sp-tip"/><use href="#sp-stripe"/></g>`).join('')}
   <circle r="28" fill="#edffb7" stroke="#265636" stroke-width="2"/>
   <circle r="24.8" fill="#f35160"/>
   <path d="M-14 -14l4 -6q3 8 -4 6M-5 -16l3 -7q5 8 -3 7M6 -15l4 -6q3 8 -4 6M14 -12l5 -3q1 7 -5 3M-5 18l3 5q-7 -1 -3 -5M5 18l3 4q-7 1 -3 -4" fill="#44182b"/>
   <path d="M-23 -1Q-9 -18 7 -10T23 7Q5 26 -20 12Z" stroke="#ae3c62" stroke-width="5" fill="#34152a"/>
   <path d="M-19 -3l7 7 -1 -11M-6 -10l6 8 1 -8M11 -7l1 9 5 -5M-16 13l4 -6 1 7M9 14l4 -7 2 4" fill="#fff3cd"/>
   <path d="M6 12Q-2 2 -9 11T-26 8" stroke="#da6280" stroke-linecap="round" fill="none" stroke-width="5"/>
   </g></g></g></g>
   <path d="M51 127L59 158Q85 170 111 158L119 127Z" fill="url(#sp-clay)" stroke="#823d30" stroke-width="2"/>
   <path d="M47 122Q85 134 123 122L122 134Q85 145 48 134Z" fill="#d78553" stroke="#873f30" stroke-width="2"/>
   <path d="M78 148q3 6 6 0m7 0q3 6 6 0" stroke="#572d28" fill="none" stroke-width="2" stroke-linecap="round"/>
   <g class="sp-can" stroke="#315572" stroke-width="2" fill="#9cd1df">
   <path d="M144 26q23 -10 19 8t-18 1" fill="none" stroke-width="5"/>
   <path d="M124 19h27v24h-27l-17 -20 4 -3 13 10Z"/>
   <path d="M107 17l-5 9 9 1 2 -7Z"/>
   </g>
   ${[0,1,2,3,4].map(i=>`<ellipse class="sp-drop" style="--delay:${i*.16}s" cx="${99-i*4}" cy="32" rx="2.6" ry="4.3" fill="#58a3d8"/>`).join('')}
   </svg><span aria-live="polite">${label()}</span></button>`;
 }
 function refresh(){
   const el=document.querySelector('.sprout');
   if(!el)return;
   el.dataset.dry=state.dry;
   el.style.setProperty('--size',.75+.05*state.growth);
   el.querySelector('span').textContent=label();
 }
 document.addEventListener('click',e=>{
   const el=e.target.closest('.sprout');
   if(!el||el.classList.contains('watering'))return;
   visit();
   const grew=state.growth<6&&(!state.growth||Date.now()-state.water>=60000);
   if(grew)state.growth++;
   state.dry=0;state.water=Date.now();save();
   el.classList.add('watering');
   el.querySelector('span').textContent='Кап-кап…';
   setTimeout(()=>{refresh();el.querySelector('span').textContent=grew?'Я расту!':'Спасибо!'},950);
   setTimeout(()=>{el.classList.remove('watering');refresh()},2700);
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){visit();refresh()}});
 window.addEventListener('storage',e=>{if(e.key===learnerStore.key(key)&&e.newValue){state=JSON.parse(e.newValue);refresh()}});
 setInterval(()=>{if(!document.hidden){visit();refresh()}},60000);
 visit();
 return {render};
})();
