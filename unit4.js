/* Unit 4: isolated storage and page behaviour; existing units are independent. */
(() => {
'use strict';
const D=window.U4_DATA, $=id=>document.getElementById(id), kw=1e-14;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const levels={1:'Foundation',2:'Application',3:'Challenge'};
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
let storageWarning=false;
function warnStorage(){if(storageWarning)return;storageWarning=true;const p=document.createElement('p');p.className='storage-warning';p.textContent='Browser storage is unavailable or full. You can practise, but changes may not survive a reload.';document.querySelector('main').prepend(p);}
let S;
try{S=JSON.parse(localStorage.getItem('chem12-unit4-v1')||'{}');if(!S||typeof S!=='object')S={};}catch{S={};warnStorage();}
S={lessons:{},written:{},drafts:{},exposures:{},history:[],mistakes:{},notebook:'',session:null,...S};
function save(){try{localStorage.setItem('chem12-unit4-v1',JSON.stringify(S));}catch{warnStorage();}}
const byId=Object.fromEntries(D.mc.map(q=>[q.id,q]));
function weakX(C,K){return 2*K*C/(K+Math.sqrt(K*K+4*K*C));}
const systems={
 'weak-acid':{label:'Unknown weak acid HA + NaOH',titrant:'NaOH',acid:true,weak:true,K:10**-4.7},
 'weak-base':{label:'Unknown weak base B + HCl',titrant:'HCl',acid:false,weak:true,K:10**-4.8},
 'strong-acid':{label:'HCl + NaOH',titrant:'NaOH',acid:true,weak:false},
 'strong-base':{label:'NaOH + HCl',titrant:'HCl',acid:false,weak:false}
};
function titrationPH(type,ml){
 const s=systems[type], V=(25+ml)/1000, ct=.0025/V, titrant=.100*ml/1000/V;
 if(!s.weak){const d=s.acid?ct-titrant:titrant-ct;const root=Math.sqrt(d*d+4*kw);const h=d>=0?(d+root)/2:2*kw/(root-d);return -Math.log10(h);}
 // Charge balance includes water and both forms, avoiding discontinuities at equivalence.
 const ka=s.acid?s.K:kw/s.K;
 function residual(pH){const h=10**-pH,oh=kw/h;return s.acid?h+titrant-oh-ct*ka/(ka+h):h+ct*h/(ka+h)-oh-titrant;}
 let lo=-1,hi=15;for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(residual(mid)>0)lo=mid;else hi=mid;}return (lo+hi)/2;
}
function choose(pool,n,counts){return [...pool].sort((a,b)=>(counts[a.id]||0)-(counts[b.id]||0)||a.tie-b.tie).slice(0,Math.min(n,pool.length));}
function drawQuestions(pool,n,counts,balanced=false){
 const candidates=pool.map(q=>({...q,tie:Math.random()}));let picked=[];
 if(balanced)for(const topic of Object.keys(D.topics)){picked.push(...choose(candidates.filter(q=>q.topic===topic),2,counts));}
 if(balanced){
  while(picked.length<n){const remaining=candidates.filter(q=>!picked.some(p=>p.id===q.id));if(!remaining.length)break;const load=topic=>candidates.filter(q=>q.topic===topic).reduce((sum,q)=>sum+(counts[q.id]||0),0)+picked.filter(q=>q.topic===topic).length;remaining.sort((a,b)=>(counts[a.id]||0)-(counts[b.id]||0)||load(a.topic)-load(b.topic)||a.tie-b.tie);picked.push(remaining[0]);}
 }else picked.push(...choose(candidates.filter(q=>!picked.some(p=>p.id===q.id)),n-picked.length,counts));
 return shuffle(picked.slice(0,n)).map(q=>q.id);
}
window.U4Math={weakX,titrationPH,drawQuestions,systems};

// Navigation and study notes.
function closeMenu(){$('sidebar').classList.remove('open');$('shade').hidden=true;$('menu').setAttribute('aria-expanded','false');}
function route(){const target=location.hash.slice(1)||'overview';const id=document.querySelector('.view#'+CSS.escape(target))?target:'overview';document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!==id);document.querySelectorAll('.sidebar nav a').forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('active',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');});closeMenu();if(id==='progress')renderProgress();updateLessonCount();window.scrollTo(0,0);}
$('menu').onclick=()=>{const open=!$('sidebar').classList.contains('open');$('sidebar').classList.toggle('open',open);$('shade').hidden=!open;$('menu').setAttribute('aria-expanded',String(open));};$('shade').onclick=closeMenu;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});window.addEventListener('hashchange',route);
$('print').onclick=()=>{const current=document.querySelector('.view:not([hidden])');const closed=[...current.querySelectorAll('details:not([open])')];if(current.id==='guide')closed.forEach(d=>d.open=true);window.print();if(current.id==='guide')closed.forEach(d=>d.open=false);};
function updateLessonCount(){$('lesson-count').textContent=Object.values(S.lessons).filter(Boolean).length+'/12';}
function renderNotes(){const query=$('note-search').value.toLowerCase().trim();const rows=D.notes.map((n,i)=>({...n,i})).filter(n=>(n.title+n.body+n.example+n.trap).toLowerCase().includes(query));$('notes').innerHTML=rows.length?rows.map(n=>`<details class="lesson" ${query?'open':''}><summary><span>${esc(n.title)} ${S.lessons[n.i]?'✓':''}</span></summary><div class="lesson-body"><p class="source-tag">${esc(n.source)}</p>${n.body}<div class="worked"><h3>Worked example</h3><p>${esc(n.example)}</p></div><p class="trap"><b>Protect your marks:</b> ${esc(n.trap)}</p><h3>Check yourself</h3><p>${esc(n.check)}</p><details><summary>Reveal the reasoning</summary><p>${esc(n.answer)}</p></details><label class="check-reviewed"><input type="checkbox" data-lesson="${n.i}" ${S.lessons[n.i]?'checked':''}>I can explain this lesson without looking.</label></div></details>`).join(''):'<p class="card">No matching lessons. Try a broader term.</p>';}
$('note-search').oninput=renderNotes;$('notes').onchange=e=>{if(!e.target.matches('[data-lesson]'))return;S.lessons[e.target.dataset.lesson]=e.target.checked;save();updateLessonCount();};
for(const id of ['mc-topic','written-topic'])for(const [key,name] of Object.entries(D.topics))$(id).add(new Option(name,key));

// Embedded graphs: the same accessible widget appears inside questions and in the lab.
let graphCounter=0;
function mountGraph(host,type,lab=false){
 const ions=type==='ions',s=systems[type];const id='g4-'+(++graphCounter);let value=ions?1:12.5;
 host.innerHTML=`<div class="graph-widget"><p>${ions?'Ion relation at 25 °C · linear axes; each axis unit = 10⁻⁷ mol/L':`25.00 mL initial solution; 0.1000 M ${esc(s.titrant)} added · 25 °C · monoprotic model`}</p><div class="plot"></div><div class="graph-readout" aria-live="polite"></div><label for="${id}">${ions?'[H₃O⁺] (×10⁻⁷ M)':'Volume added (mL)'}<input id="${id}" type="range" min="${ions?.1:0}" max="${ions?10:50}" step="${ions?.1:.1}" value="${value}"></label>${lab&&!ions?'<div class="graph-controls"><button data-v="0" class="secondary">Initial</button><button data-v="12.5" class="secondary">Half-equivalence</button><button data-v="25" class="secondary">Equivalence</button><button data-v="35" class="secondary">After equivalence</button></div>':''}<p class="small muted">${ions?'Tap the curve area or move the slider. Neither ion concentration reaches zero.':'Tap the plot or use the slider. Read the steep change near equivalence; curve coordinates update instantly.'}</p></div>`;
 const plot=host.querySelector('.plot'),readout=host.querySelector('.graph-readout'),slider=host.querySelector('input');
 const width=640,height=360,left=58,right=610,top=28,bottom=308,maxX=ions?10:50,maxY=ions?10:14;
 const X=x=>left+x/maxX*(right-left),Y=y=>bottom-y/maxY*(bottom-top);
 const points=[];if(ions){for(let x=.1;x<=10.001;x+=.025)points.push([x,1/x]);}else{for(let x=0;x<=50.001;x+=.25)points.push([x,titrationPH(type,x)]);for(const dx of [-.1,-.05,-.01,-.005,0,.005,.01,.05,.1])points.push([25+dx,titrationPH(type,25+dx)]);points.sort((a,b)=>a[0]-b[0]);}
 const ticksX=ions?[0,2,4,6,8,10]:[0,10,20,30,40,50],ticksY=ions?[0,2,4,6,8,10]:[0,2,4,6,8,10,12,14];
 const grid=ticksY.map(v=>`<path d="M${left} ${Y(v)}H${right}" stroke="#dce4ef"/><text x="${left-12}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('')+ticksX.map(v=>`<path d="M${X(v)} ${top}V${bottom}" stroke="#e6ecf4"/><text x="${X(v)}" y="${bottom+23}" text-anchor="middle">${v}</text>`).join('');
 const title=ions?'Hydroxide versus hydronium concentration':`pH versus volume of ${s.titrant} added`;
 plot.innerHTML=`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}" aria-describedby="${id}-description"><title>${title}</title><desc id="${id}-description">${ions?'Inverse curve: hydroxide times hydronium equals 1.0 times 10 to the power minus 14.':'Interactive curve from 0 to 50 mL. Use the slider to read pH at each volume. A data table below provides key coordinates.'}</desc>${grid}<path d="M${left} ${top}V${bottom}H${right}" fill="none" stroke="#64738d"/><text x="${left}" y="16">${ions?'[OH⁻] (×10⁻⁷ M)':'pH'}</text><text x="334" y="350" text-anchor="middle">${ions?'[H₃O⁺] (×10⁻⁷ M)':`Volume of ${s.titrant} added (mL)`}</text>${!ions?`<path d="M${left} ${Y(7)}H${right}" stroke="#b18543" stroke-dasharray="5 5"/>`:''}<polyline fill="none" stroke="#6252ba" stroke-width="3" points="${points.map(([x,y])=>`${X(x)},${Y(y)}`).join(' ')}"/><line class="cursor" y1="${top}" y2="${bottom}" stroke="#167b62" stroke-dasharray="4 3"/><circle class="point" r="6" fill="#167b62" stroke="white" stroke-width="2"/></svg>`;
 const svg=plot.firstElementChild,cursor=svg.querySelector('.cursor'),point=svg.querySelector('.point');
 function draw(){value=+slider.value;const y=ions?1/value:titrationPH(type,value);cursor.setAttribute('x1',X(value));cursor.setAttribute('x2',X(value));point.setAttribute('cx',X(value));point.setAttribute('cy',Y(y));readout.innerHTML=ions?`<span>[H₃O⁺] <b>${(value*1e-7).toExponential(2)} M</b></span><span>[OH⁻] <b>${(y*1e-7).toExponential(2)} M</b></span>`:`<span>Added <b>${value.toFixed(2)} mL</b></span><span>pH <b>${y.toFixed(2)}</b></span>`;}
 slider.oninput=draw;svg.onclick=e=>{const matrix=svg.getScreenCTM();if(!matrix)return;const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());slider.value=Math.max(ions?.1:0,Math.min(maxX,(pt.x-left)/(right-left)*maxX));draw();};host.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{slider.value=b.dataset.v;draw();});
 const sample=ions?[.1,.5,1,2,5,10]:[0,5,10,12.5,20,24.9,25,25.1,30,40,50];
 const detail=document.createElement('details');detail.innerHTML=`<summary>Accessible graph data</summary><div class="table-scroll"><table><thead><tr><th>${ions?'[H₃O⁺] (M)':'Added volume (mL)'}</th><th>${ions?'[OH⁻] (M)':'pH'}</th></tr></thead><tbody>${sample.map(x=>`<tr><td>${ions?(x*1e-7).toExponential(2):x.toFixed(2)}</td><td>${ions?(1e-7/x).toExponential(2):titrationPH(type,x).toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`;host.querySelector('.graph-widget').append(detail);draw();
}
function renderLab(){const type=$('graph-system').value;mountGraph($('graph-lab'),type,true);const expl={
 'weak-acid':'Model HA: C₀=0.1000 M, Ka=10⁻⁴·⁷⁰≈2.0×10⁻⁵. At 12.50 mL, pH≈4.70=pKa. Equivalence at 25.00 mL is basic (pH≈8.70) because A⁻ hydrolyses. Phenolphthalein (8.2–10.0) is suitable.',
 'weak-base':'Model B: C₀=0.1000 M, Kb=10⁻⁴·⁸⁰≈1.6×10⁻⁵. At 12.50 mL, pH≈9.20, so pOH≈4.80=pKb. Equivalence at 25.00 mL is acidic (pH≈5.25) because BH⁺ hydrolyses. Bromocresol green (3.8–5.4) is suitable.',
 'strong-acid':'0.1000 M HCl is titrated with 0.1000 M NaOH. Before equivalence calculate excess acid; after it calculate excess base. Equivalence is at 25.00 mL and pH 7.00. There is no weak-acid buffer region.',
 'strong-base':'0.1000 M NaOH is titrated with 0.1000 M HCl. The curve falls because acid is added. Before equivalence OH⁻ remains; after it H₃O⁺ is in excess. Equivalence is at 25.00 mL and pH 7.00.',
 ions:'The product [H₃O⁺][OH⁻] stays 1.0×10⁻¹⁴ at 25 °C. Doubling one concentration halves the other. These are linear axes, so the relationship is curved; on log–log axes it would be a straight line with slope −1.'};$('graph-explanation').textContent=expl[type];}
$('graph-system').onchange=renderLab;

// Rotating multiple choice with immutable first checked responses.
let pendingStart=null,submitPending=false;
function requestStart(mode,ids=null){if(S.session&&!S.session.finished){pendingStart={mode,ids};$('start-confirm').hidden=false;return;}start(mode,ids);}
$('start-practice').onclick=()=>requestStart('practice');$('start-mock').onclick=()=>requestStart('mock');$('replace-set').onclick=()=>{if(pendingStart)start(pendingStart.mode,pendingStart.ids);};$('keep-set').onclick=()=>{pendingStart=null;$('start-confirm').hidden=true;};
function start(mode,forced=null){let ids=forced;
 if(!ids){const topic=$('mc-topic').value,level=$('mc-level').value;const pool=mode==='mock'?D.mc:D.mc.filter(q=>(topic==='all'||q.topic===topic)&&(level==='all'||q.level===+level));ids=drawQuestions(pool,mode==='mock'?20:10,S.exposures,mode==='mock');}
 if(!ids.length){$('quiz').innerHTML='<p class="card">No questions match this selection.</p>';return;}
 ids.forEach(id=>S.exposures[id]=(S.exposures[id]||0)+1);
 S.session={mode,ids,orders:ids.map(id=>shuffle([0,1,2,3])),answers:ids.map(()=>null),checked:ids.map(()=>false),at:0,finished:false,started:Date.now()};save();pendingStart=null;submitPending=false;$('start-confirm').hidden=true;renderQuiz();$('quiz').scrollIntoView({behavior:'instant',block:'start'});
}
function recordQuestion(id,correct){if(correct)delete S.mistakes[id];else S.mistakes[id]=true;}
function finish(){const a=S.session;if(!a||a.finished)return;a.finished=true;a.finishedAt=Date.now();const results=a.ids.map((id,i)=>({id,correct:a.answers[i]===byId[id].correct}));results.forEach(r=>recordQuestion(r.id,r.correct));S.history.unshift({when:a.finishedAt,mode:a.mode,results});S.history=S.history.slice(0,30);submitPending=false;save();renderQuiz();}
function renderQuiz(){const a=S.session;if(!a){$('quiz').innerHTML='<div class="card"><h2>Ready when you are.</h2><p>Choose a topic and difficulty for targeted practice, or start a balanced mock. Graph questions come with their own interactive plots.</p></div>';return;}
 if(!a.ids.every(id=>byId[id])){S.session=null;save();renderQuiz();return;}
 const at=a.at,q=byId[a.ids[at]],locked=a.finished||(a.mode==='practice'&&a.checked[at]);
 const score=a.ids.reduce((n,id,i)=>n+(a.answers[i]===byId[id].correct),0),done=a.answers.filter(x=>x!==null).length;
 const results=a.finished?`<div class="card"><p class="eyebrow">SET COMPLETE</p><div class="score">${score} / ${a.ids.length}</div><p>${Math.round(score/a.ids.length*100)}% · Review the explanations below, then revisit any weak topics.</p>${topicScores(a)}<div class="actions"><button class="primary" id="retry-set">Retry missed questions</button><a class="button secondary" href="#progress">See progress</a></div><p id="retry-message" role="status"></p></div>`:'';
 const nav=`<div class="quiz-dots" aria-label="Question navigation">${a.ids.map((id,i)=>`<button data-jump="${i}" class="${i===at?'current ':''}${a.answers[i]!==null?'answered ':''}${a.finished?(a.answers[i]===byId[id].correct?'right':'wrong'):''}" aria-label="Question ${i+1}${a.answers[i]===null?', unanswered':', answered'}" ${i===at?'aria-current="step"':''}>${i+1}</button>`).join('')}</div>`;
 const feedback=locked?`<div class="feedback ${a.answers[at]===q.correct?'good':'bad'}"><b>${a.answers[at]===q.correct?'Correct.':a.answers[at]===null?'Unanswered.':'Not quite.'}</b><p><b>Answer:</b> ${esc(q.options[q.correct])}</p><p>${esc(q.why)}</p><a href="#guide">Review the notes →</a></div>`:'';
 $('quiz').innerHTML=results+`<article class="card"><div class="quiz-head"><h2>${a.mode==='mock'?'Mixed mock':'Focused practice'}</h2><span class="muted small" id="answered-count">${done}/${a.ids.length} answered</span></div>${nav}<span class="badge">${esc(D.topics[q.topic])}</span><span class="badge ${levels[q.level].toLowerCase()}">${levels[q.level]}</span><p class="small muted">Question ${at+1} of ${a.ids.length}</p><h3 class="question-text">${esc(q.q)}</h3>${q.graph?'<div id="question-graph"></div>':''}<fieldset class="options"><legend>Choose one answer</legend>${a.orders[at].map((oi,j)=>`<label class="option ${a.answers[at]===oi?'selected ':''}${locked&&oi===q.correct?'correct ':''}${locked&&a.answers[at]===oi&&oi!==q.correct?'incorrect':''}"><input type="radio" name="mc-answer" value="${oi}" ${a.answers[at]===oi?'checked':''} ${locked?'disabled':''}><span><b>${String.fromCharCode(65+j)}.</b> ${esc(q.options[oi])}${locked&&oi===q.correct?' ✓':''}</span></label>`).join('')}</fieldset><p id="answer-status" role="status"></p>${feedback}<div class="quiz-actions"><div><button class="secondary" id="quiz-prev" ${at===0?'disabled':''}>← Previous</button><button class="secondary" id="quiz-next" ${at===a.ids.length-1?'disabled':''}>Next →</button></div>${!a.finished&&a.mode==='practice'&&!locked?'<button class="primary" id="check-answer">Check answer</button>':''}${!a.finished?`<button class="${a.mode==='mock'?'primary':'secondary'}" id="submit-quiz">${a.mode==='mock'?'Submit mock':'Finish & score set'}</button>`:''}</div>${submitPending?`<div class="feedback"><p>${a.ids.length-done} unanswered question(s) will count as incorrect. Submit anyway?</p><button class="primary" id="confirm-submit">Submit incomplete set</button> <button class="secondary" id="cancel-submit">Keep working</button></div>`:''}</article>`;
 if(q.graph)mountGraph($('question-graph'),q.graph);
 $('quiz').querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{a.at=+b.dataset.jump;save();renderQuiz();});
 $('quiz').querySelectorAll('input[name=mc-answer]').forEach(input=>input.onchange=()=>{a.answers[at]=+input.value;save();$('answered-count').textContent=a.answers.filter(v=>v!==null).length+'/'+a.ids.length+' answered';const dot=$('quiz').querySelector('[data-jump="'+at+'"]');if(dot){dot.classList.add('answered');dot.setAttribute('aria-label','Question '+(at+1)+', answered');}$('quiz').querySelectorAll('.option').forEach(label=>label.classList.toggle('selected',label.querySelector('input').checked));});
 $('quiz-prev').onclick=()=>{a.at--;save();renderQuiz();};$('quiz-next').onclick=()=>{a.at++;save();renderQuiz();};
 if($('check-answer'))$('check-answer').onclick=()=>{if(a.answers[at]===null){$('answer-status').textContent='Choose an answer first.';return;}a.checked[at]=true;recordQuestion(q.id,a.answers[at]===q.correct);save();renderQuiz();};
 if($('submit-quiz'))$('submit-quiz').onclick=()=>{if(a.answers.some(v=>v===null)){submitPending=true;renderQuiz();}else finish();};
 if($('confirm-submit'))$('confirm-submit').onclick=finish;if($('cancel-submit'))$('cancel-submit').onclick=()=>{submitPending=false;renderQuiz();};
 if($('retry-set'))$('retry-set').onclick=()=>{const ids=a.ids.filter((id,i)=>a.answers[i]!==byId[id].correct);if(ids.length)requestStart('practice',shuffle(ids));else $('retry-message').textContent='No missed questions in this set. Try a new challenge set.';};
}
function topicScores(a){return '<div>'+Object.entries(D.topics).map(([topic,name])=>{const indexes=a.ids.map((id,i)=>byId[id].topic===topic?i:-1).filter(i=>i>=0);if(!indexes.length)return '';const n=indexes.filter(i=>a.answers[i]===byId[a.ids[i]].correct).length;return `<div class="progress-row"><span>${esc(name)}</span><progress max="${indexes.length}" value="${n}" aria-label="${esc(name)} score"></progress><b>${n}/${indexes.length}</b></div>`;}).join('')+'</div>';}

// Written practice: drafts persist; marking is explicit self-assessment.
let writtenMock=null;
function renderWritten(){const mode=$('written-mode').value,topic=$('written-topic').value;let rows=writtenMock?writtenMock.map(id=>D.written.find(q=>q.id===id)):D.written.filter(q=>(mode==='all'||q.priority)&&(topic==='all'||q.topic===topic));$('written-status').textContent=writtenMock?`Written mock · 5 questions · ${rows.reduce((n,q)=>n+q.marks.reduce((a,b)=>a+b,0),0)} marks. Complete before revealing solutions.`:`${rows.length} question(s) shown.`;
 $('written-list').innerHTML=rows.map(q=>`<article class="card written-item" id="written-${q.id}"><span class="badge">${esc(D.topics[q.topic])}</span><span class="badge">${q.marks.reduce((a,b)=>a+b,0)} marks</span>${q.priority?'<span class="badge foundation">Priority review</span>':''}<h2>${esc(q.title)}</h2><p class="question-text">${esc(q.q)}</p>${q.graph?`<div data-written-graph="${q.graph}"></div>`:''}<label for="draft-${q.id}">Your working<textarea id="draft-${q.id}" data-draft="${q.id}" rows="4" placeholder="Write equations, substitutions, units and reasoning…">${esc(S.drafts[q.id]||'')}</textarea></label><details><summary>Worked solution & ${q.marks.reduce((a,b)=>a+b,0)}-mark guide</summary><ol class="rubric">${q.steps.map((step,i)=>`<li><b>${q.marks[i]} ${q.marks[i]===1?'mark':'marks'}</b><span>${esc(step)}</span></li>`).join('')}</ol><p class="muted small">Allow equivalent valid methods and sensible rounding. This is a practice mark guide, not the teacher’s official rubric.</p></details><div class="self-check"><label><input type="checkbox" data-mastered="${q.id}" ${S.written[q.id]?'checked':''}>I solved this independently and checked my reasoning.</label></div></article>`).join('')||'<p class="card">No priority problem in that topic. Select all 24 problems to see the extra practice.</p>';
 $('written-list').querySelectorAll('[data-written-graph]').forEach(el=>mountGraph(el,el.dataset.writtenGraph));
}
$('written-mode').onchange=$('written-topic').onchange=()=>{writtenMock=null;renderWritten();};$('written-all').onclick=()=>{writtenMock=null;renderWritten();};
$('written-mock').onclick=()=>{const groups=[['basics','strength','constants'],['ph'],['salts'],['titration'],['curves']];writtenMock=groups.map(topics=>shuffle(D.written.filter(q=>topics.includes(q.topic)))[0].id);renderWritten();};
$('written-list').oninput=e=>{if(e.target.dataset.draft){S.drafts[e.target.dataset.draft]=e.target.value;save();}};
$('written-list').onchange=e=>{if(e.target.dataset.mastered){S.written[e.target.dataset.mastered]=e.target.checked;save();}};

// ICE trainer.
const iceCases=[
 {title:'Acetic acid · approximation works',species:'CH₃COOH',conjugate:'CH₃COO⁻',C:.2,K:1.8e-5,base:false},
 {title:'Ammonia · weak base',species:'NH₃',conjugate:'NH₄⁺',C:.15,K:1e-14/5.6e-10,base:true},
 {title:'Ammonium nitrate · acidic salt',species:'NH₄⁺',conjugate:'NH₃',C:.3,K:5.6e-10,base:false},
 {title:'Sodium acetate · basic salt',species:'CH₃COO⁻',conjugate:'CH₃COOH',C:.1,K:1e-14/1.8e-5,base:true},
 {title:'Unknown HA · quadratic required',species:'HA',conjugate:'A⁻',C:.01,K:.001,base:false},
 {title:'Unknown base · quadratic required',species:'B',conjugate:'BH⁺',C:.02,K:.002,base:true}
];
iceCases.forEach((q,i)=>$('ice-case').add(new Option(q.title,i)));
function currentICE(){return iceCases[+$('ice-case').value];}
function setICE(){const q=currentICE();$('ice-species').textContent=q.species;$('ice-conjugate').textContent=q.conjugate;$('ice-ion').textContent=q.base?'OH⁻':'H₃O⁺';$('ice-c').textContent=q.C.toFixed(3);$('ice-e').textContent=q.C.toFixed(3)+' − x';$('ice-expression').textContent=`${q.base?'Kb':'Ka'} = x² / (${q.C.toFixed(3)} − x)`;$('ice-prompt').innerHTML=`<p class="equation">${esc(q.species)} + H₂O ⇌ ${esc(q.conjugate)} + ${q.base?'OH⁻':'H₃O⁺'}</p><p>C = ${q.C.toFixed(3)} M · ${q.base?'Kb':'Ka'} = ${q.K.toExponential(3)}. Find x, pH and whether the square-root approximation is valid.</p>`;for(const id of ['ice-x','ice-ph','ice-valid'])$(id).value='';$('ice-feedback').textContent='';$('ice-solution').hidden=true;}
function iceSolution(){const q=currentICE(),approx=Math.sqrt(q.K*q.C),percent=100*approx/q.C,exact=weakX(q.C,q.K),valid=percent<=5,pH=q.base?14+Math.log10(exact):-Math.log10(exact);$('ice-solution').innerHTML=`<div class="worked"><h3>Worked solution</h3><ol class="spaced"><li>Try x≈√(KC)=${approx.toExponential(4)} M.</li><li>100x/C=${percent.toFixed(2)}%. ${valid?'This is at most 5%, so the approximation is acceptable.':'This exceeds 5%; solve the quadratic.'}</li><li>Exact quadratic: x²+Kx−KC=0 → x=${exact.toExponential(4)} M.</li><li>${q.base?'pOH':'pH'}=−log x=${(-Math.log10(exact)).toFixed(4)}. ${q.base?'pH=14−pOH.':''} Final pH≈<b>${pH.toFixed(2)}</b>.</li><li>Exact percent ionization or hydrolysis: ${(100*exact/q.C).toPrecision(3)}%.</li></ol><p class="small">If the 5% approximation is valid, small differences between the approximate and quadratic pH are expected.</p></div>`;$('ice-solution').hidden=false;}
$('ice-case').onchange=setICE;$('ice-reveal').onclick=iceSolution;$('ice-check').onclick=()=>{const q=currentICE(),enteredX=Number($('ice-x').value.trim()),enteredPH=Number($('ice-ph').value),choice=$('ice-valid').value;if(!$('ice-x').value.trim()||!$('ice-ph').value.trim()||!Number.isFinite(enteredX)||enteredX<=0||!Number.isFinite(enteredPH)||!choice){$('ice-feedback').textContent='Enter a positive x (such as 1.9e-3), a numerical pH, and an approximation decision.';return;}const exact=weakX(q.C,q.K),approx=Math.sqrt(q.K*q.C),valid=100*approx/q.C<=5;const near=x=>Math.abs(enteredX-x)/x<.025;const ph=x=>q.base?14+Math.log10(x):-Math.log10(x);const xOK=near(exact)||(valid&&near(approx));const phOK=Math.abs(enteredPH-ph(exact))<=.025||(valid&&Math.abs(enteredPH-ph(approx))<=.025);const choiceOK=choice===(valid?'yes':'no');$('ice-feedback').textContent=`${xOK?'✓ x is correct.':'Recheck x: use the correct K and equilibrium denominator.'} ${phOK?'✓ pH is correct.':q.base?'Recheck pH: −log[OH⁻] gives pOH, then subtract from 14.':'Recheck pH: use −log[H₃O⁺], not −log the initial weak-acid concentration.'} ${choiceOK?'✓ Approximation decision is correct.':'Recheck the 5% test using 100√(KC)/C.'}`;};

// References, source transparency and learning progress.
const kaRows=[['H₂C₂O₄','HC₂O₄⁻','5.9×10⁻²'],['HSO₄⁻','SO₄²⁻','1.2×10⁻²'],['H₃PO₄','H₂PO₄⁻','7.5×10⁻³'],['HNO₂','NO₂⁻','4.6×10⁻⁴'],['HF','F⁻','3.5×10⁻⁴'],['HC₂O₄⁻','C₂O₄²⁻','6.4×10⁻⁵'],['CH₃COOH','CH₃COO⁻','1.8×10⁻⁵'],['H₂CO₃','HCO₃⁻','4.3×10⁻⁷'],['HSO₃⁻','SO₃²⁻','1.0×10⁻⁷'],['H₂S','HS⁻','9.1×10⁻⁸'],['H₂PO₄⁻','HPO₄²⁻','6.2×10⁻⁸'],['NH₄⁺','NH₃','5.6×10⁻¹⁰'],['HCN','CN⁻','4.9×10⁻¹⁰'],['HCO₃⁻','CO₃²⁻','5.6×10⁻¹¹'],['HPO₄²⁻','PO₄³⁻','2.2×10⁻¹³']];
$('ka-table').innerHTML=kaRows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('');
$('source-list').innerHTML=D.sources.map(s=>`<article class="card"><h2>${esc(s.name)}</h2><p class="source-tag">${s.pages} PDF page${s.pages===1?'':'s'}</p><p>${esc(s.map)}</p></article>`).join('');
function renderProgress(){const attempts=S.history.flatMap(h=>h.results),missed=Object.keys(S.mistakes).filter(id=>byId[id]);$('progress-content').innerHTML=`<div class="stats"><article><b>${Object.values(S.lessons).filter(Boolean).length}/12</b><span>Lessons reviewed</span></article><article><b>${Object.values(S.written).filter(Boolean).length}/24</b><span>Written problems checked</span></article><article><b>${S.history.length}</b><span>Completed MC sets</span></article></div><article class="card"><h2>Performance by topic</h2><p class="small muted">Based on your last 30 completed sets. Unanswered questions in submitted sets count as incorrect.</p>${Object.entries(D.topics).map(([key,name])=>{const rows=attempts.filter(r=>byId[r.id]?.topic===key),correct=rows.filter(r=>r.correct).length;return `<div class="progress-row"><span>${esc(name)}</span><progress max="${rows.length||1}" value="${correct}" aria-label="${esc(name)} accuracy"></progress><b>${rows.length?Math.round(correct/rows.length*100)+'%':'Not tried'}</b></div>`;}).join('')}</article><article class="card"><h2>${missed.length} question${missed.length===1?'':'s'} to revisit</h2><p>Checked mistakes stay here until you answer them correctly. Write why the wrong choice was tempting before retrying.</p><button class="primary" id="retry-mistakes" ${missed.length?'':'disabled'}>Practise missed questions</button></article><article class="card"><h2>Recent sets</h2>${S.history.length?S.history.slice(0,8).map(h=>`<p>${new Date(h.when).toLocaleDateString()} · ${h.mode==='mock'?'Mock':'Practice'} · <b>${h.results.filter(r=>r.correct).length}/${h.results.length}</b></p>`).join(''):'<p>No completed sets yet. Start with a focused practice set.</p>'}</article>`;$('retry-mistakes').onclick=()=>{location.hash='practice';requestStart('practice',shuffle(missed));};}
$('notebook').value=S.notebook;$('notebook').oninput=()=>{S.notebook=$('notebook').value;save();$('save-status').textContent=storageWarning?'Storage unavailable; keep a separate copy of your notes.':'Saved on this browser.';};
renderNotes();renderQuiz();renderWritten();renderLab();setICE();route();
})();
