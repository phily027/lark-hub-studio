/* Progressive enhancement. The product preview is local sample data, not a live connection. */
(() => {
  const tour=$('#tour'), film=$('#film'), launch=$('#start-tour');
  const slot=$('#card-slot'), caption=$('#caption');
  const answers = {
    choice:[['A','CSV'],['B','Excel'],['C','两种都要']],
    review:[['approve','同意'],['reject','拒绝'],['modify','要求修改']]
  };
  const decisionTitle={choice:'订单列表需要哪种导出格式？',review:'确认将导出功能交给测试团队？'};
  const explanation={
    choice:'导出文件会保留当前筛选条件。请选择你希望团队使用的格式。',
    review:'开发和独立审查已完成，12 项回归测试通过。确认后交给测试团队验收。'
  };
  const labelFor=([id,label])=>id.length===1?id+' · '+label:label;
  const doneColor={reject:'red',modify:'amber'};
  function choiceCard(type,answer,staticView=false){
    const status=answer?({approve:'已批准',reject:'已拒绝',modify:'已要求修改'}[answer[0]]||'已选择 '+labelFor(answer)):'请选择一项';
    const actions=answers[type].map((item,i)=>{
      const state=item[0]==='reject'?'negative':i===0&&type==='review'?'main-action':'';
      const tag=staticView?'span':'button';
      const attr=staticView?'':' type="button" data-choice="'+i+'"';
      return '<'+tag+attr+' class="'+state+'">'+labelFor(item)+'</'+tag+'>';
    }).join('');
    return `<div class="decision-card ${answer?doneColor[answer[0]]||'green':''}">
      <div class="decision-title"><b>${decisionTitle[type]}</b><small>${status}</small></div>
      <div class="decision-message">${explanation[type]}</div>
      ${answer?`<div class="card-confirm">${icon('CircleCheck')} 已记录 · 示例任务已同步</div>`:
        `<div class="option-row">${actions}</div>`}
    </div>`;
  }

  let which='choice',picked=false;
  function renderChoice(type){
    which=type;picked=false;
    $$('.sample-switch button').forEach(btn=>btn.setAttribute('aria-pressed',String(type===btn.dataset.example)));
    slot.innerHTML=choiceCard(type);
    caption.textContent='等待你选择';
    $('#reset-card').disabled=true;
  }
  $$('.sample-switch button').forEach(btn=>btn.addEventListener('click',()=>renderChoice(btn.dataset.example)));
  slot.addEventListener('click',event=>{
    const btn=event.target.closest('[data-choice]');
    if(!btn||picked)return;
    picked=true;
    const item=answers[which][Number(btn.dataset.choice)];
    slot.innerHTML=choiceCard(which,item);
    caption.textContent={approve:'已交给测试团队',reject:'已停止，不再执行',modify:'等待补充修改意见'}[item[0]]||'主脑已收到方案 '+item[0];
    $('#reset-card').disabled=false;
    if(event.detail===0)$('#reset-card').focus({preventScroll:true});
  });
  $('#reset-card').addEventListener('click',()=>{renderChoice(which);$('[data-choice]',slot).focus({preventScroll:true})});
  renderChoice(which);

  // The ten samples are independent. A lower limit changes admissions only.
  const demo=$('#queue-demo'), limit=$('#queue-limit'), apply=$('#queue-apply');
  const load=$('#queue-load'), next=$('#queue-next');
  const samples=Array.from({length:10},(_,i)=>{
    const item=document.createElement('span');
    item.textContent=String(i+1).padStart(2,'0');
    $('.queue-strip',demo).append(item);
    return item;
  });
  let configured=4, running=4, completed=0, high=false;
  function updateQueue(){
    const available=high?configured-1:configured;
    running=Math.max(running,Math.min(available,samples.length-completed));
    const waiting=samples.length-completed-running;
    apply.disabled=Number(limit.value)===configured;
    next.disabled=!running;
    load.setAttribute('aria-pressed',String(high));
    samples.forEach((node,i)=>{
      node.className=i<completed?'finished':i<completed+running?'active':'';
    });
    $('#queue-running').textContent=running;
    $('#queue-done').textContent=completed;
    $('#queue-waiting').textContent=waiting;
    let message=high?'模拟持续高负载，常规上限从 '+configured+' 暂降至 '+available+'。':'当前上限为 '+available+'。';
    if(!running)message+='全部完成，点「重置」可重新体验。';
    else if(running>available)message+=running+' 项继续执行'+(waiting?'，再完成 '+(running-available+1)+' 项才有空位。':'。');
    else if(!waiting)message+='剩余工作包都在执行。';
    else message+='每完成一项，下一项就能开始。';
    $('#queue-result').textContent=message;
  }
  limit.addEventListener('change',()=>{apply.disabled=Number(limit.value)===configured});
  apply.addEventListener('click',()=>{configured=Number(limit.value);updateQueue()});
  load.addEventListener('click',()=>{high=!high;updateQueue()});
  next.addEventListener('click',()=>{
    if(!running)return;
    completed++;running--;updateQueue();
  });
  $('#queue-reset').addEventListener('click',()=>{
    configured=4;running=4;completed=0;high=false;limit.value='4';updateQueue();
  });
  updateQueue();
  $('.queue-example',demo).hidden=false;

  const story = [
    {title:'在飞书里说清目标',body:'把期望的结果和验收条件直接告诉指挥机器人。',content:()=>`
      <div class="clip-brief"><div class="clip-label">${brand('lark')} 飞书 · 指挥机器人</div>
      <div class="brief-text">给订单列表加个导出按钮，<br><b>保留筛选条件和中文列名。</b></div>
      <div class="clip-answer"><img width="23" height="23" alt="" src="assets/icon.png"> 收到，正在整理需求。<i></i></div></div>`},
    {title:'关键选择，由你决定',body:'直接点选方案，结果写回原卡，桌面端同步更新。',content:()=>`
      <div class="clip-card">${choiceCard('choice',null,true)}</div>`,after:()=>{
        const card=$('.clip-card',film);
        if(card)card.innerHTML=choiceCard('choice',answers.choice[1],true);
      }},
    {title:'开发与复审分开进行',body:'每个工作包都有执行记录。另一位助手独立检查改动。',content:()=>`
      <div class="crew">${assignees.map(([logo,name,role],i)=>`<div style="--order:${i}">${brand(logo)}<span><b>${name}</b><small>${role}</small></span>${icon(i===2?'GitPullRequest':'CircleCheck')}</div>`).join('')}</div>`},
    {title:'回到对话里看验收结果',body:'查看改动范围和测试记录，再决定下一步。',content:()=>`
      <div class="clip-result">
        <div class="clip-label">${icon('CircleCheck')} 订单导出已完成</div>
        <div class="receipt-list">${['Excel 已保留中文列名','筛选条件与列表一致','12 项回归测试通过','独立审查通过'].map((line,i)=>`<div style="--order:${i}">${icon('Check')}${line}</div>`).join('')}</div>
      </div>`}
  ];
  const duration=5000;
  let current=0,handle=0,elapsed=0,started=0,playing=false,finished=false,answered=false;
  const pbtn=$('#pause-tour');
  $('#sequence').innerHTML=story.map((scene,i)=>`<button type="button" data-jump="${i}" aria-label="第 ${i+1} 幕 · ${scene.title}"><span></span></button>`).join('');
  const cues=$$('[data-jump]');
  function drawTime(){
    const active=elapsed/duration;
    cues.forEach((bar,k)=>bar.style.setProperty('--percent',k===current?active:k<current?1:0));
    if(current===1&&!answered&&active>=.54){
      answered=true;
      story[1].after();
    }
  }
  function pause(){
    cancelAnimationFrame(handle);playing=false;
    pbtn.innerHTML=icon(finished?'RotateCcw':'Play');
    pbtn.setAttribute('aria-label',finished?'重新播放':'继续演示');
    tour.classList.remove('playing');
  }
  function changeScene(index){
    const scene=story[index];
    elapsed=0;started=performance.now();current=index;finished=false;answered=false;
    cues.forEach((bar,k)=>bar.setAttribute('aria-current',String(k===index)));
    const incoming=document.createElement('div');
    incoming.className='scene';
    incoming.setAttribute('aria-hidden','true');
    incoming.innerHTML=scene.content();
    const old=film.lastElementChild;
    if(old&&!motion.matches&&tour.open&&typeof old.animate==='function'){
      const exit=old.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.1) translateY(-18px)',filter:'blur(9px)'}],{duration:360,fill:'forwards',easing:'ease-in'});
      exit.onfinish=()=>old.remove();
    }else film.replaceChildren();
    film.append(incoming);
    $('#frame-number').textContent='0'+(index+1)+' / 04';
    $('#scene-title').textContent=scene.title;
    $('#scene-copy').textContent=scene.body;
    $('#tour-back').disabled=!index;
    $('#tour-next').setAttribute('aria-label',index===story.length-1?'返回第一幕':'下一幕');
    if(!playing)pause();
    drawTime();
  }
  function tick(t){
    if(!tour.open||!playing)return;
    elapsed=Math.max(0,Math.min(duration,t-started));drawTime();
    if(elapsed>=duration){
      if(current===story.length-1){finished=true;pause();return}
      changeScene(current+1);
    }
    handle=requestAnimationFrame(tick);
  }
  function play(){
    if(playing)return;
    if(finished)changeScene(0);
    playing=true;
    tour.classList.add('playing');
    started=performance.now()-elapsed;
    pbtn.innerHTML=icon('Pause');
    pbtn.setAttribute('aria-label','暂停演示');
    handle=requestAnimationFrame(tick);
  }
  function jumpTo(i){pause();changeScene((i+story.length)%story.length)}
  pbtn.addEventListener('click',()=>playing?pause():play());
  $('#tour-back').addEventListener('click',()=>jumpTo(current-1));
  $('#tour-next').addEventListener('click',()=>jumpTo(current+1));
  cues.forEach((bar,k)=>bar.addEventListener('click',()=>jumpTo(k)));
  launch.addEventListener('click',()=>{
    stopDemo();pause();
    tour.showModal();
    changeScene(0);
    if(!motion.matches)play();
  });
  $('#tour-close').addEventListener('click',()=>tour.close());
  tour.addEventListener('close',()=>{if(!tour.open){pause();film.replaceChildren()}});
  tour.addEventListener('click',e=>{if(e.target===tour)tour.close()});
  tour.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();jumpTo(current+(e.key==='ArrowRight'?1:-1));
    }
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&tour.open)pause()});

  // Only animate when the page is visible. Keep the live preview selectable
  // and use real DOM content throughout, including the full-size view.
  const preview=here('preview'),intro=$('.intro'),ribbon=$('.ribbon');
  const clamp=x=>Math.max(0,Math.min(1,x));
  const zones=$$('.flow .section-head,.flow-list button,.chat-scene,.decision-copy,.card-spot,.feature-zone .section-head,.queue-showcase,.feature-grid article,.tech-row,.start .section-head,.steps article,.faq,.download-box');
  let pending=false;
  function compose(){
    pending=false;
    if(motion.matches){return}
    const height=innerHeight;
    const y=scrollY;
    const lead=clamp(y/Math.max(1,preview.offsetTop-86));
    const center=(preview.offsetTop+preview.offsetHeight/2-y)/height;
    preview.style.setProperty('--grow',(1+clamp(1-Math.abs(center-.53)*2.75)*.034).toFixed(4));
    intro.style.setProperty('--intro-alpha',String(1-Math.pow(lead,4)*.97));
    intro.style.setProperty('--lift',Math.round(lead*32)+'px');
    if(y<height*1.8)ribbon.style.setProperty('--wave-y',Math.round(lead*67)+'px');
    const rects=zones.map(n=>n.getBoundingClientRect());
    rects.forEach((r,i)=>{
      const opacity=clamp((r.bottom-48)/Math.min(height*.25,155));
      zones[i].style.setProperty('--fadeout',String(Math.max(.05,opacity)));
    });
  }
  function schedule(){if(!motion.matches&&!pending){pending=true;requestAnimationFrame(compose)}}
  let observer;
  function bind(){
    observer?.disconnect();
    if(motion.matches||!('IntersectionObserver' in window)){
      document.documentElement.classList.remove('with-motion');pause();
      return;
    }
    observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}
      });
    },{threshold:.025,rootMargin:'0px 0px 30px'});
    zones.forEach((item,i)=>{
      item.classList.add('reveal');
      item.style.setProperty('--stagger',item.matches('.feature-grid article,.steps article,.flow-list button')?
        (Array.from(item.parentElement.children).indexOf(item)*65)+'ms':'0ms');
      observer.observe(item);
    });
    document.documentElement.classList.add('with-motion');schedule();
  }
  bind();
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  motion.addEventListener('change',bind);
  if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);

  const fine=matchMedia('(pointer:fine)');
  $$('.feature-grid article,.card-spot').forEach(el=>{
    el.addEventListener('pointermove',e=>{
      if(!fine.matches||motion.matches)return;
      const r=el.getBoundingClientRect();
      el.style.setProperty('--x',(e.clientX-r.left)+'px');
      el.style.setProperty('--y',(e.clientY-r.top)+'px');
    });
  });
})();
