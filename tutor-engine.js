// Qwen runs in the browser. Download the pinned WebLLM module only on request.
const tutorEngine=(()=>{
 const model='Qwen2.5-1.5B-Instruct-q4f32_1-MLC';
 let engine;
 const onSite=location.origin==='https://perrybazinga.github.io';
 async function macChat(text,history,level,path='reply',update){
   const response=await fetch('http://localhost:38471/'+path,{
     method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
     headers:{'Content-Type':'application/json',Accept:update?'application/x-ndjson':'application/json'},signal:AbortSignal.timeout(60000),
     body:JSON.stringify({text,level,topic:'Everyday conversation',history:history.slice(-6).map(m=>({role:m.role,text:m.content.slice(0,500)}))})
   });
   if(!response.ok)throw Error('local');
   if(update&&response.headers.get('Content-Type')?.includes('ndjson')){
     const reader=response.body.pipeThrough(new TextDecoderStream()).getReader();
     let reply='',pending='';
     while(true){
       const {value,done}=await reader.read();
       if(done)throw Error('interrupted');
       const lines=(pending+value).split('\n');
       pending=lines.pop();
       for(const line of lines){
         const token=JSON.parse(line);
         if(token===null){
           if(!reply.trim())throw Error('empty');
           return {reply:reply.trim()};
         }
         reply+=token;
         update(reply);
       }
     }
   }
   const answer=await response.json();
   if(path==='reply'&&!answer.reply?.trim())throw Error('empty');
   return answer;
 }
 async function load(progress){
   if(engine)return;
   if(!navigator.gpu||!(await navigator.gpu.requestAdapter()))throw Error('gpu');
   const res=await fetch('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/lib/index.js',{credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)throw Error('module');
   const bytes=await res.arrayBuffer();
   const digest=await crypto.subtle.digest('SHA-256',bytes);
   const hex=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
   if(hex!=='2655840c7eb90cd8b310a3e3394a91fae30d20012fd8274e9291d688e88325b5')throw Error('module');
   const url=URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}));
   try{
     const lib=await import(url);
     engine=await lib.CreateMLCEngine(model,{initProgressCallback:r=>progress(Math.round(100*r.progress))});
   }finally{URL.revokeObjectURL(url)}
 }
 const schema=JSON.stringify({type:'object',properties:{reply:{type:'string'},corrected:{type:'string'}},required:['reply','corrected'],additionalProperties:false});
 async function respond(text,history,level,update=()=>{}){
   const system='You are Thomas Shelby, a calm, witty English tutor from Birmingham. In simple '+level+' English, react warmly to the new information and ask one open-ended question for NEW details. Never ask for confirmation of what the student just said. Keep reply under 30 words. Then correct English grammar in that message only without changing its meaning. For correct English copy it exactly.';
   const sample={reply:'That sounds convenient! What subject does your friend enjoy most?',corrected:'My friend studies at home.'};
   const stream=await engine.chat.completions.create({
     messages:[{role:'system',content:system},{role:'user',content:'My friend study at home.'},
       {role:'assistant',content:JSON.stringify(sample)},...history.slice(-6).map(m=>({role:m.role,content:m.role==='assistant'?JSON.stringify({reply:m.content.slice(0,320),corrected:''}):m.content.slice(0,320)})),{role:'user',content:text}],
     temperature:0.25,max_tokens:188,response_format:{type:'json_object',schema},stream:true
   });
   let raw='';
   for await(const chunk of stream){
     raw+=chunk.choices[0]?.delta.content||'';
     const prefix=raw.match(/"reply"\s*:\s*"([^"]*)/);
     if(prefix?.[1])update(prefix[1]);
   }
   const answer=JSON.parse(raw);
   if(!answer.reply?.trim())throw Error('empty');
   return answer;
 }
 return {load,respond,onSite,macChat,stop(){engine?.interruptGenerate()},get ready(){return !!engine}};
})();
