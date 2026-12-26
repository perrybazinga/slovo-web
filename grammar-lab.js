const grammarLab = (() => {
  const esc = value => escapeHTML(String(value));
  const names = ['Выберите ответ', 'По смыслу', 'Кинопроба', 'Соберите реплику', 'Редактор',
    'На слух', 'Найдите пары', 'Подсветите конструкцию', 'Измените фразу', 'Диктант'];
  const norm = s => s.toLowerCase().replace(/’/g,"'").replace(/[.,!?;:“”"]/g,'')
    .replace(/\s+/g,' ').trim();
  const equivalent = (input,target) => {
    const expand = text => norm(text)
      .replace(/\bwon't\b/g,'will not').replace(/\bcan't\b/g,'cannot')
      .replace(/n\x27t\b/g,' not').replace(/\x27ll\b/g,' will')
      .replace(/\x27re\b/g,' are').replace(/\x27ve\b/g,' have')
      .replace(/\bi'm\b/g,'i am').replace(/\btravelling\b/g,'traveling');
    return expand(input) === expand(target);
  };
  const key = 'slovo-grammar-lab-1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  function shuffle(arr) {
    const out = arr.slice();
    for (let i=out.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [out[i],out[j]] = [out[j],out[i]];
    }
    if (out.length > 1 && out.every((v,i)=>v===arr[i])) out.push(out.shift());
    return out;
  }
  function parseLine(text) {
    const [left,target,right] = text.split(/\[([^\]]+)\]/);
    const [answer,foil] = target.split('/');
    return {answer,foil, en:left+answer+right, prompt:left+'___'+right};
  }
  function build(l) {
    const id = l.id, card = memoryCards[id], why = card[1];
    const [movie,line,ru,note,series,en,translation,story,focus,meaning,ask,change,result,cue] = screenLines[id];
    const film = parseLine(line), find = parseLine(focus), write = parseLine(change);
    const [bad,editRu,reason] = edits[id];
    const [left,error,right] = bad.split(/\[([^\]]+)\]/);
    const [wrong,correct] = error.split('|');
    const hearing = parseLine(card[2].split(' (')[0]);
    const pairs = [...l.examples.slice(0,2), [parseLine(card[4].split(' (')[0]).en,card[5]]];
    const [dict,dictRu] = (cinemaExamples[id] || l.examples.slice(2))[0];
    return [
      ...l.questions.map(q=>({...q,type:'choice'})),
      {...film,type:'choice',options:[film.answer,film.foil],source:movie,ru,feedback:note},
      {type:'order',answer:en,en,ru:translation,source:series,feedback:why},
      {type:'edit',left,wrong,right,answer:correct,en:left+correct+right,ru:editRu,feedback:reason},
      {...hearing,type:'listen',ru:card[3],feedback:why},
      {type:'pairs',pairs,feedback:why},
      {...find,type:'mark',source:story,ru:meaning,ask,feedback:why},
      {...write,type:'write',ru:result,ask:cue,feedback:why},
      {type:'dictate',answer:dict,en:dict,ru:dictRu,feedback:why}
    ];
  }
  const task = q => q.all[q.ids[q.index]];
  const lesson = q => grammarLessons.find(l=>l.id===q.lessonId);
  function store(q) {
    const {index,ids,missed,correct,lessonId} = q;
    const state = saved[lessonId] ||= {};
    if (index >= ids.length) {
      state.errors = missed;
      delete state.active;
      if (ids.length === q.all.length) {
        const old = grammarProgress[lessonId];
        if (!old || old.total !== ids.length || correct > old.correct)
          grammarProgress[lessonId] = {correct,total:ids.length};
      }
    } else state.active = {index,ids,missed,correct};
    try {
      localStorage.setItem(key,JSON.stringify(saved));
      localStorage.setItem(grammarProgressKey,JSON.stringify(grammarProgress));
    } catch { flash('Не удалось сохранить результат в браузере'); }
  }
  function start(id,mode) {
    const l=grammarLessons.find(l=>l.id===id);
    if(!l) return;
    const prior=saved[id], all=build(l);
    const ids=mode==='errors' ? prior?.errors : all.map((_,i)=>i);
    if(!ids?.length) return;
    grammarQuiz={lessonId:id,all,ids,index:0,correct:0,missed:[],
      ...(mode==='resume' ? prior?.active : {})};
    page='practice';
    $('#crumb').textContent='ТРЕНАЖЁРЫ';
    prepare(grammarQuiz);
  }
  function prepare(q) {
    q.selected=null;
    q.assisted=false;
    q.parts=[];
    q.matches=[null,null,null];
    q.left=null;
    const t=task(q);
    if(t?.type==='order') q.bank=shuffle(t.en.split(' '));
    if(t?.type==='pairs') q.bank=shuffle([0,1,2]);
    if(t?.options) q.bank=Math.random()<0.5 ? t.options.slice() : t.options.slice().reverse();
    store(q);
    render();
    window.scrollTo(0,0);
  }
  function entry(id) {
    const prior=saved[id];
    const a=prior?.active;
    return `<div class="lab-entry"><div><small>ПРАКТИКА · 10 ЗАДАНИЙ</small>
      <p>Соберите реплику, найдите ошибку и проверьте себя на слух.</p></div>
      <div class="lab-controls">${a ? `<button class="primary" data-lab="resume" data-id="${id}">Продолжить · ${a.index+1} из ${a.ids.length} →</button>` : ''}
      <button class="${a?'secondary':'primary'}" data-grammar-train="${id}">${a?'Начать заново':'Начать тренировку →'}</button>
      ${!a && prior?.errors?.length ? retry(id) : ''}</div></div>`;
  }
  const retry=id=>`<button class="secondary" data-lab="errors" data-id="${id}">Повторить сложные · ${saved[id].errors.length}</button>`;
  function examples(l) {
    const all=build(l);
    return `<section class="screen-examples"><h2>Кино и сериалы</h2>
      ${quoteMarkup(l.id)}
      <p class="notice">Учебные примеры по мотивам сюжетов. Ситуации и реплики придуманы для разбора правила.</p>
      <div class="screen-grid">${[2,3,7].map(i=>{
        const t=all[i];
        return `<article><small>${i===2?'ФИЛЬМ':i===3?'СЕРИАЛ':'СЦЕНА'} · ${esc(t.source)}</small>
          <strong lang="en">${studio.phrase(t.en)}</strong><p>${esc(t.ru)}</p><div>
          ${studio.sound(t.en)}${studio.sound(t.en,true)}
          <button data-lab="save" data-id="${l.id}" data-n="${i}">${words.some(w=>w.word===t.en)?'✓ В словаре':'＋ В словарь'}</button></div></article>`;
      }).join('')}</div></section>`;
  }
  const button=(cmd,label,i='',attr='')=>`<button type="button" data-lab="${cmd}" data-n="${i}" ${attr}>${esc(label)}</button>`;
  function tiles(q,t) {
    if(t.type==='pairs') {
      return `<div class="lab-pairs">${[false,true].map(right=>`<div>${(right?q.bank:[0,1,2]).map(i=>{
        const n = right ? q.matches.indexOf(i) : i;
        const assigned = n!==-1 && q.matches[n]!==null;
        const active = !right && q.left===i;
        const mark = assigned ? (n+1)+' · ' : '';
        return button(right?'right':'left',mark+t.pairs[i][right?1:0],i,
          `aria-pressed="${active || assigned}" ${right && q.left===null?'disabled':''}`);
      }).join('')}</div>`).join('')}</div>`;
    }
    if(t.type==='mark') return `<div class="lab-bank" lang="en">${t.en.split(' ').map((v,i)=>
      button('mark',v,i,'aria-pressed="'+q.parts.includes(i)+'"')).join('')}</div>`;
    return `<div class="lab-zone" lang="en">${q.parts.map((j,i)=>button('undo',q.bank[j],i)).join('') || '<span>Ваша реплика</span>'}</div>
      <div class="lab-bank" lang="en">${q.bank.map((v,i)=>button('add',v,i,q.parts.includes(i)?'disabled':'')).join('')}</div>`;
  }
  function activity(q,t) {
    const lead = t.source ? `<small>ПО МОТИВАМ · ${esc(t.source)}</small>` : '';
    const prompt = t.prompt ? `<div class="lab-line">${esc(t.prompt)}</div>` : '';
    if (t.type==='choice') return lead+prompt+(t.ru?`<p>${esc(t.ru)}</p>`:'')+
      `<div class="grammar-options">${q.bank.map(v=>`<button class="option" data-grammar-choice="${esc(v)}">${esc(v)}</button>`).join('')}</div>`;
    if(['order','mark','pairs'].includes(t.type)) {
      const text = t.type==='order' ? 'Нажимайте на слова по порядку. Повторный клик возвращает слово.' :
        t.type==='pairs' ? 'Выберите английскую фразу слева и её перевод справа. Чтобы изменить пару, выберите её заново.' :
        t.ask+' Нажимайте на слова по одному.';
      return lead+`<p>${esc(text)}</p>${t.ru?`<strong>${esc(t.ru)}</strong>`:''}
        <div id="lab-tiles">${tiles(q,t)}</div><button class="primary" data-lab="check">Проверить</button>`;
    }
    const audio = ['dictate','listen'].includes(t.type);
    const instruction = {edit:'Исправьте только зачёркнутый фрагмент.',write:t.ask,listen:'Прослушайте реплику и заполните пропуск.',dictate:'Запишите реплику целиком. Регистр и знаки препинания не важны.'}[t.type];
    return `<p>${esc(instruction)}</p>
      ${audio ? `<div class="lab-audio">${studio.sound(t.en)} Обычная скорость ${studio.sound(t.en,true)} Медленно</div>` : ''}
      ${t.type==='edit'?`<div class="lab-line">${esc(t.left)}<del>${esc(t.wrong)}</del>${esc(t.right)}</div>`:prompt}
      <p>${esc(t.ru)}</p>
      <form id="lab-form"><input aria-label="Ваш ответ" placeholder="Ответ на английском" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" required>
      <button class="primary">Проверить</button></form>
      ${button('hint',audio?'Показать текст':'Подсказка')}<div id="lab-hint" aria-live="polite"></div>`;
  }
  function feedback(q,t) {
    const pair = t.type==='pairs';
    const sample=t.en || (t.prompt?.includes('___') ? t.prompt.replace('___',t.answer) : t.answer);
    return `<div class="lab-feedback ${q.ok?'correct':'miss'}" role="status">
      <small>${q.ok ? 'ВЕРНО' : q.assisted ? 'ПОВТОРИМ БЕЗ ПОДСКАЗКИ' : 'ВЕРНЁМСЯ К ЗАДАНИЮ'}</small>
      ${!q.ok && q.selected && !pair ? '<p>Ваш ответ — '+esc(q.selected)+'</p>' : ''}
      ${pair?t.pairs.map(([en,ru],i)=>`<p>${q.matches[i]===i?'✓':'×'} <b>${esc(en)}</b> — ${esc(ru)}</p>`).join(''):
        `<div class="lab-line">${esc(sample)} ${t.en ? studio.sound(t.en) : ''}</div>
        ${t.ru ? '<p>'+esc(t.ru)+'</p>':''}`}
      <p>${esc(t.feedback)}</p>
      </div>
      <button class="primary" data-grammar-next>${q.index+1===q.ids.length?'Посмотреть результат':'Дальше'} →</button>`;
  }
  function view() {
    const q=grammarQuiz,l=lesson(q),t=task(q);
    if(!t) return `<section class="panel lab"><small>${l.level} · ИТОГ</small><h2>${esc(l.title)}</h2>
      <strong class="lab-line">Самостоятельно · ${q.correct} из ${q.ids.length}</strong>
      <p>${q.missed.length?'На повторение остались задания с ошибками и подсказками.':'Все задания выполнены без подсказок.'}</p>
      <div class="lab-controls">${q.missed.length?retry(l.id):''}<button class="secondary" data-grammar-retry>Все 10 заново</button>
      <button class="primary" data-grammar-return>К теме →</button></div></section>`;
    return `<section class="panel grammar-quiz lab">
      <div class="lab-head"><small>${l.level} · ${esc(l.title)}</small><button class="text-link" data-grammar-return>← К теме</button></div>
      <div class="lab-steps">${q.ids.map((id,i)=>`<i class="${i===q.index?'now':i>q.index?'':q.missed.includes(id)?'bad':'good'}"></i>`).join('')}</div>
      <small>ЗАДАНИЕ ${q.index+1} ИЗ ${q.ids.length}</small><h2>${names[q.ids[q.index]]}</h2>
      ${q.selected===null ? activity(q,t)+'<p class="lab-alert" role="status"></p><button class="text-link" data-lab="skip">Не помню · показать ответ</button>' : feedback(q,t)}
      </section>`;
  }
  function submit(value,skip=false) {
    const q=grammarQuiz,t=task(q);
    if(!t || q.selected!==null) return;
    if(!skip && !value.trim()) { $('.lab-alert').textContent='Сначала введите или выберите ответ.'; return; }
    q.selected=value;
    q.ok=!skip && !q.assisted && (t.type==='pairs' ? q.matches.every((v,i)=>i===v) : equivalent(value,t.answer));
    if(q.ok) q.correct++;
    else q.missed.push(q.ids[q.index]);
    if(q.ids[q.index]<2) grammarMemory.quiz({lessonId:q.lessonId,index:q.ids[q.index],selected:value});
    window.speechSynthesis?.cancel();
    render();
    $('[data-grammar-next]').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  document.addEventListener('submit',e=>{
    if(e.target.id!=='lab-form') return;
    e.preventDefault();
    submit(e.target.querySelector('input').value);
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b) return;
    const {lab:cmd,id,n,grammarChoice}=b.dataset;
    const i=Number(n);
    if(cmd==='save' || cmd==='quote') {
      const t=cmd==='quote' ? {en:screenQuotes[id][2].replace(/[\[\]]/g,''),ru:screenQuotes[id][3]} : build(grammarLessons.find(l=>l.id===id))[i];
      if(!words.some(w=>w.word===t.en && w.translation===t.ru)) {
        words.push({word:t.en,translation:t.ru,context:t.en});
        saveWords();
      }
      b.textContent='✓ В словаре';
      return;
    }
    if(cmd==='continue') return start(id,'resume');
    if(cmd==='resume'||cmd==='errors') return start(id,cmd);
    if(!grammarQuiz || !b.closest('.lab')) return;
    const q=grammarQuiz,t=task(q);
    if(b.hasAttribute('data-grammar-next') && q.selected!==null) {
      q.index++;
      return prepare(q);
    }
    if(!t || q.selected!==null) return;
    if(grammarChoice!==undefined) return submit(grammarChoice);
    if(cmd==='skip') return submit('',true);
    if(cmd==='hint') {
      q.assisted=true;
      $('#lab-hint').textContent=['listen','dictate'].includes(t.type)?t.en:t.answer[0]+'… · '+t.feedback;
      $('#lab-form input').focus();
      return;
    }
    if(!cmd) return;
    if(cmd==='add') q.parts.push(i);
    if(cmd==='undo') q.parts.splice(i,1);
    if(cmd==='mark') q.parts=q.parts.includes(i)?q.parts.filter(v=>v!==i):[...q.parts,i].sort((a,b)=>a-b);
    if(cmd==='left') q.left=i;
    if(cmd==='right' && q.left!==null) {
      q.matches=q.matches.map(v=>v===i?null:v);
      q.matches[q.left]=i;
      q.left=null;
    }
    if(cmd==='check') {
      if(t.type==='pairs') {
        if(q.matches.includes(null)) { $('.lab-alert').textContent='Соедините все три пары.'; return; }
        return submit('pairs');
      }
      if(t.type==='order' && q.parts.length!==q.bank.length) {
        $('.lab-alert').textContent='Используйте все слова.'; return;
      }
      const bank=t.type==='order'?q.bank:t.en.split(' ');
      return submit(q.parts.map(j=>bank[j]).join(' '));
    }
    if($('#lab-tiles')) {
      $('.lab-alert').textContent='';
      $('#lab-tiles').innerHTML=tiles(q,t);
      if(!e.detail) ($('#lab-tiles button[data-lab="'+(cmd==='left'?'right':cmd)+'"]:enabled') || $('[data-lab="check"]')).focus();
    }
  });
  return {view,entry,start,examples,build};
})();
