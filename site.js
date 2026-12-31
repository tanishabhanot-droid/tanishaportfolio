{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// The portfolio's assistant. It answers from facts.js, which build.py writes from the case studies. It is scripted, not AI.
function ask(el){
  const home=stage0?'':'index.html',page=document.body.dataset.page;
  let at=FACTS.find(p=>p.k==page)||null;
  const own=p=>p.k==page;
  // What people ask about a project. The first match wins.
  const T=[['numbers',/number|metric|result|impact|outcome|stat|data|percent|%|how (many|much|well)|success|kpi/i],['trade',/trade.?off|why (did|not|this|that)|instead|alternativ|decision|chose|choice|reject/i],['process',/process|research|interview|explor|iterat|how did|approach|method|tested|testing/i],['edge',/edge|error|fail|wrong|go(es)? bad|what if|break/i],['time',/how long|time|timeline|duration|when|month|week(s)? did/i],['status',/live|launch|ship|status|released|rollout/i],['role',/\brole\b|did (she|they|tanisha|you) do|responsib|your part|team/i],['proto',/prototype|try it|demo|play with|click/i],['details',/detail|feature|more|how does|how do|works?\b|explain/i],['problem',/problem|challenge|issue|pain|need/i],['design',/solution|design|solve|fix|idea/i],['about',/about|what is|what’s|what's|summary|tell me|overview/i]];
  const NAMES={about:'What is it about?',problem:'What was the problem?',design:'What was the solution?',numbers:'What are the numbers?',details:'Give me the details',trade:'What were the trade-offs?',process:'How was it designed?',edge:'What if something fails?'};
  const reply=(p,t)=>{const no=x=>`I don’t have ${x} for ${p.n}, so I won’t guess. Tanisha can tell you more.`;return ({
    about:`<b>${p.n}</b><br>${p.about}<br><span class="quiet">${p.co}${p.time?', '+p.time:''}</span>`,problem:p.problem,design:p.design,trade:p.trade,process:p.process,edge:p.edge,
    details:`<ul>${p.details.map(d=>`<li>${d}</li>`).join('')}</ul>`,numbers:p.numbers||no('any results'),time:p.time?`It took ${p.time.toLowerCase()}.${p.status?` ${p.status}.`:''}`:no('a timeline'),status:p.status?p.status+'.':no('a launch status'),role:p.role?`Tanisha’s role: ${p.role.toLowerCase()}.`:no('a written role'),proto:`There’s a prototype you can click through on the ${p.n} page.`})[t]};
  const G=[[/linkedin|\bcv\b|resume|résumé/i,'My LinkedIn has my work history.','Open LinkedIn','https://www.linkedin.com/in/tanishabhanot/'],
    [/contact|hire|hiring|\bjob\b|e-?mail (you|tanisha)|get in touch|talk to|reach/i,'I can start an email to Tanisha. You write it, and you press send.','Open your email app','mailto:tanishabhanot@gmail.com'],
    [/design ai repo|internal tool|what do you build|build with|plugin|claude|figma|tools?\b|storage intel|design checker/i,'Design Checker is a Figma plugin that finds wrong fonts, sizes and colours. It was built with Claude. Storage Intel is a dashboard that follows competitors in self-storage, built with React and Google AI Studio. Design AI Repo is an internal tool for the design team at group.one: new people find everything in one place, and anyone can upload prototypes.','Go to the tools',home+'#tools'],
    [/kombucha|travel|hobb|who (are|is)|experience|worked|compan|background|career/i,'Tanisha is a senior product designer at group.one. Before that: Storable from 2025 to 2026, SigFig from 2023 to 2025 and Covalent from 2020 to 2023. They also love to travel, and brew kombucha.'.replace('They also love to travel, and brew kombucha.','Away from work, it’s travel and home-brewed kombucha.'),'Go to About me',home+'#about']];
  el.innerHTML=`<header>Ask this portfolio<small>Scripted, not AI</small></header><div class="body"><div class="chat" role="log" tabindex="0" aria-label="Conversation"></div><div class="chips"></div><form class="say"><input aria-label="Ask about the work or about Tanisha" placeholder="Ask about my work or me" autocomplete="off" maxlength="120"><button class="btn">Ask</button></form></div>`;
  const log=$('.chat',el),chips=$('.chips',el);
  const add=(h,top)=>{log.insertAdjacentHTML('beforeend',h);const n=log.lastElementChild;log.scrollTo({top:top?n.offsetTop-log.offsetTop:log.scrollHeight,behavior:calm?'auto':'smooth'});return n};
  const setChips=l=>chips.innerHTML=l.map(c=>`<button class="chip" type="button">${c}</button>`).join('');
  const all=()=>setChips(at?[NAMES.about,NAMES.numbers,'Other projects']:['Where do you work?','Where have you worked before?','Show me AI work','Which project has numbers?']);
  // Anything that leaves this page waits for a yes.
  const propose=(text,label,url,img)=>{const c=add(`<div class="ask">${text?`<p>${text}</p>`:''}${img?`<img class="thumb" src="images/${img}" alt="">`:''}<p style="margin-top:10px"><b>${label}?</b></p><div class="acts"><button class="btn" data-y>Yes, go ahead</button><button class="btn alt" data-n>Not now</button></div></div>`);
    c.addEventListener('click',e=>{const y=e.target.closest('[data-y]'),n=e.target.closest('[data-n]');if(!y&&!n)return;$('.acts',c).remove();c.insertAdjacentHTML('beforeend',`<p class="quiet" style="margin-top:8px">${y?'You said yes.':'Not opened.'}</p>`);if(n)add('<div class="msg">No problem. Nothing happened.</div>');else{const d=el.closest('dialog');if(d)d.close();if(/linkedin/.test(url))open(url,'_blank','noopener');else location.href=url}$('.say input',el).focus({preventScroll:true})})};
  const answer=(p,t)=>{at=p;if(p.lock){at=null;let open=0;try{open=sessionStorage.getItem('pw-'+p.k)}catch(e){}
    add(`<div class="msg"><b>${p.n}</b><br>${p.about}${open?'':'<br><br><span class="quiet">That’s all I can share here. The full case study is private.</span>'}</div>`);
    if(open)propose('You’ve already unlocked this case study.','Open the case study',p.href);
    return setChips(['Other projects','Show me AI work','Where do you work?'])}const h=reply(p,t);
    if(t=='proto')propose(h,own(p)?'Go to the prototype':'Open the prototype',p.href+'#prototype',p.img);
    else if(t=='about'&&!own(p)){add(`<div class="msg">${h}</div>`);propose('','Open the case study',p.href,p.img)}
    else add(`<div class="msg">${own(p)||t=='about'?'':`<span class="quiet">${p.n}</span><br>`}${h}</div>`,1);
    setChips(Object.keys(NAMES).filter(k=>k!=t).slice(0,3).map(k=>NAMES[k]).concat('Try the prototype','Other projects'))};
  const list=(x,ps=FACTS)=>{const c=add(`<div class="msg"><p>${x}</p>${ps.map(p=>`<button type="button" class="pr" data-p="${p.k}"><b>${p.n}</b><span>${p.co}</span></button>`).join('')}</div>`,1);c.onclick=e=>{const b=e.target.closest('[data-p]');if(b){const p=FACTS.find(p=>p.k==b.dataset.p);add(`<div class="msg me">${p.n}</div>`);answer(p,'about')}}};
  // Questions about Tanisha: a company, the current job, earlier jobs, or the person.
  let last=null;
  const job=x=>{last=x;const ps=FACTS.filter(p=>x.ps.includes(p.k)),h=`<b>${x.n}</b> <span class="quiet">${x.when}</span><br>${x.text}`;
    ps.length?list(h+'<br><br>Projects from there:',ps):add(`<div class="msg">${h}<br><br><span class="quiet">There’s no ${x.n} case study on this site.</span></div>`,1);
    setChips(JOBS.filter(y=>y!=x).map(y=>`What did you do at ${y.n}?`.replace('did you do at group.one','do you do at group.one')))};
  const jobs=(x,l)=>{const c=add(`<div class="msg"><p>${x}</p>${l.map(y=>`<button type="button" class="pr" data-j="${y.n}"><b>${y.n}</b><span>${y.when}</span></button>`).join('')}</div>`,1);c.onclick=e=>{const b=e.target.closest('[data-j]');if(b){add(`<div class="msg me">${b.dataset.j}</div>`);job(JOBS.find(y=>y.n==b.dataset.j))}};setChips(['What do you do now?','Tell me about yourself','List all projects'])};
  const me=(t,lead)=>{
    const i=JOBS.findIndex(y=>new RegExp(y.m,'i').test(t)),you='(you|she|he|they|tanisha)';
    if(i>=0&&!lead.x){const k=/\b(before|prior to)\b/i.test(t)?i+1:/\bafter\b/i.test(t)?i-1:i;job(JOBS[k]||JOBS[i]);return 1}
    if(lead.x)return 0;
    if(last&&/\bthere\b/i.test(t)&&/\b(do|did|work|role|long|when)\b/i.test(t)){job(last);return 1}
    if(/previous|earlier|\bpast\b|former|used to work|last (job|company|role)|other compan|before (this|that|now)/i.test(t)&&!/project/i.test(t)){jobs('Three companies before group.one. Pick one to see what the work was.',JOBS.slice(1));return 1}
    if(new RegExp(`where (else )?(have|has|did) ${you}|companies|experience|background|career|work history|(have|has) ${you} worked`,'i').test(t)){jobs('Tanisha started in visual design, moved to product design in finance and self-storage, and now designs AI features for email.',JOBS);return 1}
    if(new RegExp(`where (do|does|are|is) ${you}.*work|what (do|does) ${you} do\\b|who (do|does) ${you} work for|(which|what) company|current|(what is|what’s|what's|whats) (your|her|his|their) job|(what is|what’s|what's|whats) your (role|title)|right now|do now|employer`,'i').test(t)){job(JOBS[0]);return 1}
    if(new RegExp(`about (yourself|you|tanisha|the designer)\\b|who (are you|is (she|he|this|tanisha))|yourself|skills|strengths|good at|what kind of designer`,'i').test(t)){add('<div class="msg">Tanisha is a senior product designer at group.one, and AI is part of how they work: trying ideas as quick prototypes with Claude, testing designs as working software, and building their own tools when one is missing.<br><br>Away from work, it’s travel and home-brewed kombucha.</div>',1);setChips(['Where have you worked?','What do you do now?','Show me AI work']);return 1}
    return 0};
  const think=t=>{
    const lead=FACTS.map(p=>({p,x:p.n.toLowerCase()==t.toLowerCase()?1e3:(t.match(new RegExp(p.m,'ig'))||[]).join('').length+(t.toLowerCase().includes(p.n.toLowerCase())?50:0)})).sort((a,b)=>b.x-a.x)[0];
    const topic=(T.find(x=>x[1].test(t))||[])[0],g=G.find(g=>g[0].test(t));
    if(/^(hi|hello|hey)\b/i.test(t)&&t.length<14)return add('<div class="msg">Hello! Ask about a project, or where Tanisha has worked.</div>');
    if(/ai inbox|upcoming|(coming|what.?s|what is|project) next|next (project|case)|working on (now|next|right now)/i.test(t)){add('<div class="msg"><b>AI inbox</b><br>That’s the next case study, from group.one. It isn’t ready yet, so I can’t say more about it.</div>');return setChips(['Other projects','Show me AI work','Where do you work?'])}
    if(me(t,lead))return;
    if(/list|(all|other|every|which|what|your|more) (the )?(projects?|work|case stud)/i.test(t)&&!lead.x){if(/number|result|metric|impact/i.test(t)){const p=FACTS.filter(p=>p.numbers);p.forEach(x=>answer(x,'numbers'));return}return list('Seven projects. Which one do you want to know about?')}
    if(/\brepo\b|internal tool|design checker|storage intel/i.test(t)){const x=G.find(g=>g[2]=='Go to the tools');return propose(x[1],x[2],x[3])}
    if(/\bai\b|artificial/i.test(t)&&!/calendar|money|protect|advis|account/i.test(t))return list('Two projects are about Aida, the AI assistant in one.com webmail. The Advisor Dashboard used Claude for early prototypes.',FACTS.filter(p=>/aida|calendar|advisor/.test(p.k)));
    if(g&&(!lead.x||/linkedin|hire|contact/i.test(t)))return propose(g[1],g[2],g[3]);
    if(lead.x)return answer(lead.p,topic||'about');
    if(topic&&at)return answer(at,topic);
    if(topic=='numbers'){FACTS.filter(p=>p.numbers).forEach(x=>answer(x,'numbers'));return}
    if(topic)return list('For which project?');
    if(g)return propose(g[1],g[2],g[3]);
    add('<div class="msg">I don’t know that one, and I’d rather say so than guess. I can tell you about a project, or about the companies Tanisha has worked at.</div>');at||all()};
  const say=t=>{add(`<div class="msg me">${esc(t)}</div>`);setTimeout(()=>think(t),calm?0:400)};
  if(at){add(`<div class="msg">Hi! Ask me about ${at.n}: the problem, the numbers, the details. I know the other projects too, and where Tanisha has worked.</div>`);all()}
  else{add('<div class="msg">Hi! Ask me about any project, where Tanisha works now, or what they did before. I won’t open anything until you say yes.</div>');all();if(!el.closest('dialog'))list('Here’s what I know about:')}
  log.scrollTop=0;el.say=say;
  chips.onclick=e=>{const b=e.target.closest('button');if(b)say(b.textContent)};
  $('form',el).onsubmit=e=>{e.preventDefault();const i=$('.say input',el),t=i.value.trim();if(t){say(t);i.value=''}};
}
const stage0=$('.stage');
$$('[data-demo]').forEach(el=>(el.dataset.demo=='ask'?ask:Demos[el.dataset.demo])(el));


// Opening: scroll opens the envelope, lifts the letter out, then the letter becomes the page.
const stage=$('.stage');
if(stage&&!calm){
  const env=$('.env'),back=$('.back'),pocket=$('.pocket'),title=$('.pin h1'),sheet=$('.sheet'),flap=$('.flap'),seal=$('.seal'),hello=$('.hello'),hint=$('.hint');
  const step=(p,a,b)=>{const x=Math.min(1,Math.max(0,(p-a)/(b-a)));return x*x*(3-2*x)};
  let queued=0;
  const paint=()=>{queued=0;
    const p=Math.min(1,Math.max(0,scrollY/(stage.offsetHeight-innerHeight)));
    const f=step(p,0,.26),r=step(p,.2,.5),g=step(p,.5,.8),w=sheet.offsetWidth,h=sheet.offsetHeight;
    const down=`translateY(${g*innerHeight*.75}px)`;back.style.transform=pocket.style.transform=down;title.style.opacity=1-step(p,.08,.22);
    flap.style.transform=`${down} rotateX(${f*180}deg)`;flap.style.zIndex=f>.5?1:4;
    seal.style.opacity=1-step(p,0,.08);seal.style.pointerEvents=p>.05?'none':'';
    hint.style.opacity=1-step(p,.02,.1);
    const cy=env.offsetTop+sheet.offsetTop+h/2,up=-h*1.02*r,to=innerHeight/2-cy,sx=innerWidth/w*1.04,sy=innerHeight/h*1.04;
    sheet.style.transform=`translateY(${up+(to-up)*g}px) scale(${1+(sx-1)*g},${1+(sy-1)*g})`;
    sheet.style.zIndex=r>=1?6:2;sheet.style.color=`rgb(28 21 23/${1-step(g,0,.25)})`;
    const t=step(p,.76,.9);hello.style.opacity=t;hello.inert=t<.5;hello.classList.toggle('on',t>=.5);hello.style.transform=`translateY(${(1-t)*30}px)`;
    $('.top').style.color=g>.85?'var(--ink)':'#fff';
  };
  const ask=()=>{if(!queued)queued=requestAnimationFrame(paint)};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);paint();
  seal.onclick=()=>scrollTo({top:stage.offsetHeight-innerHeight,behavior:'smooth'});
}

// Runs a callback when an element enters or leaves the screen.
const seen=(el,fn,th=.45)=>new IntersectionObserver(e=>fn(e[e.length-1].isIntersecting),{threshold:th}).observe(el);

// Walkthroughs: the camera moves to the part of the screen each step talks about.
$$('.walk:not(.filmw)').forEach(w=>{
  const bs=$$('li button',w),im=$$('.cam img',w),cam=$('.cam',w),hold=$('.hold',w);let at=0,on=false,paused=calm,t;
  const go=n=>{at=n;const [x,y,cw]=bs[n].dataset.cam.split(',').map(Number),k=1280/cw,u=$('.view',w).clientWidth/1280;
    cam.style.transform=`translate(${-x*u*k}px,${-y*u*k}px) scale(${k})`;bs.forEach((b,i)=>b.setAttribute('aria-pressed',i==n));im.forEach((m,i)=>m.classList.toggle('on',i==n));note(bs[n].dataset.hl.split(','),x,y,u*k);run()};
  // A spotlight and a label on the part each step is about, once the camera has stopped.
  const spot=$('.f-spot',w),tag=$('.f-tag',w),view=$('.view',w);let nt;
  const note=(h,cx,cy,z)=>{clearTimeout(nt);spot.classList.remove('on');tag.classList.remove('on');nt=setTimeout(()=>{const [hx,hy,hw,hh]=h.map(Number),X=(hx-cx)*z,Y=(hy-cy)*z,W=hw*z,H=hh*z;tag.textContent=h.slice(4).join(',');Object.assign(spot.style,{left:X+'px',top:Y+'px',width:W+'px',height:H+'px'});const t=Y+H+12+tag.offsetHeight<view.clientHeight-6?Y+H+12:Y-tag.offsetHeight-12;Object.assign(tag.style,{top:t+'px',left:Math.max(8,Math.min(view.clientWidth-tag.offsetWidth-8,X))+'px'});spot.classList.add('on');tag.classList.add('on')},calm?0:900)};
  const run=()=>{clearTimeout(t);const play=on&&!paused;w.classList.toggle('play',play);if(play)t=setTimeout(()=>go((at+1)%bs.length),6000)};
  const label=()=>hold.textContent=paused?'Play':'Pause';
  bs.forEach((b,i)=>b.onclick=()=>{paused=true;label();go(i)});
  hold.onclick=()=>{paused=!paused;label();run()};
  seen(w,v=>{if(v!=on){on=v;run()}},.35);addEventListener('resize',()=>go(at));label();go(0);
});
// Recordings play only while they are on screen.
$$('.vid').forEach(d=>{const v=$('video',d),b=$('button',d);let user=calm;
  const show=()=>b.textContent=v.paused?'Play':'Pause';v.onplay=v.onpause=show;
  b.onclick=()=>{user=!v.paused;v.paused?v.play():v.pause()};
  seen(d,on=>{if(!on)v.pause();else if(!user)v.play().catch(()=>{})});});
// Prototypes load only when asked, scaled to fit.
$$('.live').forEach(d=>$('button',d).onclick=()=>{const f=document.createElement('iframe');f.src=d.dataset.url;f.title=d.dataset.title;const b=$('button',d);b.textContent='Loading the prototype…';b.disabled=true;f.style.opacity=0;d.append(f);f.onload=()=>{f.style.opacity=1;b.remove();$('img',d).remove();f.focus()};
  const fit=()=>f.style.transform=`scale(${d.clientWidth/1280})`;fit();addEventListener('resize',fit)});
// Ask bar: there from the first screen, small once you scroll, away when the full assistant or footer is in view.
const bar=$('.askbar'),box=$('.askbox'),inp=$('input',bar);
bar.onsubmit=e=>{e.preventDefault();const t=inp.value.trim();inp.value='';box.showModal();if(t)$('.demo',box).say(t);$('.say input',box).focus()};
$('.shut',box).onclick=()=>box.close();box.onclick=e=>{if(e.target==box)box.close()};
const size=()=>bar.classList.toggle('small',!stage0||scrollY>innerHeight*.5);addEventListener('scroll',size,{passive:true});size();
const over=new Set();[$('#ask'),$('.end'),...$$('.live')].forEach(s=>s&&seen(s,v=>{v?over.add(s):over.delete(s);bar.classList.toggle('gone',over.size>0)},.25));
if(stage0&&!calm){const ideas=['Show me AI work','What are the money transfer numbers?','How do you work with Claude?','Where have you worked?'];let i=0,n=0,dir=1;
  setInterval(()=>{if(document.hidden||document.activeElement==inp||scrollY>innerHeight*.5){inp.placeholder='Ask about my work';n=0;dir=1;return}
    const s=ideas[i];n+=dir;if(n>s.length+28)dir=-3;if(n<=0){dir=1;n=0;i=(i+1)%ideas.length}inp.placeholder=s.slice(0,Math.max(0,n))||' '},55)}

// Links to a company show a small look at its website on hover or keyboard focus.
if(matchMedia('(hover:hover)').matches){
  const P={'group.one':['group','Where I work now'],'storable.com':['storable','2025 to 2026'],'sigfig.com':['sigfig','2023 to 2025'],'covalenthq.com':['covalent','2020 to 2023']};
  const c=document.createElement('div');c.className='peek';c.setAttribute('aria-hidden','true');document.body.append(c);let now;
  const show=a=>{const k=Object.keys(P).find(k=>new URL(a.href).hostname.replace('www.','')==k);if(!k)return;now=a;c.innerHTML=`<img src="images/co-${P[k][0]}.webp" alt=""><p>${k}<span>${P[k][1]}</span></p>`;
    const r=a.getClientRects()[0],w=280,h=218,up=r.top>h+20&&(a.closest('.jobs')||r.bottom+h+20>innerHeight);c.style.left=Math.max(12,Math.min(innerWidth-w-12,(a.closest('.jobs')?r.left+r.width*.45:r.left+r.width/2-w/2)))+'px';c.style.top=(up?r.top-h-12:r.bottom+12)+'px';c.style.transformOrigin=up?'50% 100%':'50% 0';c.classList.add('on')};
  const hide=()=>{now=null;c.classList.remove('on')};
  $$('a[target=_blank]').forEach(a=>{a.addEventListener('pointerenter',()=>show(a));a.addEventListener('pointerleave',hide);a.addEventListener('focus',()=>a.matches(':focus-visible')&&show(a));a.addEventListener('blur',hide)});
  addEventListener('scroll',()=>now&&hide(),{passive:true});addEventListener('keydown',e=>e.key=='Escape'&&hide());
}
}
