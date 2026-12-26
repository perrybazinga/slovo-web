// Merge a portable learning profile. Never import arbitrary browser storage.
const learningTransfer=(()=>{
  const keys=['slovo-mastery-v1','slovo-study-v1','slovo_grammar_progress_v1','slovo.workbook.v1','slovo-grammar-recall-v1'];
  const read=(key,fallback)=>JSON.parse(learnerStore.getItem(key)||'null')??fallback;
  function snapshot(){
    const [marks,log,grammar,book,recall]=keys.map((key,i)=>read(key,i?{}:[]));
    return {marks,cards:log.cards||{},days:log.days||{},grammar,book,recall};
  }
  const int=(n,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  function validId(key){
    const pair=JSON.parse(key);
    return Array.isArray(pair)&&pair.length===2&&pair.every(s=>typeof s==='string');
  }
  function merge(profile){
    if(!profile)return;
    const dest=snapshot();
    const log=read(keys[1],{});
    const marks=new Set(dest.marks);
    for(const key of profile.marks)if(validId(key))marks.add(key);
    for(const [key,c] of Object.entries(profile.cards)){
      if(!validId(key)||!int(c.step,5)||!int(c.next)||typeof c.error!=='boolean'||!/^\d{4}-\d\d-\d\d$/.test(c.day))continue;
      if(!dest.cards[key]||dest.cards[key].day<c.day)
        dest.cards[key]={step:c.step,next:c.next,error:c.error,day:c.day};
    }
    for(const [day,count] of Object.entries(profile.days))
      if(/^\d{4}-\d\d-\d\d$/.test(day)&&int(count))dest.days[day]=Math.max(dest.days[day]||0,count);
    for(const [key,g] of Object.entries(profile.grammar))
      if(!Object.hasOwn(dest.grammar,key)&&!(key in Object.prototype)&&int(g.total)&&int(g.correct,g.total))
        dest.grammar[key]={correct:g.correct,total:g.total};
    for(const [key,r] of Object.entries(profile.recall))
      if(!(key in dest.recall)&&int(r.due)&&int(r.step,4))dest.recall[key]={due:r.due,step:r.step,solved:r.solved===true};
    for(let n=1;n<=52;n++){
      const row=profile.book[n];
      if(!row||!Array.isArray(row.passed))continue;
      const target=dest.book[n]??={passed:[],note:''};
      target.passed=[...new Set([...target.passed,...row.passed.filter(i=>int(i,n===52?11:5))])];
      if(!target.note&&typeof row.note==='string')target.note=row.note.slice(0,1500);
    }
    if(!dest.book.last&&profile.book.last&&int(profile.book.last,52))dest.book.last=profile.book.last;
    const values=[[...marks],{...log,cards:dest.cards,days:dest.days},dest.grammar,dest.book,dest.recall];
    keys.forEach((key,i)=>learnerStore.setItem(key,JSON.stringify(values[i])));
  }
  function download(full){
    const data={format:'slovo-words-v1',folders:wordFolders.names(),words:words.map(w=>({...w,mastered:study.mastered(w)}))};
    if(full)data.learning=snapshot();
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    const a=document.createElement('a');
    a.href=url;
    a.download=full?'slovo-progress-'+new Date().toISOString().slice(0,10)+'.json':'slovo-words.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  async function restore(event){
    const file=event.target.files[0];
    if(!file)return;
    event.target.value='';
    const original=words.slice();
    const before=new Map([...keys,wordKey,'slovo-folders-v1'].map(k=>[k,learnerStore.getItem(k)]));
    try{
      const data=JSON.parse(await file.text());
      if(data.format!=='slovo-words-v1'||!Array.isArray(data.words))throw Error();
      if(data.learning&&!confirm('Добавить словарь, отметки и прогресс из копии? Текущие записи сохранятся. Страница перезагрузится.'))return;
      merge(data.learning);
      wordFolders.restore(data);
      for(const w of data.words){
        if(!w||typeof w.word!=='string'||typeof w.translation!=='string'||!w.word.trim()||!w.translation.trim())continue;
        const context=typeof w.context==='string'?w.context:'';
        if(words.some(item=>item.word===w.word&&item.translation===w.translation&&(item.context||'')===context))continue;
        words.push({word:w.word,translation:w.translation,context,...(w.folder?{folder:w.folder}:{}),
          ...(typeof w.mnemonic==='string'&&w.mnemonic?{mnemonic:w.mnemonic.slice(0,400)}:{})});
      }
      if(!data.learning)study.restoreMarks(data.words);
      saveWords();
      if(data.learning)return location.reload();
      render();
      flash('Добавлено записей · '+(words.length-original.length));
    }catch{
      words=original;
      for(const [key,value] of before)if(learnerStore.getItem(key)!==value){
        if(value===null)learnerStore.removeItem(key);else learnerStore.setItem(key,value);
      }
      alert('Не удалось импортировать копию. Проверьте файл YapSlay и свободное место в браузере.');
    }
  }
  return {download,restore};
})();
