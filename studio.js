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
  ['claude','Claude Code','任务规划','梳理需求和验收范围，安排开发与复审。'],
  ['agy','Antigravity','开发执行','按工作包修改代码并运行项目测试。'],
  ['codex','Codex','独立审查','核对代码差异和测试证据，反馈待修正的问题。']
];
const statuses = ['进行中','待确认','已完成'];
const jobs = [
  ['订单列表支持导出 CSV',1,0,'14:26','已完成导出接口，正在核对筛选条件和空列表行为。','CodeXml'],
  ['修复移动端登录超时',2,0,'14:18','修复已提交，复审助手正在检查慢速网络下的重试次数。','ShieldCheck'],
  ['整理支付回调测试用例',0,1,'14:02','测试用例已整理，等待确认退款回调的边界条件。','FileText'],
  ['更新组件库使用文档',0,2,'13:48','已检查示例代码和文档链接，文档更新完成。','BookOpen'],
  ['优化商品图片加载速度',1,2,'13:30','缩略图已按需加载，移动端与桌面端回归测试通过。','Zap'],
  ['核对搜索接口兼容性',2,2,'11:20','已验证旧版客户端与新增筛选参数兼容。','GitPullRequest']
];
const doneExamples=['商品库存筛选','购物车合并逻辑','移动端导航','订单状态同步','注册流程','分页组件','批量导入校验','结算接口','权限提示','按月统计','搜索历史','商品详情缓存','地址簿排序','消息角标','价格展示','主题配色','异常页文案','首页空状态'];
doneExamples.forEach((title,i)=>{
  const who=i%3;
  const t=665-i*10;
  jobs.push([title+'回归检查',who,2,String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),'回归记录与预期一致，已完成检查。','CircleCheck']);
});
const articles = [
 ['团队开发规范','代码仓库','分支与提交','每个需求使用独立分支。开发完成后，在合并请求中附上变更摘要、测试记录和回退方案。'],
 ['订单导出字段定义','订单服务','API 文档','导出列表沿用当前筛选条件。字段包括订单编号、下单时间、状态和实付金额。空结果只保留列标题。'],
 ['移动端回归清单','移动应用','测试规范','覆盖弱网登录、会话过期与重试。记录设备、系统版本和可复现的执行步骤。'],
 ['上线检查与回退流程','发布流程','运维手册','核对变更范围与版本，确认备份可用，检查服务状态，并保留上一个可用版本的回退入口。']
];
const setup = [
 ['准备本机环境','安装 WSL 2、Ubuntu 和 Persona，准备 Windows 执行环境。'],
 ['连接飞书或 Lark','扫码授权指挥机器人和交付机器人。'],
 ['登录模型账号','按选择的角色在官方页面完成主脑与执行器授权。'],
 ['验证连接','测试模型请求、机器人权限和执行环境。'],
 ['确认工作范围','核对项目目录和上下文权限，再启用服务。'],
 ['进入工作台','在飞书发出第一条指令，回到工作台查看进度。']
];
const scenes = [
 ['收到任务，准备拆分','我会按当前筛选条件导出订单，保留中文列名。先检查现有接口和列表逻辑。',['确认范围和验收条件']],
 ['已拆分为三个工作包','开发和测试各自跟踪，最后由另一位助手复核。',['新增 CSV 导出接口','在列表页接入导出按钮','准备回归用例']],
 ['发现一处遗漏','筛选结果为空时，导出的 CSV 缺少列标题。已退回开发助手修正，补测通过后再交付。',['核对筛选结果','补测空列表行为']],
 ['订单导出功能已完成','现在可以导出筛选后的订单，中文列名和空列表均已验证。',['12 项测试通过','独立审查通过','已生成变更摘要']]
];
const roles = ['接收需求','拆分任务','复审反馈','交付结果'];
const names = {overview:'工作总览',tasks:'任务看板',models:'模型与分工',wiki:'团队知识库',activity:'运行记录',setup:'部署向导'};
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
  return `<div class="person">${brand(logo)}<div><b>${title}</b><small>${role}</small></div><span class="online" title="已连接"></span></div>`;
}
function overview(){
  const metrics = [['今日任务',jobs.length,'Layers',-1],['进行中',jobs.filter(j=>j[2]===0).length,'Activity',0],['待确认',jobs.filter(j=>j[2]===1).length,'Clock3',1],['已完成',jobs.filter(j=>j[2]===2).length,'CircleCheck',2]];
  return `<div class="metrics">${metrics.map(([label,num,mark,target],i)=>
    `<button data-filter="${target}" style="--line-color:${colors[i]}" aria-label="${label} ${num} 项，查看列表"><span>${icon(mark)}${label}</span><strong>${num}</strong>${spark(i)}</button>`).join('')}</div>
    <div class="dash-grid">
      <section class="mock-panel">
        <div class="ptitle"><h3>最近任务</h3><button class="tiny" data-goto="tasks">查看全部 ${icon('ArrowRight')}</button></div>
        ${jobs.slice(0,4).map(jobRow).join('')}
      </section>
      <section class="mock-panel">
        <div class="ptitle"><h3>协作成员</h3><button class="tiny" data-goto="models">分工 ${icon('ArrowRight')}</button></div>
        ${assignees.map(personRow).join('')}
      </section>
    </div>`;
}
function taskView(){
  if (selected!==-1){
    const [title,who,state,time,description]=jobs[selected];
    return `<div class="mock-panel task-open">
      <button class="tiny" data-back>${icon('ArrowLeft')} 返回任务列表</button>
      <h3>${title}</h3>
      <div class="detail-meta"><span class="state state-${state}"><i></i>${statuses[state]}</span>${brand(assignees[who][0])}${assignees[who][1]} · ${time}</div>
      <p>${description}</p>
      <div class="progress-steps">${['任务接收','分工执行','独立审查','结果交付'].map((s,k)=>
          `<span class="${k<([who===2?3:2,3,4][state])?'ok':''}">${icon('CircleCheck')}${s}</span>`).join('')}</div>
    </div>`;
  }
  const shown = jobs.filter(t=>filter===-1||t[2]===filter);
  return `<div class="mock-filter">${['全部',...statuses].map((label,i)=>
    `<button data-filter="${i-1}" aria-pressed="${filter===i-1}">${label}</button>`).join('')}</div>
    <section class="mock-panel"><div class="ptitle"><h3>今日任务 · ${shown.length} 项匹配</h3></div>${shown.map(jobRow).join('')}</section>`;
}
function documents(q=''){
  const items=articles.filter(a=>a.join(' ').toLowerCase().includes(q.toLowerCase().trim()));
  return items.map(([label,project,type,section])=>
    `<details class="article"><summary>${icon('FileText')} ${label}<small>${project} · ${type}</small>${icon('ChevronDown')}</summary><p>${section}</p></details>`).join('') || '<p class="empty">没有匹配的样例，试试「订单」或「回归」。</p>';
}
function otherView(){
  if(page==='models')return `<div class="model-list">${assignees.map(a=>
    `<section class="mock-panel">${personRow(a)}<p>${a[3]}</p></section>`).join('')}</div>
    <div class="mock-info">${icon('Workflow')} 角色可按项目分配。模型和可用额度取决于本机登录的工具。</div>`;
  if(page==='wiki')return `<label class="mock-input">${icon('Search')}<input id="demo-search" type="search" placeholder="搜索示例文档，如「订单」" aria-label="搜索示例文档"></label><section id="demo-docs" class="mock-panel">${documents()}</section>`;
  if(page==='activity')return `<section class="mock-panel log"><div class="ptitle"><h3>订单导出 · 工作包记录</h3></div>
    ${[['14:26','Antigravity','正在核对筛选结果'],['14:22','Codex','已准备 12 项回归用例'],['14:18','Antigravity','完成导出接口开发'],['14:12','Claude Code','拆分任务并明确验收条件'],['14:10','飞书','收到订单导出需求']].map(([t,n,v],i)=>
    `<div><time>${t}</time>${icon(i?'CircleCheck':'Activity')}<b>${n}</b><span>${v}</span></div>`).join('')}</section>`;
  return `<div class="setup-tiles">${setup.map(([title,desc],i)=>`<article class="mock-panel"><b>0${i+1}</b><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div>`;
}
function draw(focus=false){
  $$('.rail [data-page]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===page));
  desk.innerHTML=`<div class="desk-head"><h2 tabindex="-1">${names[page]}</h2><span><i class="online"></i>本机运行正常</span></div>`+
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
  $('#dialogue').innerHTML=`<div class="bubble">给订单列表加一个 CSV 导出，保留当前筛选条件和中文列名。</div>
    <div class="bot-msg"><img src="assets/icon.png" alt="" width="27" height="27"><div>
      <small>Hub Studio · ${roles[k]}</small>
      <div class="reply"><h3>${icon(k===3?'CircleCheck':'MessageCircle')}${title}</h3><p>${message}</p>
      ${items.map((label,i)=>`<div class="reply-line">${icon(k===1?'CircleDot':k===2&&i===1?'Clock3':'Check')}${label}</div>`).join('')}
      </div></div></div>`;
  $('#steps').innerHTML=roles.map((_,n)=>'<i class="'+(k===n?'active':'')+'"></i>').join('');
  $('#nextStep').innerHTML=k===3?'从头开始 '+icon('RotateCcw'):'下一步 '+icon('ArrowRight');
}
function stopDemo(){
  clearInterval(interval);
  interval=null;
  $('#play').innerHTML=icon('Play')+'自动演示';
}
$$('.flow-list button').forEach((b,i)=>b.addEventListener('click',()=>{stopDemo();updateStep(i)}));
$('#nextStep').addEventListener('click',()=>{stopDemo();updateStep((activeStep+1)%scenes.length)});
$('#play').addEventListener('click',()=>{
  if(interval){stopDemo();return}
  if(activeStep===3)updateStep(0);
  $('#play').innerHTML=icon('Pause')+'暂停演示';
  interval=setInterval(()=>{updateStep(activeStep+1);if(activeStep===3)stopDemo()},3800);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopDemo()});
updateStep(0);

const burger=$('.hamburger');
function menu(open){
  burger.setAttribute('aria-expanded',String(open));
  burger.innerHTML=icon(open?'X':'Menu');
  burger.setAttribute('aria-label',open?'关闭导航':'打开导航');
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
  expand.title=large?'退出放大':'放大预览';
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
  'zh-CN': {
    title: installTitle.textContent, intro: installIntro.textContent,
    installer:'下载 Windows 安装包', checksum:'SHA-256 校验文件',
    preview: promptLabel.textContent, copy: promptCopy.textContent.trim(),
    done: '已复制，粘贴给 AI', manual: '请手动复制下方已选中的提示词。'
  },
  en: {
    title: 'Install with AI',
    installer:'Download for Windows', checksum:'SHA-256 file',
    intro: 'Paste the prompt into your AI assistant. It can check this PC, upgrade eligibility and the installer. You handle sign-in, approvals and restarts.',
    preview: 'Preview', copy: 'Copy install prompt',
    done: 'Copied. Paste into your AI assistant.', manual: 'Copy the selected prompt below manually.'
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
  if (shortcut) setPromptLanguage('zh-CN');
  const labels = promptLabels[install.lang];
  const field = here('prompt-' + install.lang);
  try {
    await navigator.clipboard.writeText(field.value);
    if (shortcut) {
      shortcut.innerHTML = icon('Check') + labels.done;
      clearTimeout(shortcut.timer);
      shortcut.timer = setTimeout(() => shortcut.innerHTML = icon('Copy') + labels.copy, 3200);
    } else if (!field.hidden) {
      promptStatus.textContent = labels.done;
    }
  } catch {
    if (field.hidden) return;
    if (shortcut) shortcut.innerHTML = icon('Copy') + labels.copy;
    promptStatus.textContent = labels.manual;
    field.focus({preventScroll:true});
    field.select();
    field.scrollTop = 0;
    field.scrollIntoView({block:'center',behavior:'instant'});
  }
}
$$('.copy-install').forEach(button => button.addEventListener('click', () => copyPrompt(button)));
promptCopy.addEventListener('click', () => copyPrompt());

const modalTitles={verify:'校验安装包',architecture:'本机工作架构',coffee:'支持作者',help:'支持与交流',quick:'快捷跳转'};
const shortcuts=[['产品预览','preview'],['工作流程','reel'],['按钮卡片','decisions'],['核心能力','features'],['任务队列与名额','queue-demo'],['文档检索','flash-mount'],['系统架构','architecture'],['快速上手','wizard'],['AI 安装提示词','ai-install'],['常见问题','faq'],['下载桌面版','download'],['支持与交流','support']];
function quickLinks(q=''){
  return shortcuts.filter(([label])=>label.includes(q.trim())).map(([label,id])=>
    `<a href="#${id}">${label}${icon('ArrowRight')}</a>`).join('')||'<p>没有匹配的栏目</p>';
}
function showModal(key){
  if(popup.open||full.open)return;
  menu(false);
  here('pop-title').textContent=modalTitles[key];
  const content=here('pop-body');
  if(key==='quick'){
    content.innerHTML='<input id="quick" type="search" autocomplete="off" placeholder="查找页面栏目" aria-label="查找页面栏目"><div class="jump">'+quickLinks()+'</div>';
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
    btn.innerHTML=icon('Check')+'已复制';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(value);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    btn.textContent='请手动复制';
  }
  clearTimeout(btn.timer);
  btn.timer=setTimeout(()=>btn.innerHTML=icon('Copy')+'复制',2500);
});
