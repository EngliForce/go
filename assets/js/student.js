'use strict';
// Classroom review codes are a UI gate, not security: the registry is public.
// For six-character mission codes, this permutation is one-to-one.
function classroomReviewCode(activityCode,kind='answers'){
  const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',raw=String(activityCode||'').trim().toUpperCase();
  let n=0;
  if(raw.length===6&&[...raw].every(c=>alphabet.includes(c))){
    for(const c of raw)n=n*32+alphabet.indexOf(c);
  }else{
    for(const c of raw)n=(Math.imul(n,31)+c.charCodeAt(0))&0x3fffffff;
  }
  n=(n^(n>>>15))&0x3fffffff;
  n=(Math.imul(n,0x165667b1)+0x19a53f71)&0x3fffffff;
  n=(n^(n>>>13))&0x3fffffff;
  n=(Math.imul(n,0x27d4eb2d)+0x13b28fc1)&0x3fffffff;
  n=(n^(n>>>16))&0x3fffffff;
  let code='';for(let i=0;i<6;i++){code=alphabet[n&31]+code;n>>>=5}
  return (kind==='score'?'S-':'A-')+code;
}
function reviewCodeNorm(value){return String(value||'').toUpperCase().replace(/[^A-Z0-9]/g,'')}
(async()=>{const main=$('#main');let a;try{a=(await reg()).find(x=>x.code===codeNorm(new URLSearchParams(location.search).get('code')));if(!a)throw Error('Activity not found.')}catch(e){main.replaceChildren(el('div','card',e.message+' Go back and enter a valid code.'));return}document.title=a.title+' | EngliForce GO';main.replaceChildren();const hero=el('section','hero');hero.append(el('div','eyebrow',`${a.year} · Mission ${a.mission} · ${a.topic} · ${a.skill}`),el('h1','',a.title),el('p','',a.instruction));main.append(hero);if(a.skill==='Listening'||a.skill==='Watching'){const card=el('section','card');card.append(el('h3','',a.skill==='Watching'?'Watch on the board':'Listen to your teacher'),el('p','muted','Your teacher will play the fragment. Read the questions first.'));main.append(card)}if(a.text){const card=el('section','card');card.append(el('h2','', 'Read'),el('div','reading',a.text));main.append(card)}const autoGraded=!!a.questions?.length;
const practice=autoGraded&&new URLSearchParams(location.search).get('mode')==='practice';
const stateKey='student:'+a.code+(a.revision?':v'+a.revision:'')+(practice?':practice':'');
if(autoGraded){
  const modeNotice=el('section','notice');
  modeNotice.append(el('strong','',practice?'Independent practice':'Classroom activity'),el('p','mini',practice?'Check your answers whenever you are ready.':'Finish all questions. Your teacher will give you a review code.'));
  main.append(modeNotice);
}const state=load(stateKey,{answers:{},draft:'',checks:{}});state.answers??={};state.checks??={};const persist=()=>save(stateKey,state);if(a.questions?.length){const card=el('section','card');const header=el('div','row spread');header.append(el('h2','','Questions'));const count=el('span','muted mini');header.append(count);const bar=el('div','progress');const fill=el('div');bar.append(fill);card.append(header,bar);const form=el('form');let fields=[];if(!practice&&!['locked','score','answers'].includes(state.review))state.review=null;
if(!practice&&state.review&&!a.questions.every((q,i)=>qComplete(q,state.answers[i])))state.review=null;
a.questions.forEach((q,i)=>{const field=el('fieldset','question');field.append(el('legend','',`${i+1}. ${q.prompt}`));const change=v=>{if(!practice&&state.review)return;state.answers[i]=v;persist();clearResult();update()};const type=qType(q);if(type==='open'){const input=el('input');input.type='text';input.placeholder='Type your answer';input.setAttribute('aria-label',`Answer ${i+1}`);input.value=state.answers[i]||'';input.addEventListener('input',()=>change(input.value));field.append(input)}else if(type==='order'){const selects=[];const current=()=>selects.map(x=>x.value);const sync=()=>{const v=current();selects.forEach((x,j)=>[...x.options].forEach(o=>o.disabled=!!o.value&&v.some((a,k)=>k!==j&&a===o.value)))};q.options.forEach((_,j)=>{const label=el('label','field');label.append(el('span','',`Position ${j+1}`));const select=el('select');selectOptions(select,[['','Choose an event'],...q.options.map(x=>[x,x])],state.answers[i]?.[j]||'');select.addEventListener('change',()=>{sync();change(current())});selects.push(select);label.append(select);field.append(label)});sync()}else{if(type==='multi')field.append(el('p','muted mini',`Choose ${q.answer.length} answers.`));q.options.forEach((o,j)=>{const label=el('label','option');const r=el('input');r.type=type==='multi'?'checkbox':'radio';r.name='q'+i;r.value=o;r.checked=type==='multi'?(state.answers[i]||[]).includes(o):state.answers[i]===o;r.addEventListener('change',()=>{if(type==='multi'){const picked=$$('input:checked',field).map(x=>x.value);if(picked.length>q.answer.length){r.checked=false;return}change(picked)}else change(o)});label.append(r,el('span','',o));field.append(label)})}const feedback=el('div','feedback');field.append(feedback);fields.push({field,feedback});form.append(field)});const result=el('div','notice ok');result.hidden=true;result.setAttribute('role','status');
const check=makeButton(practice?'Check answers':'Finish activity',()=>{},'');check.type='submit';
const reset=makeButton('Start again',()=>{
  if(!practice&&state.review&&state.review!=='answers')return;
  if(!confirm('Clear your answers and start a new attempt?'))return;
  state.answers={};state.review=null;persist();
  fields.forEach(({field})=>$$('input,select',field).forEach(r=>{
    if(r.type==='radio'||r.type==='checkbox')r.checked=false;else r.value='';
    if(r.tagName==='SELECT')[...r.options].forEach(o=>o.disabled=false);
  }));
  reviewInput.value='';message(reviewStatus,'');clearResult();update();
});
const buttons=el('div','row');buttons.append(check,reset);form.append(buttons,result);
const reviewPanel=el('div','notice');reviewPanel.hidden=true;reviewPanel.style.marginTop='16px';
const reviewHeading=el('h3','','Results are locked');
const reviewHelp=el('p','','Wait for your teacher to give you the review code.');
const reviewField=el('div','field'),reviewLabel=el('label','','Review code'),reviewInput=el('input');
reviewLabel.htmlFor='reviewCode';reviewInput.id='reviewCode';reviewInput.type='text';reviewInput.placeholder='Enter the code on the board';reviewInput.maxLength=20;reviewInput.autocomplete='off';reviewInput.autocapitalize='characters';reviewInput.spellcheck=false;
reviewInput.setAttribute('aria-describedby','reviewStatus');reviewField.append(reviewLabel,reviewInput);
const reviewStatus=el('div');reviewStatus.id='reviewStatus';reviewStatus.hidden=true;reviewStatus.setAttribute('role','status');
const unlock=makeButton('Unlock results',()=>{
  if(practice||!state.review||state.review==='answers')return;
  const entered=reviewCodeNorm(reviewInput.value);
  const score=reviewCodeNorm(classroomReviewCode(a.code,'score'));
  const answers=reviewCodeNorm(classroomReviewCode(a.code,'answers'));
  if(entered===answers)state.review='answers';
  else if(entered===score)state.review='score';
  else{message(reviewStatus,'That code is not correct. Check the code on the board.','error');return}
  persist();reviewInput.value='';message(reviewStatus,'');renderReview();result.scrollIntoView({block:'nearest',behavior:'smooth'});
},'');
reviewInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();unlock.click()}});
reviewInput.addEventListener('input',()=>{reviewInput.value=reviewInput.value.toUpperCase();message(reviewStatus,'')});
reviewPanel.append(reviewHeading,reviewHelp,reviewField,unlock,reviewStatus);form.append(reviewPanel);card.append(form);main.append(card);
function update(){
  const n=a.questions.filter((q,i)=>qComplete(q,state.answers[i])).length;
  count.textContent=`${n} / ${a.questions.length} answered`;fill.style.width=100*n/a.questions.length+'%';
  check.disabled=n!==a.questions.length;
  if(!practice)renderReview();
}
function clearResult(){result.hidden=true;fields.forEach(({field,feedback})=>{field.classList.remove('correct','wrong');feedback.textContent=''})}
function displayResults(showAnswers){
  clearResult();
  let score=0;a.questions.forEach((q,i)=>{
    const ok=qCorrect(q,state.answers[i]);score+=Number(ok);
    if(showAnswers){
      const {field,feedback}=fields[i];field.classList.toggle('correct',ok);field.classList.toggle('wrong',!ok);
      feedback.append(el('strong','',ok?'Correct!':'Not quite.'),el('div','', 'Correct answer: '+qKey(q)));
    }
  });
  const note=score===a.questions.length?'Excellent! All answers are correct.':showAnswers?(practice?'Review your answers and try again.':'Review your answers with your teacher.'):'Your score is available. The correct answers are still locked.';
  result.replaceChildren(el('div','score',`${score} / ${a.questions.length}`),el('div','',note));result.hidden=false;
}
function renderReview(){
  const locked=!!state.review;
  fields.forEach(({field})=>{field.disabled=locked;$$('input,select',field).forEach(r=>r.disabled=locked)});
  check.hidden=locked;reset.hidden=locked&&state.review!=='answers';
  reviewPanel.hidden=!locked||state.review==='answers';
  reviewHeading.textContent=state.review==='score'?'Score unlocked':'Results are locked';
  reviewHelp.textContent=state.review==='score'?'Enter the answer code when your teacher is ready.':'Assignment completed! Wait for your teacher to give you the review code.';
  if(state.review==='score')displayResults(false);
  else if(state.review==='answers')displayResults(true);
  else clearResult();
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!a.questions.every((q,i)=>qComplete(q,state.answers[i])))return;
  if(practice){displayResults(true);result.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  if(state.review)return;
  state.review='locked';persist();renderReview();
  reviewPanel.scrollIntoView({block:'nearest',behavior:'smooth'});
  reviewInput.focus();
});update()}

if(a.task){const card=el('section','card');card.append(el('h2','','Your task'),el('p','task',a.task));if(a.support){const details=el('details');details.append(el('summary','','Need help? Sentence starters'),el('p','',a.support));card.append(details)}if(a.skill==='Writing'){const field=el('div','field');const label=el('label','','Your text');label.htmlFor='draft';const ta=el('textarea');ta.id='draft';ta.placeholder='Start writing here…';ta.value=state.draft||'';const count=el('span','muted mini',wordCount(ta.value)+' words');ta.addEventListener('input',()=>{state.draft=ta.value;persist();count.textContent=wordCount(ta.value)+' words'});field.append(label,ta,count);card.append(field,makeButton('Copy my text',()=>copyText(ta.value,null)))}else{const d=el('details');d.append(el('summary','','Optional preparation notes'));const ta=el('textarea');ta.placeholder='Write key words, not a full script…';ta.value=state.draft||'';ta.addEventListener('input',()=>{state.draft=ta.value;persist()});d.append(ta);card.append(d)}card.append(el('h3','','Before you finish'));const status=el('div','notice ok');status.hidden=true;(a.checklist||[]).forEach((q,i)=>{const l=el('label','check');const c=el('input');c.type='checkbox';c.checked=!!state.checks[i];c.addEventListener('change',()=>{state.checks[i]=c.checked;persist();status.hidden=true});l.append(c,el('span','',q));card.append(l)});card.append(makeButton('Finish activity',()=>{const done=(a.checklist||[]).every((_,i)=>state.checks[i]);message(status,done?'Checklist complete! Show your work to your teacher.':'Check your work and complete the checklist.',done?'ok':'');status.scrollIntoView({block:'nearest'})},''),status,el('p','muted mini','Your work is saved on this browser only. Your teacher gives feedback; this task is not automatically graded.'));main.append(card)}main.append(el('p','muted mini','Material and questions: EngliForce.'))})();
