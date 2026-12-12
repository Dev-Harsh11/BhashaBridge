'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>a.sort(()=>Math.random()-.5);
const D={
cam:['📷 Take photo','📷 फोटो खींचें'],gal:['🖼️ Photo from gallery','🖼️ गैलरी से फोटो'],pdf:['📄 Add PDF','📄 PDF जोड़ें'],
books:['My books','मेरी किताबें'],back:['← Back','← वापस'],full:['⛶ Full Page','⛶ पूरा पेज'],go:['✂️ Crop & Analyze','✂️ क्रॉप करें और विश्लेषण'],
mpp:['✍️ Build sentences','✍️ वाक्य बनाओ'],mfc:['🃏 Flashcards','🃏 फ्लैशकार्ड'],nlib:['Library','लाइब्रेरी'],nprac:['Practice','अभ्यास'],
set:['Settings','सेटिंग्स'],setT:['⚙️ Settings','⚙️ सेटिंग्स'],save:['Save','सेव करें'],close:['Close','बंद करें'],
exp:['⬇️ Export Backup (.json)','⬇️ Export Backup (.json)'],imp:['⬆️ Import Backup','⬆️ Import Backup'],
guide:['Get a free Gemini key (30 seconds):<br>1. Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> and sign in with Google.<br>2. Tap "Create API key" and copy it.<br>3. Paste it below and tap "Save".',
 'मुफ़्त Gemini key बनाएँ (30 सेकंड):<br>1. <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> खोलें और Google से लॉगिन करें।<br>2. "Create API key" दबाएँ और key कॉपी करें।<br>3. नीचे पेस्ट करके "सेव करें" दबाएँ।'],
toL:['Switch to light mode','लाइट मोड में बदलें'],toD:['Switch to dark mode','डार्क मोड में बदलें'],lgAria:['Language','भाषा'],
keyEmpty:['Key is empty','Key खाली है'],keySaved:['Key saved ✓','Key सेव हो गई ✓'],restored:['Backup restored ✓','Backup वापस आ गया ✓'],
delAsk:['Delete this book and its analysis?','यह किताब और इसका विश्लेषण हटा दें?'],empty:['Nothing here yet. Add a photo or PDF above.','अभी कुछ नहीं है। ऊपर से फोटो या PDF जोड़ें।'],
ren:['Rename','नाम बदलें'],del:['Delete','हटाएँ'],renamed:['Renamed ✓','नाम बदल गया ✓'],photo:['Photo ','फोटो '],
needKey:['Add your API key first','पहले अपनी API key डालें'],ocrRun:['🔍 Reading text (OCR)…','🔍 टेक्स्ट पढ़ रहे हैं (OCR)…'],
ocrFail:['OCR failed — continuing without highlights','OCR नहीं चल पाया — बिना highlight के आगे बढ़ रहे हैं'],
anaRun:['⏳ Analyzing…','⏳ विश्लेषण हो रहा है…'],anaFail:['⚠️ Analysis failed','⚠️ विश्लेषण नहीं हो पाया'],
netErr:['Network problem — check your internet and try again.','नेटवर्क की समस्या — इंटरनेट जाँचकर फिर कोशिश करें।'],
keyBad:['Your API key is not valid — enter the correct key in ⚙️ Settings.','API key गलत है — ⚙️ सेटिंग्स में सही key डालें।'],
reqErr:['Bad request (400).','Request में गलती (400)।'],forbidden:['This key is not allowed (403) — create a new key.','इस key को अनुमति नहीं है (403) — नई key बनाकर डालें।'],
notFound:['Model not found (404) — check the model name.','Model नहीं मिला (404) — model का नाम जाँचें।'],quota:['Free limit reached (429) — try again in a while.','मुफ़्त सीमा पूरी हो गई (429) — कुछ देर बाद फिर कोशिश करें।'],
server:['Google server problem (%s).','Google सर्वर की समस्या (%s)।'],
noAns:['The AI gave no answer%s. Try a clearer photo or another section.','AI ने जवाब नहीं दिया%s। साफ़ फोटो या दूसरा हिस्सा आज़माएँ।'],
badJson:['The AI reply was not valid JSON (%s) — try again.','AI का जवाब पूरा/सही JSON नहीं था (%s) — फिर कोशिश करें।'],
understand:['Understand in Hindi','हिंदी में समझें'],pracBtn:['🎯 Practice','🎯 अभ्यास करें'],recrop:['✂️ Crop again','✂️ दोबारा क्रॉप करें'],
ppEmpty:['Analyze a page first — practice sentences will appear here.','पहले किसी पेज का विश्लेषण करें, फिर यहाँ अभ्यास मिलेगा।'],
chk:['Check','जाँचें'],nxt:['Next ›','अगला ›'],right:['✅ Correct!','✅ बिल्कुल सही!'],ans:['Correct answer:','सही उत्तर:'],wrong:['❌ Incorrect. Correct answer:','❌ गलत। सही उत्तर:'],full:['Complete sentence:','पूरा वाक्य:'],
fcEmpty:['No cards yet. Words are added when you analyze a page.','अभी कोई कार्ड नहीं है। पेज एनालाइज़ करने पर शब्द यहाँ जुड़ते हैं।'],
fcDone:['🎉 All cards done for today!','🎉 आज के सारे कार्ड पूरे!'],seen:['seen %s×','%s बार आया'],tap:['Tap to see the Hindi meaning','हिंदी अर्थ देखने के लिए टैप करें'],
again:['Again','फिर से'],know:['Got it ✓','याद है ✓'],
ask:['✨ Ask Gemini','✨ Gemini से पूछें'],askCopied:['Image + Prompt copied! Press Ctrl+V in Gemini','इमेज + प्रॉम्प्ट कॉपी हो गया! Gemini में Ctrl+V दबाएँ'],askPopup:['Popup blocked —','पॉपअप ब्लॉक है —'],askOpen:['Open Gemini','Gemini खोलें'],
askCopiedTxt:['Prompt copied! Add the image yourself in Gemini','प्रॉम्प्ट कॉपी हो गया! Gemini में इमेज खुद जोड़ें'],askFail:['Could not copy — opening Gemini','कॉपी नहीं हो पाया — Gemini खुल रहा है'],
retry:['⏳ Gemini is busy — retrying with %s…','⏳ Gemini व्यस्त है — %s से दोबारा कोशिश हो रही है…'],
busy:['Gemini is very busy right now (503) — please try again in a minute.','Gemini पर अभी बहुत भीड़ है (503) — एक मिनट बाद फिर कोशिश करें।']};
let lang=localStorage.bb_lang==='en'?'en':'hi';
const tr=(k,a)=>String(D[k][lang==='en'?0:1]).replace('%s',a??'');
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',3500)};
window.onunhandledrejection=e=>toast('⚠️ '+(e.reason?.message||e.reason));
if(window.pdfjsLib)pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

/* ---------- IndexedDB ---------- */
const db=new Promise((ok,no)=>{const r=indexedDB.open('bhashabridge',1);
  r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('docs',{keyPath:'id',autoIncrement:true});d.createObjectStore('pages',{keyPath:'key'});d.createObjectStore('cards',{keyPath:'word'})};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(s,m,f)=>{const d=await db;return new Promise((ok,no)=>{const t=d.transaction(s,m),r=f(t.objectStore(s));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})};
const get=(s,k)=>tx(s,'readonly',o=>o.get(k)),all=s=>tx(s,'readonly',o=>o.getAll()),
      put=(s,v)=>tx(s,'readwrite',o=>o.put(v)),del=(s,k)=>tx(s,'readwrite',o=>o.delete(k));
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});

/* ---------- Views ---------- */
let M='pp';
function show(v){['lib','read','prac'].forEach(x=>$('#v-'+x).hidden=x!==v);
  $$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===(v==='read'?'lib':v)));
  if(v==='lib')renderDocs();if(v==='prac')setMode(M);syncAsk()}
$$('nav button').forEach(b=>b.onclick=()=>show(b.dataset.v));

/* ---------- Settings, key, backup ---------- */
$('#setBtn').onclick=()=>{$('#key').value=localStorage.bb_key||'';$('#dlg').showModal()};
$('#closeDlg').onclick=()=>$('#dlg').close();
$('#saveKey').onclick=()=>{const k=$('#key').value.trim();if(!k)return toast(tr('keyEmpty'));localStorage.bb_key=k;$('#dlg').close();toast(tr('keySaved'))};
$('#exp').onclick=async()=>{const o={v:1,docs:[],pages:await all('pages'),cards:await all('cards')};
  for(const d of await all('docs'))o.docs.push({...d,blob:await b64(d.blob)});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));
  a.download='bhashabridge-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click()};
$('#imp').onchange=async e=>{const f=e.target.files[0];if(!f)return;const o=JSON.parse(await f.text());
  for(const d of o.docs||[]){d.blob=await(await fetch(d.blob)).blob();await put('docs',d)}
  for(const p of o.pages||[])await put('pages',p);
  for(const c of o.cards||[])await put('cards',c);
  e.target.value='';$('#dlg').close();toast(tr('restored'));renderDocs()};

/* ---------- Upload ---------- */
const compress=async(file,max=2000)=>{const b=await createImageBitmap(file),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');
  c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
  return new Promise(r=>c.toBlob(r,'image/jpeg',.72))};
const addImg=async e=>{const f=e.target.files[0];if(!f)return;
  const id=await put('docs',{name:tr('photo')+new Date().toLocaleString('en-IN'),type:'img',blob:await compress(f),added:Date.now()});
  e.target.value='';openDoc(id)};
$('#cam').onchange=addImg;$('#gal').onchange=addImg;
$('#pdf').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  const id=await put('docs',{name:f.name,type:'pdf',blob:f,added:Date.now()});e.target.value='';openDoc(id)};

async function renderDocs(){const ds=(await all('docs')).reverse();
  $('#docs').innerHTML=ds.length?ds.map(d=>`<div class="doc"><div data-o="${d.id}"><b>${d.type==='pdf'?'📄':'🖼️'} ${esc(d.name)}</b></div><span class="ops"><button data-r="${d.id}" aria-label="${tr('ren')}">✏️</button><button data-x="${d.id}" aria-label="${tr('del')}">🗑️</button></span></div>`).join(''):`<p class="empty">${tr('empty')}</p>`}
$('#docs').onclick=async e=>{const o=e.target.closest('[data-o]'),x=e.target.closest('[data-x]'),rn=e.target.closest('[data-r]');
  if(o&&!e.target.closest('input'))openDoc(+o.dataset.o);
  if(rn){const d=await get('docs',+rn.dataset.r),box=rn.closest('.doc').querySelector('[data-o]');
    box.innerHTML=`<input class="ren" maxlength="80" value="${esc(d.name)}">`;const i=box.firstChild;i.focus();i.select();let done=0;
    const fin=async ok=>{if(done++)return;const v=i.value.trim();if(ok&&v&&v!==d.name){d.name=v;await put('docs',d);toast(tr('renamed'))}renderDocs()};
    i.onkeydown=ev=>{if(ev.key==='Enter')fin(1);if(ev.key==='Escape')fin(0)};i.onblur=()=>fin(1)}
  if(x&&confirm(tr('delAsk'))){const id=+x.dataset.x;await del('docs',id);
    for(const p of await all('pages'))if(p.docId===id)await del('pages',p.key);renderDocs()}};

/* ---------- Reader + 8-handle crop ---------- */
const R={},C={x:0,y:0,w:0,h:0},PAD=14,cv=$('#cv'),crop=$('#crop');let drag=null;
const avail=()=>$('.pagebox').clientWidth-40;
async function openDoc(id){R.doc=await get('docs',id);R.page=1;R.pdf=null;R.n=1;show('read');
  if(R.doc.type==='pdf'){R.pdf=await pdfjsLib.getDocument({data:await R.doc.blob.arrayBuffer()}).promise;R.n=R.pdf.numPages}
  loadPage()}
async function loadPage(){$('#pg').textContent=R.page+' / '+R.n;const s=await get('pages',R.doc.id+'_'+R.page);
  if(s?.img){await paint(s.img,s.marks);setCrop(false);renderOut(s.data)}
  else{await cropMode();$('#out').innerHTML='';if(s)renderOut(s.data)}}
const setCrop=on=>{crop.hidden=!on;$('#cbar').hidden=!on;syncAsk()};
const setBox=()=>Object.assign(crop.style,{left:C.x+PAD+'px',top:C.y+PAD+'px',width:C.w+'px',height:C.h+'px'});
const fullBox=()=>{Object.assign(C,{x:0,y:0,w:cv.clientWidth,h:cv.clientHeight});setBox()};
async function cropMode(){await drawOriginal();setCrop(true);fullBox()}
async function drawOriginal(){const x=cv.getContext('2d'),w=avail();
  if(R.pdf){const p=await R.pdf.getPage(R.page),v=p.getViewport({scale:Math.max(w*(devicePixelRatio||1),1400)/p.getViewport({scale:1}).width});
    cv.width=v.width;cv.height=v.height;cv.style.width=w+'px';
    R.task?.cancel();R.task=p.render({canvasContext:x,viewport:v});
    await R.task.promise.catch(e=>{if(e?.name!=='RenderingCancelledException')throw e})}
  else{const b=await createImageBitmap(R.doc.blob);cv.width=b.width;cv.height=b.height;cv.style.width=Math.min(b.width,w)+'px';x.drawImage(b,0,0)}}
async function paint(src,marks=[]){const b=await createImageBitmap(await(await fetch(src)).blob()),x=cv.getContext('2d');
  cv.width=b.width;cv.height=b.height;cv.style.width=Math.min(b.width,avail())+'px';x.drawImage(b,0,0);
  x.fillStyle='rgba(253, 224, 71, 0.45)';marks.forEach(m=>x.fillRect(...m))}
crop.addEventListener('pointerdown',e=>{drag={h:e.target.dataset.h||'move',sx:e.clientX,sy:e.clientY,b:{...C}};crop.setPointerCapture(e.pointerId);e.preventDefault()});
crop.addEventListener('pointermove',e=>{if(!drag)return;
  const W=cv.clientWidth,H=cv.clientHeight,dx=e.clientX-drag.sx,dy=e.clientY-drag.sy,b=drag.b,h=drag.h,m=30,cl=(v,a,z)=>Math.min(Math.max(v,a),z);
  let l=b.x,t=b.y,r=b.x+b.w,d=b.y+b.h;
  if(h==='move'){l=cl(b.x+dx,0,W-b.w);t=cl(b.y+dy,0,H-b.h);r=l+b.w;d=t+b.h}
  else{if(h.includes('w'))l=cl(b.x+dx,0,r-m);if(h.includes('e'))r=cl(r+dx,l+m,W);if(h.includes('n'))t=cl(b.y+dy,0,d-m);if(h.includes('s'))d=cl(d+dy,t+m,H)}
  Object.assign(C,{x:l,y:t,w:r-l,h:d-t});setBox()});
['pointerup','pointercancel'].forEach(ev=>crop.addEventListener(ev,()=>drag=null));
$('#full').onclick=fullBox;$('#go').onclick=()=>analyze();
$('#back').onclick=()=>show('lib');
$('#prev').onclick=()=>{if(R.page>1){R.page--;loadPage()}};
$('#next').onclick=()=>{if(R.page<R.n){R.page++;loadPage()}};

/* ---------- Gemini analysis ---------- */
const PROMPT=`You are a friendly teacher for Hindi-medium polytechnic/engineering students moving to English-medium exams. The image is a cropped paragraph/answer from a textbook. Reply with ONLY valid JSON in exactly this shape:
{"topic_title":{"en":"","hi":""},
"hindi_explanation":"teacher-style explanation in Hindi (see rules)",
"english_answer":["exactly 5 short exam-ready bullet points in simple present tense, max 15 words each"],
"keywords":[{"word":"English technical term","hindi":"Hindi meaning","example":"short simple English sentence"}],
"connectors":[{"word":"e.g. consists of / whereas / proportional to","hindi":"Hindi meaning"}],
"plug_and_play":[{"hindi":"Hindi sentence","english":"English sentence with exactly one ____ in place of the missing keyword","answer":"the missing word or phrase","acceptable_answers":["other valid forms or synonyms, e.g. 1 / one"]}]}
Rules:
- hindi_explanation: teach the exact concept in this crop like a clear, friendly teacher talking to one student, in simple spoken Devanagari Hindi (technical English terms may stay in English). It MUST use strictly fewer words than the English text of the crop (word count is given below; if it is 0, count the words in the image yourself). Aim for about 60% of that count. No filler.
- keywords: 6-10 items; each "word" must appear exactly as written in the crop text (1-3 words) so it can be highlighted.
- connectors: 4-6 items. plug_and_play: exactly 3 items; each English sentence has exactly one blank (____) whose answer is a keyword or connector from this crop; acceptable_answers lists other correct forms (empty array if none). Use simple words.`;
const MODELS=['gemini-3.5-flash-lite','gemini-4-hydrogen','gemini-3.5-flash'];
const api=m=>`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// tries each model in order; on 503/429 (or 404 for a backup model) waits 2s and moves to the next one
async function callGemini(key,body,onRetry){let last;
  for(let i=0;i<MODELS.length;i++){
    if(i){onRetry(MODELS[i]);await sleep(2000)}
    let r;try{r=await fetch(api(MODELS[i]),{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body})}
    catch(e){console.error('Gemini network error:',e);throw new Error(tr('netErr'))}
    const raw=await r.text();let j=null;try{j=JSON.parse(raw)}catch{}
    if(r.ok)return j;
    console.error('Gemini API error',MODELS[i],r.status,j||raw);
    last=new Error(apiHint(r.status,j?.error?.message||raw.slice(0,300)));
    if(![503,429].includes(r.status)&&!(i&&r.status===404))throw last}
  throw last}
const cleanB64=s=>String(s).replace(/^data:[^;,]*;base64,/,'').replace(/\s/g,'');
const apiHint=(st,m)=>(st===400?(/api key/i.test(m)?tr('keyBad'):tr('reqErr')):{403:tr('forbidden'),404:tr('notFound'),429:tr('quota'),503:tr('busy')}[st]||tr('server',st))+'\n'+m;
let tw;
async function ocr(c){if(!window.Tesseract)throw new Error('Tesseract not loaded');
  tw=tw||await Tesseract.createWorker('eng');
  const{data}=await tw.recognize(c);
  return{text:data.text||'',words:(data.words||[]).map(w=>({t:w.text,x:w.bbox.x0,y:w.bbox.y0,w:w.bbox.x1-w.bbox.x0,h:w.bbox.y1-w.bbox.y0}))}}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]};
const near=(a,b)=>a===b||(a.length>5&&b.length>5&&lev(a,b)<=1);
function findMarks(ks=[],ws=[]){const W=ws.map(w=>({...w,n:norm(w.t)})).filter(w=>w.n),out=[];
  for(const k of ks){const t=String(k.word||'').split(/\s+/).map(norm).filter(Boolean);if(!t.length)continue;
    for(let i=0;i+t.length<=W.length;i++)if(t.every((q,j)=>near(q,W[i+j].n))){let cur=null;
      for(const w of W.slice(i,i+t.length)){if(cur&&Math.abs(w.y+w.h/2-cur.y-cur.h/2)<cur.h/2)cur.w=w.x+w.w-cur.x;else{cur={x:w.x,y:w.y,w:w.w,h:w.h};out.push(cur)}}}}
  return out.map(m=>[m.x-2,m.y-1,m.w+4,m.h+2])}
async function analyze(){const key=(localStorage.bb_key||'').trim();
  if(!key){$('#dlg').showModal();return toast(tr('needKey'))}
  const id=R.doc.id+'_'+R.page,same=()=>id===R.doc.id+'_'+R.page,k=cv.width/cv.clientWidth,
    sx=Math.round(C.x*k),sy=Math.round(C.y*k),sw=Math.max(20,Math.round(C.w*k)),sh=Math.max(20,Math.round(C.h*k)),
    sc=Math.min(1,1800/Math.max(sw,sh)),cc=document.createElement('canvas');
  cc.width=Math.round(sw*sc);cc.height=Math.round(sh*sc);cc.getContext('2d').drawImage(cv,sx,sy,sw,sh,0,0,cc.width,cc.height);
  const jpg=cc.toDataURL('image/jpeg',.85);
  setCrop(false);await paint(jpg);$('#out').innerHTML=`<p class="load">${tr('ocrRun')}</p>`;
  try{let o={text:'',words:[]};
    try{o=await ocr(cc)}catch(e){console.error('OCR failed',e);toast(tr('ocrFail'))}
    const n=(o.text.match(/\S+/g)||[]).length;
    $('#out').innerHTML=`<p class="load">${tr('anaRun')}</p>`;
    const j=await callGemini(key,JSON.stringify({contents:[{role:'user',parts:[{text:PROMPT+`\n\nOCR text of the crop (may have small errors; the image is the truth):\n"""${o.text.trim()}"""\nEnglish word count: ${n}`},{inline_data:{mime_type:'image/jpeg',data:cleanB64(jpg)}}]}],
        generationConfig:{responseMimeType:'application/json',temperature:.3}}),
      m=>{if(same())$('#out').innerHTML=`<p class="load">${tr('retry',m)}</p>`});
    const cand=j?.candidates?.[0];
    if(!cand){console.error('Gemini: no candidates',j);throw new Error(tr('noAns',j?.promptFeedback?.blockReason?' (blocked: '+j.promptFeedback.blockReason+')':''))}
    const text=(cand.content?.parts||[]).map(p=>p.text||'').join('').replace(/^\s*```(?:json)?|```\s*$/g,'').trim();
    let data;try{data=JSON.parse(text)}catch(pe){console.error('Gemini: invalid JSON',cand.finishReason,text);throw new Error(tr('badJson',cand.finishReason||'?'))}
    const marks=findMarks(data.keywords,o.words),first=!(await get('pages',id));
    await put('pages',{key:id,docId:R.doc.id,page:R.page,data,img:jpg,marks});
    if(first)await addCards(data);
    if(same()){await paint(jpg,marks);renderOut(data)}}
  catch(e){console.error('analyze failed:',e);toast(tr('anaFail'));
    if(same()){await cropMode();$('#out').innerHTML=`<p class="err">⚠️ ${esc(e.message).replace(/\n/g,'<br>')}</p>`}}}
async function addCards(d){for(const k of [...(d.keywords||[]).map(x=>({...x,kind:'kw'})),...(d.connectors||[]).map(x=>({...x,kind:'conn'}))]){
  if(!k.word)continue;const id=k.word.toLowerCase().trim(),c=(await get('cards',id))||{word:id,hindi:k.hindi,example:k.example||'',kind:k.kind,count:0,box:0,due:0};
  c.count++;await put('cards',c)}}

const hl=(s,ks=[])=>{let h=esc(s);ks.forEach(k=>{if(!k.word)return;const w=esc(k.word).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');h=h.replace(new RegExp('\\b('+w+')\\b','gi'),'<mark>$1</mark>')});return h};
function renderOut(d){R.last=d;setTimeout(syncAsk);const t=d.topic_title||{},ks=d.keywords||[];
  $('#out').innerHTML=`<h2>${esc(t.en)}<small>${esc(t.hi)}</small></h2>
  <div class="card"><h3>${tr('understand')}</h3><p>${esc(d.hindi_explanation)}</p></div>
  <div class="card"><h3>Exam answer</h3><ul>${(d.english_answer||[]).map(x=>`<li>${hl(x,ks)}</li>`).join('')}</ul></div>
  <div class="card"><h3>Keywords</h3>${ks.map(k=>`<div class="kw"><mark>${esc(k.word)}</mark> — ${esc(k.hindi)}<i>${esc(k.example)}</i></div>`).join('')}</div>
  <div class="card"><h3>Connecting words</h3>${(d.connectors||[]).map(c=>`<span class="tag"><b>${esc(c.word)}</b> · ${esc(c.hindi)}</span>`).join('')}</div>
  <div class="row"><button class="btn" data-a="prac">${tr('pracBtn')}</button><button class="btn alt" data-a="recrop">${tr('recrop')}</button></div>`}
$('#out').onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a==='recrop')cropMode();if(a==='prac'){M='pp';show('prac')}};

/* ---------- Practice ---------- */
function setMode(m){M=m;$('#m-pp').classList.toggle('on',m==='pp');$('#m-fc').classList.toggle('on',m==='fc');m==='pp'?renderPP():renderFC()}
$('#m-pp').onclick=()=>setMode('pp');$('#m-fc').onclick=()=>setMode('fc');
const P={},F={};
async function renderPP(){P.pool=(await all('cards')).map(c=>({w:c.word,k:c.kind}));P.list=shuffle((await all('pages')).flatMap(p=>(p.data.plug_and_play||[]).map(q=>normQ({...q,t:p.data.topic_title?.en||''})).filter(Boolean)));P.i=0;
  P.list.length?showQ():$('#prac').innerHTML=`<p class="empty">${tr('ppEmpty')}</p>`}
const nz=x=>String(x??'').toLowerCase().replace(/[-–—]/g,' ').replace(/\s+/g,' ').trim().replace(/^[^\w]+|[^\w]+$/g,'');
const COMMON=['usually','never','always','consists of','whereas','decreases','increases','depends on','proportional to','therefore','however','because'];
// one entry per blank: a = primary answer, ok = every accepted (normalized) form; old saved items (answers[]) still work
const pick=(q,...ks)=>{for(const k of ks){const v=q[k];if(typeof v==='string'&&v.trim())return v.trim();if(typeof v==='number')return String(v)}return ''};
const sp=t=>String(t).replace(/\s+/g,' ').trim();
// resolves the answer under any known key, recovers it from the completed sentence, or returns null (broken item is skipped)
function normQ(q){
  const eng=sp(pick(q,'english','sentence')),full=sp(pick(q,'full_sentence','completed_sentence','complete_sentence')),
    raw=Array.isArray(q.answers)?q.answers.map(x=>String(x??'').trim()):[],nb=(eng.match(/_{2,}/g)||[]).length;
  let answers=raw.length>1?raw:[pick(q,'answer','missing_word','blank','word','correct','correct_answer')||raw[0]||''];
  if(!answers[0]&&full&&nb===1){const m=eng.match(/^([\s\S]*?)_{2,}([\s\S]*)$/);
    if(m&&full.length>m[1].length+m[2].length&&full.startsWith(m[1])&&full.endsWith(m[2]))answers=[full.slice(m[1].length,full.length-m[2].length).trim()]}
  if(!nb||answers.length<nb||answers.slice(0,nb).some(a=>!nz(a)))return null;
  answers=answers.slice(0,nb);
  const extra=Array.isArray(q.acceptable_answers)?q.acceptable_answers:[];
  return{...q,english:eng,blanks:answers.map((a,i)=>({a,ok:new Set([a,...(i?[]:extra)].map(nz).filter(Boolean))}))}}
function showQ(){const q=P.list[P.i%P.list.length],bl=q.blanks;let n=0;
  const sent=esc(q.english).replace(/_{2,}/g,()=>`<input class="bl" data-n="${n++}" autocomplete="off" autocapitalize="none" spellcheck="false">`);
  // chips = the correct answer(s) + distractors (same kind from saved cards, then any saved card, then common exam words) -> 4 chips
  const have=new Set(bl.flatMap(b=>[...b.ok])),kind=P.pool.find(c=>have.has(nz(c.w)))?.k,ds=[],want=Math.max(1,4-bl.length);
  for(const pool of [P.pool.filter(c=>c.k===kind),P.pool,COMMON.map(w=>({w}))])
    for(const c of shuffle([...pool])){const w=nz(c.w);if(ds.length<want&&w&&!have.has(w)&&!ds.includes(w))ds.push(w)}
  const chips=shuffle([...new Set([...bl.map(b=>nz(b.a)),...ds])]).filter(w=>w&&w.trim().length>0);
  $('#prac').innerHTML=`<div class="card"><small>${esc(q.t)}</small><p class="big">${esc(q.hindi)}</p><p class="en">${sent}</p>
  <div class="chips">${chips.map(c=>`<button class="chip">${esc(c)}</button>`).join('')}</div><div id="res"></div>
  <div class="row"><button class="btn" id="chk">${tr('chk')}</button><button class="btn alt" id="nxt">${tr('nxt')}</button></div></div>`;
  const ins=$$('.bl'),mark=()=>$$('.chip').forEach(c=>c.classList.toggle('sel',ins.some(i=>nz(i.value)===c.textContent)));
  $$('.chip').forEach(c=>c.onclick=()=>{(ins.find(i=>!i.value)||ins[ins.length-1]).value=c.textContent;mark()});
  ins.forEach(i=>i.oninput=mark);
  $('#chk').onclick=()=>{let ok=0,k=0;
    ins.forEach(i=>{const g=!!bl[i.dataset.n]?.ok.has(nz(i.value));i.className='bl '+(g?'ok':'bad');ok+=g});
    const full=esc(q.english).replace(/_{2,}/g,()=>`<mark>${esc(bl[k++]?.a??'')}</mark>`);
    $('#res').innerHTML=ok===n&&n?`<p class="big okmsg">${tr('right')}</p>`
      :`<p class="err"><b>${tr('wrong')} ${esc(bl.map(b=>b.a).join(', '))}</b></p><p class="en">${tr('full')} ${full}</p>`};
  $('#nxt').onclick=()=>{P.i++;showQ()}}
async function renderFC(){F.cs=(await all('cards')).filter(c=>c.due<=Date.now()).sort((a,b)=>b.count-a.count||a.due-b.due);F.i=0;
  F.cs.length?showCard():$('#prac').innerHTML=`<p class="empty">${tr('fcEmpty')}</p>`}
function showCard(){const c=F.cs[F.i];if(!c){$('#prac').innerHTML=`<p class="empty">${tr('fcDone')}</p>`;return}
  $('#prac').innerHTML=`<div class="fc" id="fc"><small>${F.i+1} / ${F.cs.length} · ${tr('seen',c.count)}</small><h2><mark>${esc(c.word)}</mark></h2>
  <div id="rev" hidden><p class="hi">${esc(c.hindi)}</p><p><i>${esc(c.example)}</i></p></div><p class="tap" id="tap">${tr('tap')}</p></div>
  <div class="row" id="grade" hidden><button class="btn bad" data-g="0">${tr('again')}</button><button class="btn" data-g="1">${tr('know')}</button></div>`;
  $('#fc').onclick=()=>{$('#rev').hidden=false;$('#tap').hidden=true;$('#grade').hidden=false};
  $$('#grade button').forEach(b=>b.onclick=async()=>{const know=b.dataset.g==='1';
    c.box=know?Math.min(c.box+1,6):0;c.due=know?Date.now()+2**(c.box-1)*864e5:0;await put('cards',c);
    if(!know)F.cs.push(c);F.i++;showCard()})}

/* ---------- Ask Gemini (share / clipboard handoff) ---------- */
const syncAsk=()=>{$('#ask').hidden=$('#v-read').hidden||!crop.hidden||!$('#out .card')};
const BANNER_TXT='Explain this concept simply like a teacher in Hindi, and help me write a short English exam answer for it.';
// offscreen canvas: white prompt banner on top + cropped page below -> PNG blob (one paste = instructions + image)
function withBanner(){const w=cv.width,fs=Math.max(18,Math.min(34,Math.round(w/38))),pad=Math.round(fs*.7),lh=Math.round(fs*1.35),
    c=document.createElement('canvas'),x=c.getContext('2d'),font=`600 ${fs}px "Noto Sans Devanagari",system-ui,sans-serif`,lines=[];
  x.font=font;let ln='';
  for(const wd of BANNER_TXT.split(' ')){const t=ln?ln+' '+wd:wd;if(ln&&x.measureText(t).width>w-2*pad){lines.push(ln);ln=wd}else ln=t}
  lines.push(ln);
  const bh=Math.max(90,lines.length*lh+2*pad);
  c.width=w;c.height=bh+cv.height;                     // resizing resets the context, so set styles again
  x.fillStyle='#fff';x.fillRect(0,0,w,c.height);
  x.font=font;x.fillStyle='#1c2140';x.textBaseline='middle';
  const top=(bh-lines.length*lh)/2;lines.forEach((l,i)=>x.fillText(l,pad,top+lh*i+lh/2));
  x.fillStyle='#1b2a6b';x.fillRect(0,bh-3,w,3);x.drawImage(cv,0,bh);
  return new Promise(r=>c.toBlob(r,'image/png'))}
async function askGemini(){
  const topic=R.last?.topic_title?.en||'this topic',
    prompt=`I am a Hindi-medium polytechnic student studying ${topic}. Here is my textbook page. Please explain this concept simply in Hindi like a teacher and help me clear my doubts about how to write this answer in my English exam.`,
    blob=type=>new Promise(r=>cv.toBlob(r,type,.9));
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
    const f=new File([await blob('image/jpeg')],'bhashabridge-page.jpg',{type:'image/jpeg'});
    if(!navigator.canShare||navigator.canShare({files:[f]})){
      try{await navigator.share({files:[f],text:prompt});return}
      catch(e){if(e.name==='AbortError')return;console.error('Share failed',e)}}}
  try{await navigator.clipboard.write([new ClipboardItem({'image/png':withBanner()})]);toast(tr('askCopied'))}
  catch(e){console.error('Image copy failed',e);
    try{await navigator.clipboard.writeText(prompt);toast(tr('askCopiedTxt'))}catch(e2){console.error('Text copy failed',e2);toast(tr('askFail'))}}
  setTimeout(()=>{const w=window.open('https://gemini.google.com/app','_blank');
    if(w)w.opener=null;else banner(tr('askPopup'),6000,'https://gemini.google.com/app')},1500)}
function banner(msg,ms=3000,link){const b=$('#banner');
  b.innerHTML=esc(msg)+(link?` <a href="${link}" target="_blank" rel="noopener">${tr('askOpen')}</a>`:'');
  b.className='show';clearTimeout(banner.t);banner.t=setTimeout(()=>b.className='',ms)}
$('#ask').onclick=askGemini;

/* ---------- Theme + language ---------- */
const setTheme=th=>{document.documentElement.dataset.theme=th;localStorage.bb_theme=th;
  $('#thBtn').textContent=th==='dark'?'☀️':'🌙';$('#thBtn').setAttribute('aria-label',tr(th==='dark'?'toL':'toD'));
  $('meta[name=theme-color]').content=th==='dark'?'#232b5c':'#1b2a6b'};
$('#thBtn').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
function applyLang(){document.documentElement.lang=lang;
  $$('[data-i]').forEach(e=>e.textContent=tr(e.dataset.i));$$('[data-ih]').forEach(e=>e.innerHTML=tr(e.dataset.ih));
  $('#lgBtn').textContent=lang==='en'?'हिं':'EN';$('#lgBtn').setAttribute('aria-label',tr('lgAria'));$('#setBtn').setAttribute('aria-label',tr('set'));
  setTheme(document.documentElement.dataset.theme||'light')}
$('#lgBtn').onclick=()=>{lang=lang==='en'?'hi':'en';localStorage.bb_lang=lang;applyLang();
  if(!$('#v-lib').hidden)renderDocs();
  else if(!$('#v-read').hidden){if($('#out .card')&&R.last)renderOut(R.last)}
  else setMode(M)};

/* ---------- Start ---------- */
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
navigator.storage?.persist?.();
applyLang();renderDocs();
if(!localStorage.bb_key)$('#dlg').showModal();
