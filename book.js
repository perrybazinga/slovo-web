const workbook=(()=>{
 const key='slovo.workbook.v1',esc=x=>escapeHTML(x),say=(x,slow=false)=>studio.sound(x,slow);
 const plain=x=>x.replace(/[\[\]]/g,''),focus=x=>x.match(/\[(.+?)\]/)[1];
 const norm=s=>s.toLowerCase().replace(/’/g,"'").replace(/[.!?,:]/g,'').trim().replace(/\s+/g,' ');
 const parts=['Первые фразы','Время и события','Оттенки смысла'];
 const part=n=>n<=13?0:n<=30?1:2;
 const resources=['Глаголы','Диалог 1','Времена глагола','Аудио','Грамматика','Фонетика'];
 let db={};
 try{db=JSON.parse(learnerStore.getItem(key))||{}}catch{}
 let current=0,section=part(db.last||1),filter='',unfinished=false;
 const state=n=>db[n]??={passed:[],note:''};
 const total=n=>n===52?12:6;
 const done=n=>state(n).passed.length===total(n);
 function save(){
   try{learnerStore.setItem(key,JSON.stringify(db))}catch{flash('Не удалось сохранить результат в браузере')}
 }
 function open(n){
   current=n;
   if(n>0){db.last=n;section=part(n);save()}
   thematicLessonId=null;
   go('lessons',true);
 }
 const button=(n,label,cls='')=>`<button class="${cls}" data-book="${n}">${label}</button>`;
 const link=n=>button(n,`${n}. ${bookLessons[n-1].title}`);
 function row(l){
   const {n,level,title}=l,k=state(n).passed.length;
   return button(n,`<b>${String(n).padStart(2,'0')}</b><span>${title}<small>${level} · ${done(n)?'Пройдено':k?k+' из '+total(n):'Начать'}</small></span><i>${done(n)?'✓':'›'}</i>`,'bk-row');
 }
 function rows(){
   const q=norm(filter);
   return bookLessons.filter(l=>(!unfinished||!done(l.n))&&(q?norm(Object.values(l).join(' ')).includes(q):part(l.n)===section)).map(row).join('')||'<p>Ничего не найдено. Измените запрос или выберите другую часть.</p>';
 }
 function home(){
   const completed=bookLessons.filter(l=>done(l.n)).length;
   const next=db.last&&!done(db.last)?db.last:bookLessons.find(l=>!done(l.n))?.n||1;
   return `<section class="bk"><div class="bk-cover"><small>КУРС YAPSLAY &nbsp; / &nbsp; A1 — B1+</small><h1>Английский<br><em>с самого начала</em></h1>
   <p>52 урока от первых звуков до разговора без перевода</p>
   <progress max="52" value="${completed}"></progress><p>Пройдено ${completed} из 52 · ${Math.round(completed*100/52)}%</p>
   <div class="bk-tools">${button(next,(completed===52?'Повторить':db.last?'Продолжить':'Начать')+' · Урок '+next,'bk-main')}<button data-bk-topics>Тематические уроки</button></div></div>
   <div role="navigation" class="bk-tools bk-res" aria-label="Материалы курса">${resources.map((x,i)=>button(-i-1,x)).join('')}</div>
   <div class="bk-tools bk-search"><h2>Оглавление</h2><input type="search" aria-label="Поиск по 52 урокам" value="${esc(filter)}" placeholder="Поиск по 52 урокам"><label><input type="checkbox" ${unfinished?'checked':''}> Ещё не пройдены</label></div>
   <div class="bk-parts">${parts.map((p,i)=>`<button data-part="${i}" aria-pressed="${!filter&&section===i}"><small>УРОКИ ${['1–13','14–30','31–52'][i]}</small>${p}</button>`).join('')}</div>
   <div class="bk-rows">${rows()}</div><p class="bk-credit">Последовательность тем по программе Lingust. Примеры, диалоги и практика разработаны для YapSlay. Прогресс хранится в этом браузере.</p></section>`;
 }
 function sounds(){
   return '<h3>Алфавит</h3><div class="bk-chips">'+[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((x,i)=>`<span>${x} · ${'eɪ biː siː diː iː ef dʒiː eɪtʃ aɪ dʒeɪ keɪ el em en əʊ piː kjuː ɑː es tiː juː viː dʌbəljuː eks waɪ zed'.split(' ')[i]}${say(x==='Z'?'zed':x)}</span>`).join('')+'</div><p>Британский вариант. В США Z называют zee. Произношение зависит от выбранного голоса.</p>';
 }
 function phonetics(){
   return bookSounds.map(([name,data])=>`<h3>${name}</h3><div class="bk-chips">${data.split(' ').map(item=>{
     const [ipa,word]=item.split(':');return `<span>/${ipa}/ · ${word} ${say(word)}</span>`;
   }).join('')}</div>`).join('')+'<p>44 звука в традиционной британской схеме. Кнопки воспроизводят целые слова. В разных акцентах звучание может отличаться.</p>';
 }
 function listen(i){
   const scene=bookScenes[i],text=scene.map(r=>r[0]).join(' ');
   return `<h3>${i?'Последний поезд':'Спасти кинотеатр'}</h3><p>Прослушайте разговор целиком ${say(text)} ${say(text,true)}</p><details><summary>Открыть текст и перевод</summary>${scene.map(([a,b])=>line(a,b)).join('')}</details>`;
 }
 function line(a,b){return `<div class="bk-line"><strong lang="en">${plain(a)}</strong> ${say(plain(a))}<small>${b}</small></div>`}
 function shuffle(a){
   const b=[...a];for(let j=b.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[b[j],b[k]]=[b[k],b[j]]}return b;
 }
 function choice(prompt,answers,why){
   return `<div class="bk-task" data-answer="${esc(answers[0])}" data-why="${esc(why)}"><h3>${prompt}</h3><div class="bk-tools">${shuffle(answers).map(a=>`<button data-pick>${esc(a)}</button>`).join('')}</div><p role="status"></p></div>`;
 }
 function checks(i){
   const evidence=i?[1,1,3,6,6,7]:[0,3,2];
   return bookChecks[i].map(([q,...opts],j)=>choice(q,opts,bookScenes[i][evidence[j]].join(' — '))).join('');
 }
 function resource(i){
   const time=['I work','I am working','I have worked','I have been working','I worked','I was working','I had worked','I had been working','I will work','I will be working','I will have worked','I will have been working'];
   const ids=['present-simple','present-continuous','present-perfect','perfect-continuous','past-simple','past-continuous','past-perfect','past-perfect-continuous','future','future-perfect','future-perfect','future-perfect-continuous'];
   const content=[
    ()=>`<p>Слева направо — начальная форма, Past Simple и причастие для Perfect или пассива. У read формы пишутся одинаково, но звучат /riːd/, /red/, /red/.</p><input type="search" class="bk-verb" placeholder="Искать по форме или переводу" aria-label="Поиск глагола">${bookVerbs.map(([a,b,c,d])=>`<div class="bk-line"><strong>${a} · ${b} · ${c}</strong> ${say(a==='read'?'I read every day. Yesterday I read. I have read.':[a,b,c].join('. ').replaceAll(' / ',', '))}<button data-sheet-word="${a}" data-sheet-translation="${d}" data-sheet-context="${a} — ${b} — ${c}">+ ${d}</button></div>`).join('')}`,
    ()=>listen(0)+checks(0),
    ()=>'<p>Simple называет факт, Continuous показывает процесс, Perfect связывает событие с точкой отсчёта, а Perfect Continuous подчёркивает длительность до неё.</p>'+time.map((s,j)=>`<div class="bk-line"><small>${['Present','Past','Future'][Math.floor(j/4)]} ${['Simple','Continuous','Perfect','Perfect Continuous'][j%4]}</small><b>${s}</b> ${say(s)} <button data-grammar-open="${ids[j]}">Разобрать</button></div>`).join(''),
    ()=>bookLessons.map(l=>`<div class="bk-line">${link(l.n)} ${say(l.q+' '+plain(l.reply))} ${say(l.q+' '+plain(l.reply),true)}<details><summary>Текст</summary>${line(l.q,l.qr)}${line(l.reply,l.ar)}</details></div>`).join(''),
    ()=>grammarLevels.map(g=>`<h3>${g.id} · ${charms.relics[g.id].name} · ${g.name}</h3><div class="bk-tools">${grammarLessons.filter(l=>l.level===g.id).map(l=>`<button data-grammar-open="${l.id}">${l.title}</button>`).join('')}</div>`).join(''),
    ()=>sounds()+phonetics()+[2,3,5,7,51].map(link).join('')];
   return `<section class="bk bk-paper">${button(0,'Все 52 урока')}<h1>${resources[i]}</h1>${content[i]()}</section>`;
 }

 function drill(l){
   const {example,wrong,ru,q,reply,ar,meaning,n}=l;
   const tokens=plain(example).split(' ');
   const alternatives=[1,4].map(i=>bookLessons[(n+i)%52].ar);
   const [situation,ok,bad,explanation]=bookCases[n-1];
   return choice('Выберите вариант · '+example.replace(/\[.+?\]/,'___')+' · '+ru,[focus(example),wrong],l.rule)+
    choice(situation,[ok,bad],explanation)+
    `<div class="bk-task" data-answer="${esc(plain(example))}" data-why="${esc(ru)}"><h3>Соберите фразу · ${ru}</h3><div class="bk-order" aria-live="polite"></div><div class="bk-tools">${shuffle(tokens).map(t=>`<button data-token>${esc(t)}</button>`).join('')}<button data-undo>Отменить слово</button></div><p role="status"></p></div>`+
    choice('Что вы услышали? '+say(plain(reply))+' '+say(plain(reply),true),[ar,...alternatives],plain(reply))+
    `<div class="bk-task" data-answer="${esc(focus(reply))}" data-why="${esc(ar)}"><h3>Восстановите ответ · ${meaning}</h3><p>${q}<br>${reply.replace(/\[.+?\]/,'___')}</p><form class="bk-tools"><input aria-label="Пропуск" autocomplete="off" placeholder="Слово или фраза"><button>Проверить</button></form><p role="status"></p></div>
    <div class="bk-task" data-answer="${esc(q)}" data-why="${esc(l.qr)}"><h3>Запишите вопрос на слух ${say(q)} ${say(q,true)}</h3><form class="bk-tools"><input aria-label="Диктант" placeholder="Если нет звука, переведите подсказку" autocomplete="off"><button>Проверить</button></form><details><summary>Подсказка</summary>${l.qr}</details><p role="status"></p></div>`;
 }
 function supplement(n){
   const extra={
    1:sounds,2:phonetics,3:()=>phonetics(),
    18:()=> 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ').map((s,i)=>`<span>${i+1} · ${s} ${say(s)}</span>`).join(''),
    32:()=> 'January February March April May June July August September October November December'.split(' ').map((s,i)=>`<span>${i+1} · ${s} ${say(s)}</span>`).join(''),
    49:()=> 'Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ').map((s,i)=>`<span>${s} · ${'Овен Телец Близнецы Рак Лев Дева Весы Скорпион Стрелец Козерог Водолей Рыбы'.split(' ')[i]} ${say(s)}</span>`).join('')
   };
   return extra[n]?`<details><summary>${({1:'Все 26 букв',2:'44 звука',3:'Таблица звуков',18:'Числа до двадцати',32:'Месяцы',49:'Знаки зодиака'})[n]}</summary><div class="bk-chips">${extra[n]()}</div></details>`:'';
 }
 function lesson(l){
   const {n,level,title,rule,tip,example,ru,q,qr,reply,ar,meaning,mission}=l;
   return `<section class="bk bk-paper"><div class="bk-tools">${button(0,'Оглавление')}<small>УРОК ${n} / 52 · ${level}</small><b class="bk-score" aria-live="polite"></b></div>
   <h1>${title}</h1><p class="bk-goal">${mission}</p>
   ${n===52?listen(1)+checks(1):''}
   <div class="bk-spread"><article><small>КАК ЭТО РАБОТАЕТ</small><p>${rule}</p>${line(example,ru)}<p>${tip}</p>${supplement(n)}</article>
   <article><small>РАЗГОВОР</small>${line(q,qr)}${line(reply,ar)}
   <button data-sheet-word="${esc(focus(reply))}" data-sheet-translation="${esc(meaning)}" data-sheet-context="${esc(plain(reply))}">+ В словарь · ${focus(reply)}</button></article></div>
   <h2>Проверим на практике</h2>${drill(l)}
   <h2>Теперь ваша очередь</h2><p>${mission}</p><textarea maxlength="1500" aria-label="Личная заметка" placeholder="Запишите ответ здесь. Черновик сохранится в браузере.">${esc(state(n).note)}</textarea>
   <div class="bk-tools">${n>1?button(n-1,'Предыдущий урок'):''}<button data-restart>Повторить задания</button>${button(n===52?0:n+1,n===52?'К оглавлению':'Следующий урок','bk-main')}</div></section>`;
 }
 function progress(){
   if(current<=0)return;
   const node=document.querySelector('.bk-score');
   if(!node)return;
   node.textContent=done(current)?'✓ Урок пройден':state(current).passed.length+' из '+total(current)+' заданий';
 }
 function verify(task,value){
   const correct=norm(value)===norm(task.dataset.answer);
   const p=task.querySelector('[role=status]');
   p.textContent=correct?'Верно! '+task.dataset.why:'Попробуйте ещё раз. '+task.dataset.why;
   if(!correct){
     const details=document.createElement('details');
     details.innerHTML='<summary>Показать ответ</summary>'+esc(task.dataset.answer);
     p.append(details);
   }
   task.classList.toggle('bk-ok',correct);
   if(correct){
     task.querySelectorAll('input,button:not([data-voice])').forEach(x=>x.disabled=true);
     if(current>0){
       const lesson=state(current),passed=lesson.passed;
       const i=[...document.querySelectorAll('.bk-task')].indexOf(task);
       (lesson.answers??={})[i]=value.trim();
       if(!passed.includes(i))passed.push(i);
       save();progress();
     }
   }
 }
 function update(){
   document.querySelectorAll('[data-part]').forEach(x=>x.setAttribute('aria-pressed',String(!filter&&Number(x.dataset.part)===section)));
   document.querySelector('.bk-rows').innerHTML=rows();
 }
 function sync(){
   const root=document.querySelector('.bk');
   if(!root)return;
   if(current>0){
     progress();
     root.querySelectorAll('.bk-task').forEach((el,i)=>{
       if(state(current).passed.includes(i)){
         el.classList.add('bk-ok');
         el.querySelector('[role=status]').textContent='✓ '+(state(current).answers?.[i]||el.dataset.answer)+' · Можно ответить ещё раз.';
       }
     });
   }
   root.oninput=e=>{
     const x=e.target;
     if(x.matches('textarea')){state(current).note=x.value;save()}
     if(x.matches('.bk-verb'))root.querySelectorAll('.bk-line').forEach(a=>a.hidden=!norm(a.textContent).includes(norm(x.value)));
     if(x.matches('.bk-search input')){
       if(x.type==='checkbox')unfinished=x.checked;else filter=x.value;
       update();
     }
   };
   root.onsubmit=e=>{e.preventDefault();verify(e.target.closest('.bk-task'),e.target.querySelector('input').value)};
   root.onclick=e=>{
     const b=e.target.closest('button');
     if(!b)return;
     const task=b.closest('.bk-task');
     if(b.hasAttribute('data-bk-topics'))document.querySelector('.sl-filter')?.scrollIntoView({block:'center'});
     if(b.dataset.part!==undefined){
       section=+b.dataset.part;filter='';root.querySelector('input[type=search]').value='';update();
     }
     if(b.hasAttribute('data-restart')){

       root.querySelectorAll('.bk-task').forEach(t=>{t.querySelectorAll('button,input').forEach(x=>{x.disabled=false;x.hidden=false;if(x.tagName==='INPUT')x.value=''});t.classList.remove('bk-ok');t.querySelector('[role=status]').replaceChildren()});
       root.querySelector('.bk-order').replaceChildren();
       root.querySelector('.bk-task').scrollIntoView({block:'center'});
     }
     if(b.dataset.pick!==undefined)verify(task,b.textContent);
     if(b.dataset.token!==undefined){
       const out=task.querySelector('.bk-order');
       const span=document.createElement('span');
       span.textContent=b.textContent+' ';span.source=b;out.append(span);b.disabled=true;
       if(!task.querySelector('[data-token]:enabled'))verify(task,out.textContent);
     }
     if(b.hasAttribute('data-undo')){
       const last=task.querySelector('.bk-order').lastElementChild;
       if(last){last.source.disabled=false;last.remove();task.querySelector('[role=status]').replaceChildren()}
     }
   };
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-book]');
   if(b)open(+b.dataset.book);
 });
 return {home,open,sync,reset(){current=0},get current(){return current},view(){return current<0?resource(-current-1):lesson(bookLessons[current-1])}};
})();
