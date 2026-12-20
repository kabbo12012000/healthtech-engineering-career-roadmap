const K='healthtech-roadmap-v1';
let storageReadFailed=false,storageDataWasSanitized=false;
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const validEvidenceUrl=value=>{
  if(value==='')return true;
  if(typeof value!=='string'||value.length>2000)return false;
  try{const parsed=new URL(value);return ['http:','https:'].includes(parsed.protocol)&&!parsed.username&&!parsed.password}
  catch(error){return false}
};
const evidenceCriterionIds=()=>Object.values(projectEvidenceCriteria).flatMap(group=>group.items.map(item=>item.id));
function normalizeProjectEvidence(value){
  if(!isRecord(value)||Object.keys(value).some(key=>!['status','summary','links','criteria'].includes(key)))throw new Error('Project evidence record is invalid.');
  const links=value.links===undefined?{}:value.links;
  const criteria=value.criteria===undefined?{}:value.criteria;
  const linkKeys=['github','demo','documentation','screenshots'];
  if(!isRecord(links)||Object.keys(links).some(key=>!linkKeys.includes(key))||
    linkKeys.some(key=>links[key]!==undefined&&!validEvidenceUrl(links[key])))throw new Error('Project evidence contains an invalid URL.');
  if(!isRecord(criteria)||Object.keys(criteria).some(key=>!evidenceCriterionIds().includes(key))||
    Object.values(criteria).some(checked=>typeof checked!=='boolean'))throw new Error('Project evidence checklist is invalid.');
  const status=value.status===undefined?'Not Started':value.status;
  const summary=value.summary===undefined?'':value.summary;
  if(!evidenceStatuses.includes(status)||typeof summary!=='string'||summary.length>2000)throw new Error('Project evidence status or summary is invalid.');
  const normalized={
    status,summary,
    links:Object.fromEntries(linkKeys.map(key=>[key,links[key]||''])),
    criteria:Object.fromEntries(evidenceCriterionIds().map(id=>[id,criteria[id]===true]))
  };
  const hasEvidence=Object.values(normalized.criteria).some(Boolean)||Object.values(normalized.links).some(Boolean)||Boolean(normalized.summary.trim());
  const requiredCriteria=Object.values(projectEvidenceCriteria).flatMap(group=>group.items.filter(item=>item.required));
  if(status==='Verified'&&!hasEvidence)throw new Error('Project evidence must be recorded before it can be marked Verified.');
  if(status==='Completed'&&requiredCriteria.some(item=>!normalized.criteria[item.id]))throw new Error('All required project evidence criteria must be checked before completion.');
  return normalized;
}
function normalizeWeeklyReviews(value){
  if(value===undefined)return{};
  if(!isRecord(value))throw new Error('Weekly reviews are invalid.');
  const fields=['learned','difficult','built','improve'];
  const clean={};
  for(const [week,review] of Object.entries(value)){
    if(!/^(?:[1-9]|10)$/.test(week)||!isRecord(review)||
      Object.keys(review).some(key=>!fields.includes(key)&&key!=='updatedAt')||
      fields.some(key=>review[key]!==undefined&&(typeof review[key]!=='string'||review[key].length>2000))||
      (review.updatedAt!==undefined&&(typeof review.updatedAt!=='string'||!Number.isFinite(Date.parse(review.updatedAt)))))throw new Error('A weekly reflection is invalid.');
    clean[week]={...Object.fromEntries(fields.map(key=>[key,review[key]||''])),...(review.updatedAt?{updatedAt:review.updatedAt}:{})};
  }
  return clean;
}
function normalizeActivity(value){
  if(value===undefined)return[];
  if(!Array.isArray(value)||value.length>300)throw new Error('Learning activity is invalid.');
  const types=['task-completed','task-reopened','deferred','skipped','revisited','project-progress','project-milestone-completed','project-milestone-reopened','technology-status','assessment','week-completed','evidence'];
  const unique=new Map();
  for(const event of value){
    if(!isRecord(event)||Object.keys(event).some(key=>!['at','week','type','ref','label','detail','status'].includes(key))||
      typeof event.at!=='string'||!Number.isFinite(Date.parse(event.at))||!Number.isInteger(event.week)||event.week<1||event.week>10||
      !types.includes(event.type)||typeof event.ref!=='string'||event.ref.length>80||
      typeof event.label!=='string'||event.label.length>200||typeof event.detail!=='string'||event.detail.length>300||
      (event.status!==undefined&&(!LEARNING_STATUSES.includes(event.status)||event.type!=='technology-status')))throw new Error('Learning activity contains invalid data.');
    const clean={at:event.at,week:event.week,type:event.type==='project-progress'?'evidence':event.type,ref:event.ref,label:event.label,detail:event.detail};
    if(event.status!==undefined)clean.status=event.status;
    unique.set(JSON.stringify(clean),clean);
  }
  return [...unique.values()].slice(-300);
}
const S=(()=>{
  try{
    const stored=localStorage.getItem(K);
    if(stored===null)return{checks:{},tech:{},interview:{}};
    const parsed=JSON.parse(stored);
    if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)){storageReadFailed=true;return{checks:{},tech:{},interview:{}}}
    return parsed;
  }catch(error){storageReadFailed=true;return{checks:{},tech:{},interview:{}}}
})(),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LANGUAGE_TRACK_IDS=['german-a1-foundation','german-a1-daily','german-a2-workplace','german-b1-professional'];
const LEARNING_STATUSES=['Not Started','Learning','Practiced','Needs Revision','Completed'];
const stateMapRules={
  checks:value=>typeof value==='boolean',
  tech:value=>LEARNING_STATUSES.includes(value),
  interview:value=>typeof value==='boolean',
  deferred:value=>Number.isInteger(value)&&value>=1&&value<=10,
  skipped:value=>typeof value==='string'&&value.length<=500&&!value.includes('<'),
  scores:value=>Number.isInteger(value)&&value>=0&&value<=5,
  rubric:value=>typeof value==='string'?value.length<=2000:Number.isInteger(value)&&value>=0&&value<=5,
  taskLabels:value=>typeof value==='string'&&value.length<=300&&!value.includes('<'),
  taskWeeks:value=>Number.isInteger(value)&&value>=1&&value<=10
};
for(const [name,isValid] of Object.entries(stateMapRules)){
  if(S[name]===undefined){S[name]={};continue}
  if(!S[name]||typeof S[name]!=='object'||Array.isArray(S[name])){S[name]={};storageDataWasSanitized=true;continue}
  for(const [key,value] of Object.entries(S[name])){
    if(!/^[A-Za-z0-9_-]{1,64}$/.test(key)||['__proto__','constructor','prototype'].includes(key)||!isValid(value)){
      delete S[name][key];storageDataWasSanitized=true;
    }
  }
}
if(S.notes===undefined)S.notes={};
else if(!S.notes||typeof S.notes!=='object'||Array.isArray(S.notes)){S.notes={};storageDataWasSanitized=true}
for(const [key,note] of Object.entries(S.notes)){
  const technology=key.startsWith('tech:')&&curriculum.technologies.some(item=>`tech:${item.id}`===key);
  const project=key.startsWith('project:')&&curriculum.projects.some(item=>`project:${item.id}`===key);
  const match=key.match(/^week:(\d+):(objective|exercise):(\d+)$/);
  const week=match&&curriculum.weeks.find(item=>item.n===Number(match[1]));
  const validWeekNote=week&&Number(match[3])<(match[2]==='objective'?week.objectives.length:week.exercises.length);
  if((!technology&&!project&&!validWeekNote)||typeof note!=='string'||note.length>2000){delete S.notes[key];storageDataWasSanitized=true}
}
if(S.language===undefined)S.language={};
else if(!S.language||typeof S.language!=='object'||Array.isArray(S.language)){S.language={};storageDataWasSanitized=true}
for(const id of Object.keys(S.language))if(!LANGUAGE_TRACK_IDS.includes(id)||typeof S.language[id]!=='boolean'){delete S.language[id];storageDataWasSanitized=true}
const defaultRoleWeights={required:70,advantageous:20,projects:10};
if(S.roleWeights===undefined)S.roleWeights={...defaultRoleWeights};
else if(!S.roleWeights||typeof S.roleWeights!=='object'||Array.isArray(S.roleWeights)||Object.keys(S.roleWeights).length!==3||
  !['required','advantageous','projects'].every(key=>Number.isInteger(S.roleWeights[key])&&S.roleWeights[key]>=0&&S.roleWeights[key]<=100)||
  S.roleWeights.required+S.roleWeights.advantageous+S.roleWeights.projects!==100){S.roleWeights={...defaultRoleWeights};storageDataWasSanitized=true}
const historyWasProvided=S.history!==undefined,historyWasArray=Array.isArray(S.history);
const previousHistoryLength=Array.isArray(S.history)?S.history.length:0;
S.history=Array.isArray(S.history)?S.history.filter(event=>event&&typeof event==='object'&&typeof event.at==='string'&&Number.isFinite(Date.parse(event.at))&&['milestone','project','status','assessment'].includes(event.type)&&typeof event.label==='string'&&event.label.length<=200&&typeof event.detail==='string'&&event.detail.length<=300).slice(-50):[];
if(historyWasProvided&&(!historyWasArray||S.history.length!==previousHistoryLength))storageDataWasSanitized=true;
if(S.activity===undefined)S.activity=[];
else try{const normalized=normalizeActivity(S.activity);if(normalized.length!==S.activity.length)storageDataWasSanitized=true;S.activity=normalized}
catch(error){
  const valid=Array.isArray(S.activity)?S.activity.filter(event=>{try{normalizeActivity([event]);return true}catch(invalidEvent){return false}}):[];
  S.activity=normalizeActivity(valid.slice(-300));storageDataWasSanitized=true;
}
if(S.reviews===undefined)S.reviews={};
else try{S.reviews=normalizeWeeklyReviews(S.reviews)}
catch(error){
  const valid={};
  if(isRecord(S.reviews))for(const [week,review] of Object.entries(S.reviews)){try{valid[week]=normalizeWeeklyReviews({[week]:review})[week]}catch(invalidReview){storageDataWasSanitized=true}}
  S.reviews=valid;storageDataWasSanitized=true;
}
if(S.competency===undefined)S.competency={};
else if(!isRecord(S.competency)){S.competency={};storageDataWasSanitized=true}
for(const [id,status] of Object.entries(S.competency))if(!curriculum.technologies.some(item=>item.id===id)||!skillCompetencyStates.includes(status)){delete S.competency[id];storageDataWasSanitized=true}
if(S.projectEvidence===undefined)S.projectEvidence={};
else if(!isRecord(S.projectEvidence)){S.projectEvidence={};storageDataWasSanitized=true}
for(const [id,record] of Object.entries(S.projectEvidence)){
  if(!curriculum.projects.some(project=>project.id===id)){delete S.projectEvidence[id];storageDataWasSanitized=true;continue}
  try{S.projectEvidence[id]=normalizeProjectEvidence(record)}
  catch(error){delete S.projectEvidence[id];storageDataWasSanitized=true}
}
if(!['light','dark'].includes(S.theme)){if(S.theme!==undefined)storageDataWasSanitized=true;S.theme='light'}
if(!Number.isInteger(S.open)||S.open<0||S.open>10){if(S.open!==undefined)storageDataWasSanitized=true;S.open=0}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tag=x=>`<span class="tag ${x.toLowerCase()}">${x}</span>`,cb=(g,id,t)=>{S.taskLabels[id]=t;let m=id.match(/^w(\d+)/);S.taskWeeks[id]=m?+m[1]:Math.min(10,curriculum.weeks.find(w=>!S.checks['week-done-'+w.n])?.n||10);return `<div class="checkline ${S.skipped[id]?'is-skipped':''}"><label class="check-control"><input type="checkbox" data-g="${g}" data-id="${id}" ${S[g]?.[id]?'checked':''}><span>${t}${S.skipped[id]?` <em class="skip-reason">Skipped: ${esc(S.skipped[id])}</em>`:''}</span></label><span class="task-actions"><button type="button" data-defer="${id}" title="Move to next week">↻</button><button type="button" data-skip="${id}" title="Skip with reason">Skip</button></span></div>`};
function save(){
  if(storageReadFailed){toast('Saved progress could not be read. Import a backup or reset local progress before saving.');return false}
  try{localStorage.setItem(K,JSON.stringify(S))}
  catch(error){console.error('Unable to save roadmap progress to localStorage.',error);toast('Progress could not be saved in this browser. Export a backup before leaving.');return false}
  progress();return true
}
function view(n){$$('.view').forEach(x=>x.classList.toggle('active',x.id==='view-'+n));$$('[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===n));$('#crumbCurrent').textContent=({overview:'Overview',weeks:'Weekly roadmap',projects:'Projects',skills:'Technology tracker',readiness:'Job readiness',portfolio:'Portfolio review',resources:'Resources'})[n];location.hash=n;$('#sidebar').classList.remove('show')}
window.recordLearningActivity=(type,label,detail)=>{S.history.push({at:new Date().toISOString(),type,label:String(label).slice(0,200),detail:String(detail).slice(0,300)});S.history=S.history.slice(-50)};
function recordWeeklyActivity(type,ref,label,detail,week,currentStatus){
  const currentWeek=week||curriculum.weeks.find(item=>!S.checks[`week-done-${item.n}`])?.n||curriculum.weeks.length;
  const event={at:new Date().toISOString(),week:currentWeek,type,ref:String(ref).slice(0,80),label:String(label).slice(0,200),detail:String(detail).slice(0,300)};
  if(currentStatus)event.status=currentStatus;
  const signature=JSON.stringify({...event,at:''});
  const today=event.at.slice(0,10);
  if(S.activity.some(item=>JSON.stringify({...item,at:''})===signature&&item.at.slice(0,10)===today))return false;
  S.activity.push(event);S.activity=S.activity.slice(-300);return true;
}
function dependencyGraphReport(technologies=curriculum.technologies,edges=skillDependencies){
  const ids=new Set(technologies.map(item=>item.id)),adjacency=new Map([...ids].map(id=>[id,[]])),errors=[];
  for(const edge of edges){
    if(!ids.has(edge.prerequisite)||!ids.has(edge.skill)){errors.push(`Unknown skill reference: ${edge.prerequisite} → ${edge.skill}`);continue}
    if(!adjacency.get(edge.prerequisite).includes(edge.skill))adjacency.get(edge.prerequisite).push(edge.skill);
  }
  const visiting=new Set(),visited=new Set();
  function visit(id){
    if(visiting.has(id)){errors.push(`Circular skill dependency includes ${id}.`);return}
    if(visited.has(id))return;
    visiting.add(id);
    for(const next of adjacency.get(id)||[])visit(next);
    visiting.delete(id);visited.add(id);
  }
  for(const id of ids)visit(id);
  return{valid:errors.length===0,errors};
}
function skillDependencyReadiness(id,edges=skillDependencies,statuses=S.tech){
  const prerequisites=edges.filter(edge=>edge.skill===id);
  const required=prerequisites.filter(edge=>edge.required);
  const blocked=required.filter(edge=>statuses[edge.prerequisite]!=='Completed');
  return{ready:blocked.length===0,prerequisites,blocked,recommended:prerequisites.filter(edge=>!edge.required)};
}
function calculateEvidenceReadiness(record,criteria=projectEvidenceCriteria){
  const evidence=record||{criteria:{}};
  return Object.entries(criteria).map(([key,group])=>{
    const required=group.items.filter(item=>item.required);
    const evidenced=required.filter(item=>evidence.criteria?.[item.id]===true).length;
    return{key,label:group.label,evidenced,total:required.length,optionalEvidence:group.items.filter(item=>!item.required&&evidence.criteria?.[item.id]===true).length};
  });
}
function updateProjectEvidenceStatus(projectId,status,confirmed=false){
  if(!curriculum.projects.some(project=>project.id===projectId))throw new Error('Unknown project.');
  if(!evidenceStatuses.includes(status))throw new Error('Unsupported project evidence status.');
  const record=normalizeProjectEvidence(S.projectEvidence[projectId]||{});
  if(status==='Verified'&&!confirmed)throw new Error('Explicit confirmation is required to verify project evidence.');
  if(status==='Completed'&&record.status!=='Verified')throw new Error('Verify project evidence before completing its record.');
  record.status=status;
  S.projectEvidence[projectId]=normalizeProjectEvidence(record);
  return record;
}
function updateProjectEvidenceCriterion(projectId,criterion,checked,confirmDowngrade=false){
  if(!curriculum.projects.some(project=>project.id===projectId))throw new Error('Unknown project.');
  if(!evidenceCriterionIds().includes(criterion)||typeof checked!=='boolean')throw new Error('Invalid project evidence criterion update.');
  const record=normalizeProjectEvidence(S.projectEvidence[projectId]||{});
  const item=Object.values(projectEvidenceCriteria).flatMap(group=>group.items).find(entry=>entry.id===criterion);
  const statusChanged=record.status==='Completed'&&item.required&&!checked;
  if(statusChanged&&!confirmDowngrade)throw new Error('Confirmation is required to remove required evidence from a completed project.');
  if(statusChanged)record.status='Verified';
  record.criteria[criterion]=checked;
  S.projectEvidence[projectId]=normalizeProjectEvidence(record);
  return{record:S.projectEvidence[projectId],statusChanged,previousStatus:statusChanged?'Completed':record.status};
}
function updateTechnologyStatus(id,status){
  if(!curriculum.technologies.some(item=>item.id===id))throw new Error('Unknown technology.');
  if(!LEARNING_STATUSES.includes(status))throw new Error('Unsupported learning status.');
  const previous=S.tech[id]||'Not Started';
  S.tech[id]=status;
  if(previous!==status){const technology=curriculum.technologies.find(item=>item.id===id);window.recordLearningActivity('status',technology.name,`${previous} → ${status}`);recordWeeklyActivity('technology-status',id,technology.name,`${previous} → ${status}`,undefined,status)}
  return previous;
}
function createProgressBackup(){return{format:'healthtech-roadmap-progress',schemaVersion:4,version:5,exportedAt:new Date().toISOString(),progress:S}}
/* Detailed audit renderers extend the original lightweight screens while preserving navigation and storage. */
function refreshGates(){for(const w of curriculum.weeks){let deliver=w.deliverables.some((_,i)=>S.checks[`w${w.n}-d${i}`]),pass=deliver&&Number(S.scores[w.n]||0)>=w.assessment.passScore;S.checks[`week-done-${w.n}`]=pass}}
function overview(){refreshGates();let ws=curriculum.weeks,d=ws.filter(w=>S.checks['week-done-'+w.n]).length,h=ws.reduce((a,b)=>a+b.hours,0),active=Math.min(10,d+1),over=Object.entries(S.deferred).filter(([id,due])=>due<=active&&!S.checks[id]);$('#view-overview').innerHTML=`<div class="heading-row"><div><div class="eyebrow">10-WEEK TECHNICAL ROADMAP · VIENNA</div><h1>Build your HealthTech engineering profile</h1><p class="sub">A flexible, evidence-led plan for research and technology roles. No employment outcome is guaranteed.</p></div><div class="date-chip">${h} ESTIMATED HOURS</div></div><div class="stats"><div class="stat"><div class="stat-head">Overall completion <span class="stat-icon">◴</span></div><strong id="pct">0%</strong><small>tasks, assessments, skills and portfolio review</small></div><div class="stat"><div class="stat-head">Project plans <span class="stat-icon">⌘</span></div><strong>08</strong><small>sequenced engineering deliverables</small></div><div class="stat"><div class="stat-head">Weekly estimate <span class="stat-icon">◷</span></div><strong>32<small> hrs</small></strong><small>roughly 5–6 hours × 6 days</small></div><div class="stat"><div class="stat-head">Suggested next week <span class="stat-icon">▤</span></div><strong>${active}<small> / 10</small></strong><small>you can defer or revisit any task</small></div></div><div class="grid-main"><div class="panel"><div class="panel-head"><div><h2>Roadmap at a glance</h2><p>Each week needs a deliverable and assessment score ≥ 3/5 to count complete.</p></div><button class="text-btn" data-goto="weeks">Open roadmap →</button></div><div class="week-list">${ws.map(w=>`<div class="week-item ${S.checks['week-done-'+w.n]?'complete':''}"><span class="week-no">${S.checks['week-done-'+w.n]?'✓':String(w.n).padStart(2,'0')}</span><div><b>${w.title}</b><small>${w.focus}</small></div><span class="week-meta">${w.hours}h</span></div>`).join('')}</div></div><div class="panel"><div class="panel-head"><div><h2>Career targets</h2><p>General role mapping; verify each live vacancy</p></div><button class="text-btn" data-goto="readiness">Role map →</button></div><div class="role-list">${curriculum.roles.map(r=>`<div class="role-line"><b>${r.name}</b><small>${r.mandatory.slice(0,4).join(' · ')}</small></div>`).join('')}</div></div></div><div class="focus-card"><div><div class="eyebrow">SUGGESTED NEXT</div><h3>Week ${active} — ${ws[active-1].title}</h3><p>${ws[active-1].focus}</p></div><button class="primary-btn" data-goto="weeks">Open this week →</button></div><div class="section-title"><h2>Recovery queue</h2><span class="sub">Deferred work stays available in its original place.</span></div><div class="panel recovery">${over.length?over.map(([id,due])=>`<div class="recovery-row"><span><b>${S.taskLabels[id]||id}</b><small>Moved to week ${due} · overdue</small></span><button class="text-btn" data-revisit="${id}">Revisit task →</button></div>`).join(''):'<p class="sub">No overdue deferred tasks.</p>'}${Object.entries(S.skipped).length?`<details><summary>Skipped topics (${Object.keys(S.skipped).length})</summary>${Object.entries(S.skipped).map(([id,reason])=>`<div class="recovery-row"><span>${S.taskLabels[id]||id}<small>Reason: ${reason}</small></span><button class="text-btn" data-unskip="${id}">Revisit</button></div>`).join('')}</details>`:''}</div><div class="section-title"><h2>Career focus</h2><span class="sub">English-friendly research/technology roles may be a sensible first search focus with A1 German. Language needs vary by team.</span></div><p class="sub">${curriculum.marketContext}</p>`}
function weeks(){refreshGates();$('#view-weeks').innerHTML=`<div class="heading-row"><div><div class="eyebrow">LEARNING PLAN</div><h1>Weekly roadmap</h1><p class="sub">The schedule is a guide. Use defer, skip-with-reason and revisit controls as needed.</p></div><div class="date-chip">${curriculum.weeks.reduce((a,b)=>a+b.hours,0)} HOURS PLANNED</div></div><div class="week-grid">${curriculum.weeks.map(w=>`<article class="week-card ${S.open===w.n?'open':''}" id="week-${w.n}"><button class="week-summary"><span class="week-no">${String(w.n).padStart(2,'0')}</span><span><b>${w.title}</b><small>${w.focus}</small></span><span class="chevron">⌄</span></button><div class="week-detail"><div class="tag-row">${tag(w.level)}<span class="tag">${w.hours} focused hours (estimate)</span></div><p class="sub"><b>Prerequisites:</b> ${w.prereq}</p><p class="sub">${w.workloadNote}</p><div class="detail-block"><h4>Learning objectives</h4><ul>${w.objectives.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="detail-block"><h4>Technology scope</h4><div class="tag-row">${w.tech.map(x=>`<span class="tag">${x}</span>`).join('')}</div><ul>${w.topics.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="detail-block"><h4>Resources and time estimate</h4>${w.resourceEffort.map((r,i)=>`<p><a href="${w.resources[i][1]}" target="_blank" rel="noopener">${r.name} ↗</a> <small>· ~${r.minutes} min · ${r.kind}</small></p>`).join('')}</div><div class="detail-block"><h4>Practical exercises (3)</h4>${w.exercises.map((x,i)=>cb('checks',`w${w.n}-e${i}`,x)).join('')}</div><div class="detail-block"><h4>Project deliverables · ${w.project}</h4>${w.deliverables.map((x,i)=>cb('checks',`w${w.n}-d${i}`,x)).join('')}</div><div class="detail-block"><h4>Concept check (5 questions)</h4><ol>${w.assessment.conceptual.map(x=>`<li>${x}</li>`).join('')}</ol><p class="hours-note">Answer from memory, then check official docs. Mark the matching interview prompts below after practice.</p></div><div class="detail-block"><h4>Mini challenge</h4><p>${w.assessment.challenge}</p>${cb('checks',`w${w.n}-challenge`,'Challenge attempted and result recorded')}</div><div class="detail-block"><h4>Self-assessment score</h4><p class="sub">Rate the practical challenge and core objectives honestly. A score of 3/5 or higher plus at least one checked project deliverable is required for week completion.</p><select data-score="${w.n}" aria-label="Week ${w.n} self-assessment score"><option value="0">Choose score</option>${w.assessment.scoreScale.map((s,i)=>`<option value="${i+1}" ${Number(S.scores[w.n])===i+1?'selected':''}>${s}</option>`).join('')}</select><p class="gate-status">${S.checks[`week-done-${w.n}`]?'✓ Completion gate passed':`Gate: deliverable + score ${w.assessment.passScore}/5`}</p></div><div class="detail-block"><h4>Interview-style practice</h4>${w.interview.map((x,i)=>cb('interview',`w${w.n}-i${i}`,x)).join('')}</div></div></article>`).join('')}</div>`}
function projects(){ $('#view-projects').innerHTML=`<div class="heading-row"><div><div class="eyebrow">BUILD EVIDENCE</div><h1>Project implementation plans</h1><p class="sub">Follow the dependency chain; advanced features are optional until the core path works.</p></div></div><div class="project-grid">${curriculum.projects.map(p=>`<article class="project-card panel"><div class="project-top"><div><div class="eyebrow">${p.id} · WEEK ${p.weeks}</div><h3>${p.name}</h3></div>${tag(p.difficulty)}</div><p><b>Objective:</b> ${p.objective||p.purpose}</p><p><b>Problem:</b> ${p.problem}</p><div class="project-meta"><b>Prerequisites:</b> ${p.deps}</div><div class="tag-row">${p.tech.map(x=>`<span class="tag">${x}</span>`).join('')}</div><div class="detail-block"><h4>System architecture</h4><p class="sub">${p.systemArchitecture} ${p.architecture}</p></div><div class="detail-block"><h4>Recommended folder structure</h4><code class="folder-tree">${p.folder}</code></div><div class="detail-block"><h4>Implementation phases</h4>${p.phases.map((x,i)=>cb('checks',`${p.id}-phase-${i}`,x)).join('')}</div><div class="detail-block"><h4>Core features</h4><ul>${p.features.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="detail-block"><h4>Optional advanced features</h4><ul>${p.optional.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="detail-block"><h4>Testing requirements</h4>${p.testing.map((x,i)=>cb('checks',`${p.id}-test-${i}`,x)).join('')}</div><div class="detail-block"><h4>Documentation requirements</h4>${p.docs.map((x,i)=>cb('checks',`${p.id}-doc-${i}`,x)).join('')}</div><div class="detail-block"><h4>Deployment</h4><p class="sub">${p.deployment}</p></div><div class="detail-block"><h4>Expected GitHub deliverables</h4>${p.repo.map((x,i)=>cb('checks',`${p.id}-repo-${i}`,x)).join('')}</div><div class="detail-block"><h4>Common mistakes and debugging</h4><ul>${p.commonMistakes.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="detail-block"><h4>Definition of done</h4><p class="sub">${p.done}</p></div></article>`).join('')}</div>`}
function skills(){let cats=[...new Set(curriculum.technologies.map(t=>t.category))];$('#view-skills').innerHTML=`<div class="heading-row"><div><div class="eyebrow">SKILL INVENTORY</div><h1>Technology tracker</h1><p class="sub">Fundamental → practical working → job-ready. Advanced depth can wait until a vacancy calls for it.</p></div></div><div class="section-title"><div class="filters"><select id="skillCat"><option value="">All categories</option>${cats.map(x=>`<option>${x}</option>`).join('')}</select><select id="skillPriority"><option value="">All priorities</option>${['Essential','Recommended','Optional'].map(x=>`<option>${x}</option>`)}</select><select id="skillStatus"><option value="">All statuses</option>${['Not Started','Learning','Practiced','Completed'].map(x=>`<option>${x}</option>`)}</select></div><span class="sub">${curriculum.technologies.length} skills</span></div><div class="panel" style="overflow:auto"><table class="skill-table"><thead><tr><th>Technology & proficiency depth</th><th>Category</th><th>Priority</th><th>Week</th><th>Project</th><th>Status</th></tr></thead><tbody>${curriculum.technologies.map(t=>`<tr data-cat="${t.category}" data-priority="${t.priority}" data-status="${S.tech[t.id]||'Not Started'}"><td><details><summary><b>${t.name}</b></summary><ul class="depth-list">${t.depth.map(x=>`<li>${x}</li>`).join('')}</ul></details></td><td>${t.category}</td><td>${tag(t.priority)}</td><td>W${t.week}</td><td>${t.project}</td><td><select data-tech="${t.id}" aria-label="${t.name} status">${['Not Started','Learning','Practiced','Completed'].map(x=>`<option ${((S.tech[t.id]||'Not Started')===x)?'selected':''}>${x}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>`}
function readiness(){ $('#view-readiness').innerHTML=`<div class="heading-row"><div><div class="eyebrow">ROLE FIT · SELF-ASSESSMENT</div><h1>Job readiness dashboard</h1><p class="sub">Scores reflect your tracked self-assessment, not probability of hiring. These are general industry recommendations, not verified current vacancy requirements.</p></div></div><p class="panel market-note">${curriculum.marketContext}<br><b>Public examples checked 20 Dec 2026 (snapshots):</b></p><div class="resources-grid market-examples">${curriculum.verifiedExamples.map(x=>`<a class="resource-card panel" href="${x.url}" target="_blank" rel="noopener"><span><b>${x.label}</b><small>${x.checked} · ${x.source}. ${x.requirements}</small></span><span>↗</span></a>`).join('')}</div><div class="readiness-grid">${curriculum.roles.map(r=>{let must=r.mandatory.filter(s=>{let t=curriculum.technologies.find(x=>x.name===s);return t&&S.tech[t.id]==='Completed'}).length,adv=r.advantageous.filter(s=>{let t=curriculum.technologies.find(x=>x.name===s);return t&&S.tech[t.id]==='Completed'}).length,ev=r.projects.filter(id=>Object.keys(S.checks).some(k=>k.startsWith(id+'-')&&S.checks[k])).length,score=Math.round((must/r.mandatory.length*.7+adv/Math.max(1,r.advantageous.length)*.2+ev/r.projects.length*.1)*100);return `<article class="readiness-card panel"><div class="eyebrow">TARGET ROLE</div><h3>${r.name}</h3><div class="readiness-progress"><span>Self-assessed evidence score</span><b>${score}%</b></div><div class="progress-track"><i style="width:${score}%"></i></div><p><b>Mandatory:</b> ${r.mandatory.map(x=>`${x}${S.tech[curriculum.technologies.find(t=>t.name===x)?.id]==='Completed'?' ✓':''}`).join(' · ')}</p><p><b>Advantageous:</b> ${r.advantageous.join(' · ')}</p><p><b>Evidence projects:</b> ${r.projects.join(', ')}</p><p class="sub">${r.evidence}</p></article>`}).join('')}</div><div class="focus-card"><div><h3>Austria alignment</h3><p>Prioritize relevant research and technology postings that accept English. German A1 is not a technical learning prerequisite; verify each team’s language criteria and current student-work requirements.</p></div></div><div class="section-title"><h2>Interview preparation</h2></div><div class="panel task-panel">${['Prepare a five-minute software project walkthrough.','Explain an AI research project, evaluation and limitations.','Review Python, SQL, HTTP, testing, FHIR and Linux fundamentals.','Prepare STAR examples for collaboration, debugging and learning.','Prepare questions about supervision, data access and team workflow.','Check current official Austrian student employment requirements.'].map((x,i)=>cb('interview',`prep${i}`,x)).join('')}</div>`}
function portfolio(){ $('#view-portfolio').innerHTML=`<div class="heading-row"><div><div class="eyebrow">FINAL TECHNICAL REVIEW</div><h1>Portfolio evaluation</h1><p class="sub">Rate evidence from 1 (missing) to 5 (strong and independently reviewable). Scores are for your reflection, not hiring prediction.</p></div></div><div class="project-grid">${curriculum.finalPortfolio.map((p,pi)=>{let vals=p.criteria.map((_,i)=>Number(S.rubric[`${pi}-${i}`]||0)),avg=vals.reduce((a,b)=>a+b,0)/vals.length;return `<article class="project-card panel"><div class="eyebrow">${p.project}</div><h3>${p.name}</h3><p>Review a released repository and attach evidence or an issue link for each criterion.</p>${p.criteria.map((c,i)=>`<label class="rubric-row"><span>${c}</span><select data-rubric="${pi}-${i}" aria-label="${p.name} ${c}"><option value="0">Not reviewed</option>${[1,2,3,4,5].map(n=>`<option value="${n}" ${vals[i]===n?'selected':''}>${n} / 5</option>`).join('')}</select></label>`).join('')}<div class="readiness-progress"><span>Mean score (reviewed criteria)</span><b>${vals.filter(Boolean).length?avg.toFixed(1):'—'} / 5</b></div><div class="progress-track"><i style="width:${avg*20}%"></i></div><label class="rubric-row"><span>Evidence link / next improvement</span><input class="evidence-input" data-evidence="${pi}" value="${esc(S.rubric['note-'+pi]||'')}" placeholder="Repository URL or action item"></label></article>`}).join('')}</div>`}
function progress(){let a=[...document.querySelectorAll('.view input[type=checkbox]')],n=a.filter(x=>x.checked).length+curriculum.technologies.filter(x=>S.tech[x.id]==='Completed').length+Object.values(S.rubric).filter(x=>typeof x==='number'&&x>0).length+Object.values(S.scores).filter(x=>Number(x)>=3).length,p=Math.round(n/(a.length+curriculum.technologies.length+35+10)*100),d=curriculum.weeks.filter(w=>S.checks['week-done-'+w.n]).length;$('#sidePercent').textContent=p+'%';$('#sideBar').style.width=p+'%';$('#sideDone').textContent=`${d} of 10 weeks pass assessment`;if($('#pct'))$('#pct').textContent=p+'%'}
function resources(){ $('#view-resources').innerHTML=`<div class="heading-row"><div><div class="eyebrow">REFERENCE LIBRARY</div><h1>Resources</h1><p class="sub">Free official documentation links. Time estimates appear with each weekly plan.</p></div></div><div class="resources-grid">${curriculum.resources.map(x=>`<a class="resource-card panel" href="${x[2]}" target="_blank" rel="noopener"><span><b>${x[0]}</b><small>${x[1]} · official/free resource</small></span><span>↗</span></a>`).join('')}</div><div class="section-title"><h2>Week-specific resources</h2></div><div class="resources-grid">${curriculum.weeks.flatMap(w=>w.resources.map(x=>`<a class="resource-card panel" href="${x[1]}" target="_blank" rel="noopener"><span><b>W${w.n} · ${x[0]}</b><small>${w.title}</small></span><span>↗</span></a>`)).join('')}</div>`}
function all(){overview();weeks();projects();skills();readiness();portfolio();resources();progress()}function toast(s){let x=$('#toast');x.textContent=s;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),2300)}
if(storageReadFailed)toast('Saved progress could not be read. Import a backup or reset local progress before saving.');
else if(storageDataWasSanitized)toast('Some invalid saved progress entries were ignored. Review your progress and export a fresh backup.');
document.addEventListener('click', e => {
  const target = e.target;
  if (!(target instanceof Element)) return;
  const goto = target.closest('[data-goto]');
  if (goto) { view(goto.dataset.goto); return; }
  const nav = target.closest('[data-view]');
  if (nav) { e.preventDefault(); view(nav.dataset.view); return; }
  const defer = target.closest('[data-defer]');
  if (defer) {
    const id = defer.dataset.defer, base = S.deferred[id] || S.taskWeeks[id] || 1;
    S.deferred[id] = Math.min(10, base + 1);
    recordWeeklyActivity('deferred',id,S.taskLabels[id]||id,`Moved to week ${S.deferred[id]}.`);
    save(); all(); toast(`Moved to week ${S.deferred[id]}`); return;
  }
  const skip = target.closest('[data-skip]');
  if (skip) {
    const reason = prompt('Why are you skipping this topic? You can revisit it later.');
    if (reason?.trim()) {
      const id=skip.dataset.skip,trimmed=reason.trim();
      if(S.skipped[id]!==trimmed){S.skipped[id]=trimmed;recordWeeklyActivity('skipped',id,S.taskLabels[id]||id,'Skipped with a reason recorded.');save();all()}
    }
    return;
  }
  const unskip = target.closest('[data-unskip]');
  if (unskip) { delete S.skipped[unskip.dataset.unskip]; all(); save(); view('overview'); return; }
  const revisit = target.closest('[data-revisit]');
  if (revisit) {
    const id = revisit.dataset.revisit, selector = `[data-id="${CSS.escape(id)}"]`, element = $(selector);
    recordWeeklyActivity('revisited',id,S.taskLabels[id]||id,'Opened to revisit unfinished work.');
    save();
    if (element) {
      const card = element.closest('.week-card');
      if (card) card.classList.add('open');
      const owner = element.closest('.view')?.id.replace('view-', '');
      view(owner || (id.startsWith('prep') ? 'readiness' : id.startsWith('w') ? 'weeks' : 'projects'));
      $(selector)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }
  if (target.closest('.week-summary')) {
    const card = target.closest('.week-card');
    card.classList.toggle('open'); S.open = card.classList.contains('open') ? +card.id.split('-')[1] : 0; save(); return;
  }
  if (target.closest('#themeToggle')) {
    document.body.classList.toggle('dark'); S.theme = document.body.classList.contains('dark') ? 'dark' : 'light'; save(); return;
  }
  if (target.closest('#exportBtn')) {
    if(storageReadFailed){toast('Cannot export because saved progress could not be read. Import a backup or reset local progress first.');return}
    const backup = createProgressBackup();
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), anchor = document.createElement('a');
    anchor.href = url; anchor.download = 'healthtech-roadmap-progress.json'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000); toast('Progress exported'); return;
  }
  if (target.closest('#importBtn')) { $('#importFile').click(); return; }
  if (target.closest('#resetBtn')) {
    if (confirm('This will erase the progress saved in this browser. You cannot restore it without an exported backup. Continue?')) {
      try { localStorage.removeItem(K); location.reload(); }
      catch(error) { console.error('Unable to clear roadmap progress from localStorage.', error); toast('Progress could not be cleared in this browser.'); }
    }
    return;
  }
  if (target.closest('#menuToggle')) $('#sidebar').classList.toggle('show');
});
const weeklyGateSnapshot=()=>Object.fromEntries(curriculum.weeks.map(week=>[week.n,Boolean(S.checks[`week-done-${week.n}`])]));
const recordNewlyPassedWeeks=before=>{for(const week of curriculum.weeks){if(!before[week.n]&&S.checks[`week-done-${week.n}`]){window.recordLearningActivity?.('milestone',`Week ${week.n} complete`,`Completion gate passed with score ${S.scores[week.n]}/5.`);recordWeeklyActivity('week-completed',`week-${week.n}`,`Week ${week.n} complete`,`Completion gate passed with score ${S.scores[week.n]}/5.`,week.n)}}};
document.addEventListener('change',e=>{
  const x=e.target;
  if(x.matches('[data-g]')){
    const before=weeklyGateSnapshot(),group=x.dataset.g,id=x.dataset.id,wasChecked=Boolean(S[group]?.[id]);
    S[group]??={};S[group][id]=x.checked;
    const weekMatch=id.match(/^w(\d+)/),projectMatch=id.match(/^(P\d+)-/);
    if(weekMatch||projectMatch){
      const type=projectMatch?(x.checked?'project-milestone-completed':'project-milestone-reopened'):x.checked?'task-completed':'task-reopened';
      recordWeeklyActivity(type,id,S.taskLabels[id]||id,projectMatch?`${x.checked?'Completed':'Reopened'} a project milestone.`:x.checked?'Marked complete.':'Reopened for follow-up.');
    }
    if(x.checked){delete S.deferred[id];delete S.skipped[id];if(!wasChecked&&group==='checks'){const project=id.match(/^(P\d+)-/),weekMilestone=id.match(/^w\d+-(d\d+|challenge)$/);if(project||weekMilestone)window.recordLearningActivity?.(project?'project':'milestone',S.taskLabels[id]||id,project?`${project[1]} project checklist advanced.`:`Week ${id.match(/^w(\d+)/)?.[1]||''} deliverable advanced.`)}}
    refreshGates();recordNewlyPassedWeeks(before);save();
    const active=$('.view.active')?.id;
    if(active==='view-weeks')weeks();else if(active==='view-projects')projects();else if(active==='view-readiness')readiness();
    overview();
  }
  if(x.matches('[data-score]')){
    const week=curriculum.weeks.find(item=>item.n===Number(x.dataset.score)),before=weeklyGateSnapshot(),previous=Number(S.scores[x.dataset.score]||0),score=Number(x.value);
    S.scores[x.dataset.score]=score;refreshGates();
    if(week&&previous!==score&&score>0){const detail=`Self-assessment recorded: ${score}/5${score>=week.assessment.passScore?' (passing score)':''}.`;window.recordLearningActivity?.('assessment',`Week ${week.n}`,detail);recordWeeklyActivity('assessment',`week-${week.n}`,`Week ${week.n}`,detail,week.n)}
    recordNewlyPassedWeeks(before);save();weeks();overview();
  }
  if(x.matches('[data-rubric]')){S.rubric[x.dataset.rubric]=Number(x.value);save();portfolio()}
  if(x.matches('[data-tech]')){
    const status=x.value;
    updateTechnologyStatus(x.dataset.tech,status);
    save();x.closest('tr').dataset.status=status;
    const statusText=x.closest('td').querySelector('.skill-status');
    if(statusText){statusText.textContent=status;statusText.className=`skill-meta skill-status status-${status.toLowerCase().replace(' ','-')}`}
    readiness();filter();overview();
  }
  if(['skillCat','skillPriority','skillStatus','skillSort'].includes(x.id))filter();
  if(x.matches('[data-language]')){S.language[x.dataset.language]=x.checked;save();readiness()}
});
document.addEventListener('input',e=>{if(e.target.matches('[data-evidence]')){S.rubric['note-'+e.target.dataset.evidence]=e.target.value;save()}});
function filter(){let c=$('#skillCat')?.value||'',p=$('#skillPriority')?.value||'',s=$('#skillStatus')?.value||'';$$('#view-skills tbody tr').forEach(x=>x.hidden=!!(c&&x.dataset.cat!==c||p&&x.dataset.priority!==p||s&&x.dataset.status!==s))}
function validateProgressMap(value, name, isValid, required = false) {
  if (value === undefined && !required) return {};
  if (!isRecord(value)) throw new Error(`The ${name} section is missing or invalid.`);
  const clean = {};
  for (const [key, item] of Object.entries(value)) {
    if (!/^[A-Za-z0-9_-]{1,64}$/.test(key) || ['__proto__', 'constructor', 'prototype'].includes(key) || !isValid(item, key)) {
      throw new Error(`The ${name} section contains invalid data.`);
    }
    clean[key] = item;
  }
  return clean;
}
function validateProgressNotes(value) {
  if (value === undefined) return {};
  if (!isRecord(value)) throw new Error('The notes section is missing or invalid.');
  const clean = {};
  for (const [key, note] of Object.entries(value)) {
    const technology = key.startsWith('tech:') && curriculum.technologies.some(item => `tech:${item.id}` === key);
    const project = key.startsWith('project:') && curriculum.projects.some(item => `project:${item.id}` === key);
    const match = key.match(/^week:(\d+):(objective|exercise):(\d+)$/);
    const week = match && curriculum.weeks.find(item => item.n === Number(match[1]));
    const validWeekNote = week && Number(match[3]) < (match[2] === 'objective' ? week.objectives.length : week.exercises.length);
    if ((!technology && !project && !validWeekNote) || typeof note !== 'string' || note.length > 2000) {
      throw new Error('The notes section contains invalid data.');
    }
    clean[key] = note;
  }
  return clean;
}
function validateProgressHistory(value) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 50) throw new Error('The learning history section is invalid.');
  return value.map(event => {
    if (!isRecord(event) || Object.keys(event).some(key => !['at', 'type', 'label', 'detail'].includes(key)) ||
        typeof event.at !== 'string' || !Number.isFinite(Date.parse(event.at)) || !['milestone', 'project', 'status', 'assessment'].includes(event.type) ||
        typeof event.label !== 'string' || event.label.length > 200 ||
        typeof event.detail !== 'string' || event.detail.length > 300) {
      throw new Error('The learning history section contains invalid data.');
    }
    return { at: event.at, type: event.type, label: event.label, detail: event.detail };
  });
}
function validateProgressBackup(payload) {
  if (!isRecord(payload)) throw new Error('The selected file is not a progress backup.');
  if (payload.format !== undefined && payload.format !== 'healthtech-roadmap-progress') throw new Error('This file is for a different application.');
  if (payload.schemaVersion !== undefined && ![1, 2, 3, 4].includes(payload.schemaVersion)) throw new Error('This progress backup version is not supported.');
  if (payload.schemaVersion === undefined && payload.version !== undefined && payload.version !== 2) throw new Error('This progress backup version is not supported.');
  const schemaVersion = payload.schemaVersion || 1;
  const source = payload.progress === undefined ? payload : payload.progress;
  if (!isRecord(source)) throw new Error('The progress section is missing or invalid.');
  const allowed = new Set(['checks', 'tech', 'interview', 'deferred', 'skipped', 'scores', 'rubric', 'taskLabels', 'taskWeeks', 'theme', 'open']);
  if (schemaVersion >= 2) { allowed.add('notes'); allowed.add('history'); }
  if (schemaVersion >= 3) { allowed.add('language'); allowed.add('roleWeights'); }
  if (schemaVersion >= 4) { allowed.add('activity'); allowed.add('reviews'); allowed.add('competency'); allowed.add('projectEvidence'); }
  if (Object.keys(source).some(key => !allowed.has(key))) throw new Error('The progress backup contains unsupported fields.');
  const isWeek = value => Number.isInteger(value) && value >= 1 && value <= 10;
  const technologyStatuses = schemaVersion >= 2
    ? ['Not Started', 'Learning', 'Practiced', 'Needs Revision', 'Completed']
    : ['Not Started', 'Learning', 'Practiced', 'Completed'];
  const defaultWeights = { required: 70, advantageous: 20, projects: 10 };
  let roleWeights = defaultWeights;
  if (schemaVersion >= 3 && source.roleWeights !== undefined) {
    const weights = source.roleWeights;
    if (!isRecord(weights) || Object.keys(weights).length !== 3 ||
        !['required', 'advantageous', 'projects'].every(key => Number.isInteger(weights[key]) && weights[key] >= 0 && weights[key] <= 100) ||
        weights.required + weights.advantageous + weights.projects !== 100) {
      throw new Error('Readiness weights must be whole-number percentages that add up to 100.');
    }
    roleWeights = { required: weights.required, advantageous: weights.advantageous, projects: weights.projects };
  }
  const progress = {
    checks: validateProgressMap(source.checks, 'checklist', value => typeof value === 'boolean', true),
    tech: validateProgressMap(source.tech, 'technology', value => technologyStatuses.includes(value)),
    interview: validateProgressMap(source.interview, 'interview', value => typeof value === 'boolean'),
    deferred: validateProgressMap(source.deferred, 'deferred tasks', isWeek),
    skipped: validateProgressMap(source.skipped, 'skipped tasks', value => typeof value === 'string' && value.length <= 500 && !value.includes('<')),
    scores: validateProgressMap(source.scores, 'weekly scores', value => Number.isInteger(value) && value >= 0 && value <= 5),
    rubric: validateProgressMap(source.rubric, 'portfolio review', value => typeof value === 'string' ? value.length <= 2000 : Number.isInteger(value) && value >= 0 && value <= 5),
    taskLabels: validateProgressMap(source.taskLabels, 'task labels', value => typeof value === 'string' && value.length <= 300 && !value.includes('<')),
    taskWeeks: validateProgressMap(source.taskWeeks, 'task weeks', isWeek),
    notes: schemaVersion >= 2 ? validateProgressNotes(source.notes) : {},
    history: schemaVersion >= 2 ? validateProgressHistory(source.history) : [],
    language: schemaVersion >= 3 ? validateProgressMap(source.language, 'German milestones', (value, key) => LANGUAGE_TRACK_IDS.includes(key) && typeof value === 'boolean') : {},
    activity: schemaVersion >= 4 ? normalizeActivity(source.activity) : [],
    reviews: schemaVersion >= 4 ? normalizeWeeklyReviews(source.reviews) : {},
    competency: schemaVersion >= 4 ? validateProgressMap(source.competency, 'skill competency', (value, key) => curriculum.technologies.some(item => item.id === key) && skillCompetencyStates.includes(value)) : {},
    projectEvidence: schemaVersion >= 4 ? (() => {
      const evidence=source.projectEvidence===undefined?{}:source.projectEvidence;
      if(!isRecord(evidence)||Object.keys(evidence).some(id=>!curriculum.projects.some(project=>project.id===id)))throw new Error('The project evidence section is invalid.');
      return Object.fromEntries(Object.entries(evidence).map(([id,record])=>[id,normalizeProjectEvidence(record)]));
    })() : {},
    roleWeights,
    theme: source.theme === undefined ? 'light' : source.theme,
    open: source.open === undefined ? 0 : source.open
  };
  if (!['light', 'dark'].includes(progress.theme) || !Number.isInteger(progress.open) || progress.open < 0 || progress.open > 10) {
    throw new Error('The appearance or current week value is invalid.');
  }
  return progress;
}
$('#importFile').addEventListener('change', async e => {
  const input = e.target, file = input.files?.[0];
  if (!file) return;
  try {
    if (file.size > 1024 * 1024) throw new Error('Backup files must be smaller than 1 MB.');
    const progress = validateProgressBackup(JSON.parse(await file.text()));
    if (!confirm('Importing this backup will replace all progress, notes, and learning history saved in this browser. Continue?')) return;
    for (const key of Object.keys(S)) delete S[key];
    Object.assign(S, progress);
    storageReadFailed=false;
    all(); document.body.classList.toggle('dark', S.theme === 'dark'); window.settings?.();
    toast(save()?'Progress imported':'Progress imported for this session, but could not be saved. Export a backup before leaving.');
  } catch (error) {
    toast(error instanceof Error ? `Import failed: ${error.message}` : 'Import failed. Choose a valid progress JSON file.');
  } finally {
    input.value = '';
  }
});
$('#globalSearch').addEventListener('input',e=>window.updateRoadmapSearch?.(e.target.value));
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus()}if(e.key==='Escape')$('#sidebar').classList.remove('show')});
