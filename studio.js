'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icon = name => '<svg class="ico" aria-hidden="true"><use href="assets/icons.svg#'+name+'"/></svg>';
const brand = (name, label='') => '<img class="mark '+name+'" width="22" height="22" src="assets/'+name+'.svg" alt="'+label+'">';
const desk = $('#desk');
const frame = $('.frame');
const full = $('#full');
const popup = $('#popup');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const here = name => document.getElementById(name);

// Everything in the preview is a local example. It never contacts Hub or Lark.
const assignees = [
  ['claude','Claude Code','Planner','Clarifies requirements and acceptance criteria, then coordinates build and review.'],
  ['agy','Antigravity','Builder','Implements work packages in your repo and runs project tests.'],
  ['codex','Codex','Reviewer','Audits code diffs and test evidence, sending gaps back for fixes.']
];
const statuses = ['Running','Review','Done'];
const jobs = [
  ['Add CSV export to orders list',1,0,'14:26','Export endpoint implemented; verifying active filters and empty-list behavior.','CodeXml'],
  ['Fix mobile sign-in timeout',2,0,'14:18','Patch submitted; reviewer is checking retry counts on slow networks.','ShieldCheck'],
  ['Draft payment webhook test cases',0,1,'14:02','Test suite prepared; waiting to confirm refund webhook edge cases.','FileText'],
  ['Update UI component docs',0,2,'13:48','Verified code samples and documentation links; update complete.','BookOpen'],
  ['Optimize product image loading',1,2,'13:30','Lazy thumbnails enabled; mobile and desktop regression suites passed.','Zap'],
  ['Verify search API compatibility',2,2,'11:20','Confirmed legacy clients work with the new filter parameters.','GitPullRequest']
];
const doneExamples=['Inventory filters','Cart merge logic','Mobile navigation','Order status sync','Sign-up flow','Pagination widget','Bulk import validation','Checkout API','Permission hints','Monthly analytics','Search history','Product detail cache','Address book sorting','Unread badge counts','Price formatting','Theme tokens','Error page copy','Home empty state'];
doneExamples.forEach((title,i)=>{
  const who=i%3;
  const t=665-i*10;
  jobs.push([title+' regression check',who,2,String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),'Regression checks matched expectations and passed.','CircleCheck']);
});
const articles = [
 ['Team engineering standards','Core Repo','Git & PRs','Create a dedicated branch per feature. Attach a change summary, test evidence, and rollback plan to every merge request.'],
 ['Order export field spec','Orders Service','API Spec','Exports inherit active list filters. Columns include order ID, timestamp, status, and paid amount. Empty results keep the header row.'],
 ['Mobile regression checklist','Mobile App','QA Guide','Cover weak-network login, expired sessions, and retries. Record device model, OS version, and reproducible steps.'],
 ['Release & rollback runbook','Release Ops','Runbook','Confirm change scope and version, verify backups, check service health, and retain a rollback path to the last known good build.']
];
const setup = [
 ['Prepare local runtime','Install WSL 2, Ubuntu, and Persona, and configure the Windows execution runtime.'],
 ['Connect Lark or Feishu','Scan QR codes to authorize both the command bot and delivery bot.'],
 ['Sign in to model accounts','Complete planner and worker sign-in on official provider pages by role.'],
 ['Verify connections','Test model calls, bot permissions, and the isolated worker runtime.'],
 ['Confirm workspace scope','Review allowed repositories and context access before enabling the service.'],
 ['Open your workbench','Send your first command in Lark and track execution in Studio.']
];
const scenes = [
 ['Task received—scoping work','I will export orders using active filters and localized column headers. Inspecting the existing endpoint and table logic first.',['Confirm scope and acceptance criteria']],
 ['Split into three work packages','Implementation and QA are tracked independently, followed by peer review.',['Add CSV export endpoint','Wire export button in orders table','Prepare regression test cases']],
 ['Caught a missing edge case','When filters match zero rows, the CSV omits the header row. Routed back to the builder for a fix and re-test.',['Verify filtered results','Add empty-list regression test']],
 ['Order export is ready','Filtered orders export cleanly with localized headers and verified empty-state handling.',['12 tests passed','Independent review approved','Change summary generated']]
];
const roles = ['Intake','Dispatch','Peer Review','Delivery'];
const names = {overview:'Overview',tasks:'Tasks',models:'Models & Roles',wiki:'Team Knowledge',activity:'Activity Log',setup:'Setup Guide'};
const colors = ['#ff884e','#669fff','#af90ff','#49d3a2'];
let page='overview', filter=-1, selected=-1, activeStep=0, interval=null;
function spark(i) {
  const curves = [
    'M1 30 Q6 31 10 27 T20 24 T31 21 T40 24 T50 21 T61 16 T72 17 T82 12 T91 13 T101 8 T113 4',
    'M1 28 C10 19 13 32 24 21 S35 22 42 18 S50 9 60 17 S74 24 82 17 S90 18 97 12 S104 6 113 7',
    'M1 26 C10 27 11 22 17 23 S27 28 32 21 S39 8 46 14 S55 23 62 19 S71 12 77 13 S85 19 92 14 S99 5 104 8 S110 10 113 8',
    'M1 29 C10 31 11 20 19 23 S28 24 35 19 S46 24 51 20 S56 12 63 15 S74 18 81 12 S89 11 95 10 S106 4 113 5'
  ];
  return `<svg class="spark" viewBox="0 0 115 42" fill="none" aria-hidden="true">
    <defs><linearGradient id="g${i}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${colors[i]}" stop-opacity=".33"/><stop offset="1" stop-color="${colors[i]}" stop-opacity="0"/></linearGradient></defs>
    <path d="${curves[i]} L113 42 H1 Z" fill="url(#g${i})"/><path d="${curves[i]}" stroke="${colors[i]}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}
function jobRow(job){
  const [title,actor,state,time,summary,mark]=job;
  const [avatar,engine]=assignees[actor];
  return `<button class="job" type="button" data-job="${jobs.indexOf(job)}">
   <span>${icon(mark)}${title}</span><span class="engine">${brand(avatar)}${engine}</span>
   <span class="state state-${state}"><i></i>${statuses[state]}</span><time>${time}</time>${icon('ChevronRight')}</button>`;
}
function personRow([logo,title,role,desc]){
  return `<div class="person">${brand(logo)}<div><b>${title}</b><small>${role}</small></div><span class="online" title="Connected"></span></div>`;
}
function overview(){
  const metrics = [['Today',jobs.length,'Layers',-1],['Running',jobs.filter(j=>j[2]===0).length,'Activity',0],['Review',jobs.filter(j=>j[2]===1).length,'Clock3',1],['Done',jobs.filter(j=>j[2]===2).length,'CircleCheck',2]];
  return `<div class="metrics">${metrics.map(([label,num,mark,target],i)=>
    `<button data-filter="${target}" style="--line-color:${colors[i]}" aria-label="${label}: ${num} items, view list"><span>${icon(mark)}${label}</span><strong>${num}</strong>${spark(i)}</button>`).join('')}</div>
    <div class="dash-grid">
      <section class="mock-panel">
        <div class="ptitle"><h3>Recent tasks</h3><button class="tiny" data-goto="tasks">View all ${icon('ArrowRight')}</button></div>
        ${jobs.slice(0,4).map(jobRow).join('')}
      </section>
      <section class="mock-panel">
        <div class="ptitle"><h3>Agents</h3><button class="tiny" data-goto="models">Roles ${icon('ArrowRight')}</button></div>
        ${assignees.map(personRow).join('')}
      </section>
    </div>`;
}
function taskView(){
  if (selected!==-1){
    const [title,who,state,time,description]=jobs[selected];
    return `<div class="mock-panel task-open">
      <button class="tiny" data-back>${icon('ArrowLeft')} Back to tasks</button>
      <h3>${title}</h3>
      <div class="detail-meta"><span class="state state-${state}"><i></i>${statuses[state]}</span>${brand(assignees[who][0])}${assignees[who][1]} · ${time}</div>
      <p>${description}</p>
      <div class="progress-steps">${['Intake','Execution','Peer Review','Delivery'].map((s,k)=>
          `<span class="${k<([who===2?3:2,3,4][state])?'ok':''}">${icon('CircleCheck')}${s}</span>`).join('')}</div>
    </div>`;
  }
  const shown = jobs.filter(t=>filter===-1||t[2]===filter);
  return `<div class="mock-filter">${['All',...statuses].map((label,i)=>
    `<button data-filter="${i-1}" aria-pressed="${filter===i-1}">${label}</button>`).join('')}</div>
    <section class="mock-panel"><div class="ptitle"><h3>Today's tasks · ${shown.length} matching</h3></div>${shown.map(jobRow).join('')}</section>`;
}
function documents(q=''){
  const items=articles.filter(a=>a.join(' ').toLowerCase().includes(q.toLowerCase().trim()));
  return items.map(([label,project,type,section])=>
    `<details class="article"><summary>${icon('FileText')} ${label}<small>${project} · ${type}</small>${icon('ChevronDown')}</summary><p>${section}</p></details>`).join('') || '<p class="empty">No matching docs—try “order” or “regression”.</p>';
}
function otherView(){
  if(page==='models')return `<div class="model-list">${assignees.map(a=>
    `<section class="mock-panel">${personRow(a)}<p>${a[3]}</p></section>`).join('')}</div>
    <div class="mock-info">${icon('Workflow')} Roles can be configured per project. Available models and quotas depend on your signed-in local tools.</div>`;
  if(page==='wiki')return `<label class="mock-input">${icon('Search')}<input id="demo-search" type="search" placeholder="Search sample docs, e.g. order" aria-label="Search sample docs"></label><section id="demo-docs" class="mock-panel">${documents()}</section>`;
  if(page==='activity')return `<section class="mock-panel log"><div class="ptitle"><h3>Order export · Work package log</h3></div>
    ${[['14:26','Antigravity','Verifying filtered export results'],['14:22','Codex','Prepared 12 regression test cases'],['14:18','Antigravity','Completed export endpoint implementation'],['14:12','Claude Code','Split work packages and acceptance criteria'],['14:10','Lark','Received order export request']].map(([t,n,v],i)=>
    `<div><time>${t}</time>${icon(i?'CircleCheck':'Activity')}<b>${n}</b><span>${v}</span></div>`).join('')}</section>`;
  return `<div class="setup-tiles">${setup.map(([title,desc],i)=>`<article class="mock-panel"><b>0${i+1}</b><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div>`;
}
function draw(focus=false){
  $$('.rail [data-page]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===page));
  desk.innerHTML=`<div class="desk-head"><h2 tabindex="-1">${names[page]}</h2><span><i class="online"></i>Local service healthy</span></div>`+
    (page==='overview'?overview():page==='tasks'?taskView():otherView());
  desk.scrollTop=0;
  if(focus) $('h2',desk).focus({preventScroll:true});
}
function go(view,nextFilter=-1,job=-1){
  page=view;filter=nextFilter;selected=job;
  draw(true);
  if(!full.open && (frame.getBoundingClientRect().top<60 || frame.getBoundingClientRect().bottom>innerHeight+8))
    here('preview').scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
}
frame.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.page||b.dataset.goto)go(b.dataset.page||b.dataset.goto);
 else if(b.hasAttribute('data-filter'))go('tasks',Number(b.dataset.filter));
 else if(b.hasAttribute('data-job'))go('tasks',filter,Number(b.dataset.job));
 else if(b.hasAttribute('data-back'))go('tasks',filter);
});
desk.addEventListener('input',e=>{
 if(e.target.id==='demo-search')here('demo-docs').innerHTML=documents(e.target.value);
});
draw();
function updateStep(k){
  activeStep=k;
  $$('.flow-list button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  const [title,message,items]=scenes[k];
  $('#dialogue').innerHTML=`<div class="bubble">Add a CSV export to the orders list, preserving active filters and localized column headers.</div>
    <div class="bot-msg"><img src="assets/icon.png" alt="" width="27" height="27"><div>
      <small>Hub Studio · ${roles[k]}</small>
      <div class="reply"><h3>${icon(k===3?'CircleCheck':'MessageCircle')}${title}</h3><p>${message}</p>
      ${items.map((label,i)=>`<div class="reply-line">${icon(k===1?'CircleDot':k===2&&i===1?'Clock3':'Check')}${label}</div>`).join('')}
      </div></div></div>`;
  $('#steps').innerHTML=roles.map((_,n)=>'<i class="'+(k===n?'active':'')+'"></i>').join('');
  $('#nextStep').innerHTML=k===3?'Restart '+icon('RotateCcw'):'Next '+icon('ArrowRight');
}
function stopDemo(){
  clearInterval(interval);
  interval=null;
  $('#play').innerHTML=icon('Play')+'Auto play';
}
$$('.flow-list button').forEach((b,i)=>b.addEventListener('click',()=>{stopDemo();updateStep(i)}));
$('#nextStep').addEventListener('click',()=>{stopDemo();updateStep((activeStep+1)%scenes.length)});
$('#play').addEventListener('click',()=>{
  if(interval){stopDemo();return}
  if(activeStep===3)updateStep(0);
  $('#play').innerHTML=icon('Pause')+'Pause';
  interval=setInterval(()=>{updateStep(activeStep+1);if(activeStep===3)stopDemo()},3800);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopDemo()});
updateStep(0);

const burger=$('.hamburger');
function menu(open){
  burger.setAttribute('aria-expanded',String(open));
  burger.innerHTML=icon(open?'X':'Menu');
  burger.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  $('#navigation').classList.toggle('open',open);
}
burger.addEventListener('click',e=>{
  const open=burger.getAttribute('aria-expanded')!=='true';
  menu(open);
  if(open&&e.detail===0)$('#navigation a').focus();
});
document.addEventListener('click',e=>{if(!e.composedPath().includes(burger)&&burger.getAttribute('aria-expanded')==='true')menu(false)});
document.addEventListener('focusin',e=>{if(!$('.site-head').contains(e.target)&&burger.getAttribute('aria-expanded')==='true')menu(false)});
matchMedia('(min-width: 961px)').addEventListener('change',()=>menu(false));
const expand=$('#expand');
function windowControl(large){
  expand.innerHTML=icon(large?'Minimize2':'Maximize2');
  expand.title=large?'Collapse preview':'Expand preview';
  expand.setAttribute('aria-label',expand.title);
}
expand.addEventListener('click',()=>{
  if(full.open){full.close();restorePreview();return}
  $('.preview').style.minHeight=here('preview').offsetHeight+'px';
  windowControl(true);
  full.append(frame);
  full.showModal();
  expand.focus({preventScroll:true});
});
function restorePreview(){
  if(full.open||frame.parentNode!==full)return;
  windowControl(false);
  here('preview').append(frame);
  here('preview').style.minHeight='';
  expand.focus({preventScroll:true});
}
full.addEventListener('close',restorePreview);
full.addEventListener('cancel',e=>{e.preventDefault();full.close();restorePreview()});
$$('[data-demo]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.demo)));
// Copy directly from the preview while the click still has clipboard access.
const install = $('#ai-install');
$('a[href="#upgrade-help"]').addEventListener('click',()=>{here('upgrade-help').open=true});
const installTitle = $('#install-title'), installIntro = $('#install-intro');
const promptLabel = $('#prompt-label'), promptStatus = $('#prompt-status');
const promptCopy = $('#copy-prompt');
const languages = $$('[data-language]', install);
const promptLabels = {
  en: {
    title: installTitle.textContent, intro: installIntro.textContent,
    installer:'Download for Windows', checksum:'SHA-256 file',
    preview: promptLabel.textContent, copy: promptCopy.textContent.trim(),
    done: 'Copied. Paste into your AI assistant.', manual: 'Copy the selected prompt below manually.'
  },
  'zh-CN': {
    title: '让 AI 帮你安装',
    installer:'下载 Windows 安装包', checksum:'SHA-256 校验文件',
    intro: '把提示词粘贴给电脑上的 AI 助手，让它核对安装环境、升级条件和文件。登录、授权和重启由你完成。',
    preview: '提示词预览', copy: '复制 AI 安装提示词',
    done: '已复制，粘贴给 AI', manual: '请手动复制下方已选中的提示词。'
  }
};
function setPromptLanguage(lang) {
  const labels = promptLabels[lang];
  install.lang = lang;
  languages.forEach(button => {
    const selected = button.dataset.language === lang;
    button.setAttribute('aria-pressed', String(selected));
    here('prompt-' + button.dataset.language).hidden = !selected;
  });
  installTitle.textContent = labels.title;
  installIntro.textContent = labels.intro;
  promptLabel.textContent = labels.preview;
  here('prompt-installer').textContent=labels.installer;
  here('prompt-checksum').textContent=labels.checksum;
  promptCopy.innerHTML = icon('Copy') + labels.copy;
  promptStatus.textContent = '';
}
languages.forEach(button => button.addEventListener('click', () => setPromptLanguage(button.dataset.language)));
async function copyPrompt(shortcut) {
  // Respect the language selected in the install preview on every copy button.
  const labels = promptLabels[install.lang];
  const field = here('prompt-' + install.lang);
  try {
    await navigator.clipboard.writeText(field.value);
    if (shortcut) {
      shortcut.innerHTML = icon('Check') + (install.lang === 'en' ? 'Prompt copied' : '提示词已复制');
      clearTimeout(shortcut.timer);
      shortcut.timer = setTimeout(() => shortcut.innerHTML = icon('Copy') + 'Copy AI install prompt', 3200);
    } else if (!field.hidden) {
      promptStatus.textContent = labels.done;
    }
  } catch {
    if (field.hidden) return;
    if (shortcut) shortcut.innerHTML = icon('Copy') + 'Copy AI install prompt';
    promptStatus.textContent = labels.manual;
    field.focus({preventScroll:true});
    field.select();
    field.scrollTop = 0;
    field.scrollIntoView({block:'center',behavior:'instant'});
  }
}
$$('.copy-install').forEach(button => button.addEventListener('click', () => copyPrompt(button)));
promptCopy.addEventListener('click', () => copyPrompt());

const modalTitles={verify:'Verify installer',architecture:'Local Architecture',coffee:'Support development',help:'Support & Contact',quick:'Quick jump'};
const shortcuts=[['Interactive Preview','preview'],['Workflow','reel'],['Decision Cards','decisions'],['Core Features','features'],['Task Follow-up & Quota','follow-up'],['Task Queue & Slots','queue-demo'],['Knowledge Search','flash-mount'],['System Architecture','architecture'],['Quick Start','wizard'],['AI Install Prompt','ai-install'],['FAQ','faq'],['Download Desktop','download'],['Support','support']];
function quickLinks(q=''){
  const term=q.trim().toLowerCase();
  return shortcuts.filter(([label])=>label.toLowerCase().includes(term)).map(([label,id])=>
    `<a href="#${id}">${label}${icon('ArrowRight')}</a>`).join('')||'<p>No matching sections</p>';
}
function showModal(key){
  if(popup.open||full.open)return;
  menu(false);
  here('pop-title').textContent=modalTitles[key];
  const content=here('pop-body');
  if(key==='quick'){
    content.innerHTML='<input id="quick" type="search" autocomplete="off" placeholder="Jump to section" aria-label="Jump to section"><div class="jump">'+quickLinks()+'</div>';
    here('quick').oninput=e=>$('.jump').innerHTML=quickLinks(e.target.value);
    here('quick').onkeydown=e=>{
      if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('.jump a')?.click()}
      if(e.key==='ArrowDown')$('.jump a')?.focus();
    };
  }else{
    content.replaceChildren(here(key==='architecture'?'architecture-info':key).content.cloneNode(true));
  }
  popup.showModal();
  if(key==='quick')here('quick').focus();
}
$$('[data-modal]').forEach(b=>b.addEventListener('click',()=>showModal(b.dataset.modal)));
$('#shortcut').addEventListener('click',()=>showModal('quick'));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&burger.getAttribute('aria-expanded')==='true'){menu(false);burger.focus()}
  if(e.ctrlKey&&e.key.toLowerCase()==='k'&&!full.open&&!$('#tour').open){
    e.preventDefault();
    if(popup.open)popup.close();else showModal('quick');
  }
});
for(const modal of [popup,full])modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
popup.addEventListener('click',async e=>{
  if(e.target.closest('[data-close],.jump a'))popup.close();
  const btn=e.target.closest('[data-copy]');
  if(!btn)return;
  const value=btn.previousElementSibling;
  try{
    await navigator.clipboard.writeText(value.textContent.trim());
    btn.innerHTML=icon('Check')+'Copied';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(value);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    btn.textContent='Copy manually';
  }
  clearTimeout(btn.timer);
  btn.timer=setTimeout(()=>btn.innerHTML=icon('Copy')+'Copy',2500);
});

// Local demonstration of three task checks. It sends no message or request.
const examples206 = {
  reply: {
    title: 'Check the sign-in report',
    action: 'Nudge planner', done: 'Reply verified',
    before: ['Waiting for confirmation', 'The investigation is complete. Check whether the answer reached the requester.'],
    after: ['Closed · Delivery confirmed', 'The planner found a matching reply. No second message or approval card was needed.']
  },
  priority: {
    title: 'Fix an export error',
    action: 'Set priority to P0', done: 'Priority updated',
    before: ['P2 · Third in line', 'Two routine jobs are ahead of this fix. Move it to the front of the eligible queue.'],
    after: ['P0 · Next eligible job', 'The fix and its eligible subtasks move ahead of regular work. Active jobs keep their slots.']
  },
  quota: {
    title: 'Check the default account',
    action: 'Refresh quota', done: 'Quota refreshed',
    before: ['Waiting for quota · 3% left', 'The weekly allowance may have reset. Check the signed-in account for a fresh reading.'],
    after: ['Available · 96% left', 'The provider confirmed capacity. Eligible jobs may resume on this account once a slot opens.']
  }
};
let activeExample = 'reply';
function showCheck(completed) {
  const example = examples206[activeExample];
  const [status, description] = completed ? example.after : example.before;
  const screen = here('follow-case');
  screen.classList.toggle('confirmed', completed);
  $('h4', screen).textContent = example.title;
  $('.follow-status', screen).textContent = status;
  $('p', screen).textContent = description;
  const action = here('follow-action');
  action.textContent = completed ? example.done : example.action;
  action.disabled = completed;
  if (!motion.matches && screen.animate)
    screen.animate([{opacity:.45, transform:'translateY(4px)'},{opacity:1, transform:'none'}], {duration:230, easing:'ease-out'});
}
const sampleButtons = $$('.follow-switch button');
sampleButtons.forEach(button => button.addEventListener('click', () => {
  if (button.dataset.case === activeExample) return;
  activeExample = button.dataset.case;
  sampleButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  showCheck(false);
}));
here('follow-action').addEventListener('click', () => showCheck(true));
here('follow-reset').addEventListener('click', () => showCheck(false));
