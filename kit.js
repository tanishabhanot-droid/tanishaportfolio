// Shared by the demos and the prototypes.
const Kit=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const P={grid:'M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z',mail:'M3 6h18v12H3zM3 7l9 7 9-7',inbox:'M4 4h16v16H4zM4 14h5l1 2h4l1-2h5',draft:'M3 10l9-6 9 6v10H3zM3 10l9 6 9-6',send:'M4 5l16 7-16 7 3-7z',trash:'M5 7h14M9 7V4h6v3M7 7v13h10V7M10 11v5M14 11v5',spam:'M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 8v5M12 16v.1',folder:'M3 6h7l2 2h9v11H3z',search:'M10.5 4a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM15.5 15.5L21 21',filter:'M4 7h16M7 12h10M10 17h4',lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3',clip:'M8 12V6a4 4 0 018 0v10a2.500 2.500 0 01-5 0V8',dots:'M12 5.500v.01M12 12v.01M12 18.500v.01',x:'M6 6l12 12M18 6L6 18',down:'M7 10l5 5 5-5',refresh:'M19 12a7 7 0 11-2-5l2 2M19 4v5h-5',move:'M3 6h7l2 2h9v11H3zM10 13h5M13 11l2 2-2 2',unread:'M3 7h12M3 7v11h18v-7M3 8l9 6 4-3M20 5v.1',block:'M12 3a9 9 0 100 18 9 9 0 000-18zM6 6l12 12',layout:'M3 5h18v14H3zM12 5v14',user:'M12 4a4 4 0 100 8 4 4 0 000-8zM4 20c1-4 4-6 8-6s7 2 8 6',users:'M9 5a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM3 19c.5-3.500 3-5 6-5s5.500 1.500 6 5M16 5.500a3.500 3.500 0 010 6M18 14.500c2 .8 3 2.300 3 4.500',spark:'M10 6l1.500 4.500L16 12l-4.500 1.500L10 18l-1.500-4.500L4 12l4.500-1.500zM18 4v4M16 6h4',go:'M5 12h14M13 6l6 6-6 6',back:'M19 12H5M11 6l-6 6 6 6',dn:'M12 5v14M6 13l6 6 6-6',hist:'M4 12a8 8 0 108-8 8 8 0 00-7 4M4 4v4h4M12 8v4l3 2',info:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8v.1',warn:'M12 4l9 16H3zM12 10v4M12 17v.1',check:'M5 12l5 5 9-10',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',contacts:'M5 6h14v13H5zM12 9a2 2 0 100 4 2 2 0 000-4zM8.500 17c.5-2 2-2.500 3.500-2.500s3 .5 3.500 2.500M7 3h10',gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200',pen:'M5 19l1-4L16 5l3 3L9 18z',compose:'M20 13v7H4V5h8M9 15l1-4 8-8 3 3-8 8z',bank:'M4 9l8-5 8 5zM5 19h14M7 10v7M12 10v7M17 10v7',help:'M12 3a9 9 0 100 18 9 9 0 000-18zM9.500 9.500a2.500 2.500 0 115 .5c0 1.500-2.500 1.700-2.500 3.500M12 17v.1',trend:'M3 17l6-6 4 4 8-8M15 7h6v6',plus:'M12 5v14M5 12h14',minus:'M12 3a9 9 0 100 18 9 9 0 000-18zM8 12h8',out:'M10 4H4v16h6M9 12h11M16 8l4 4-4 4',phone:'M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4c-8 1-16-7-15-15z',star:'M12 4l2.400 5 5.600.7-4 3.800 1 5.500-5-2.700L7 19l1-5.500-4-3.800 5.600-.7z',cash:'M9 4h6l-1.500 3h-3zM10 7c-4 3-5 6-5 9 0 3 2 4 7 4s7-1 7-4c0-3-1-6-5-9M12 10v7M14 11.500c-3-1.500-4 1-2 2s1 3.500-2 2',down2:'M12 4v11M7 10l5 5 5-5M4 20h16',file:'M6 3h9l4 4v14H6zM9 12h6M9 16h6'};
const I=(n,s)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${n=='dots'?' data-d':''}${s?` style="width:${s}px;height:${s}px"`:''}><path d="${P[n]}"/></svg>`;
// Redraws, moves [data-id] items smoothly to their new place, and keeps keyboard focus.
function mount(el,s,view,act,quiet){
  const key='[data-a],[data-i],[data-c]',id=n=>n&&['a','i','c'].map(k=>n.dataset[k]?`[data-${k}="${n.dataset[k]}"]`:'').join('');
  const draw=first=>{
    const act0=el.contains(document.activeElement)?document.activeElement:null,f=id(act0),caret=act0&&act0.selectionStart,sc=$$('[data-scroll]',el).map(n=>[n.dataset.scroll,n.scrollTop]);
    const was={};$$('[data-id]',el).forEach(n=>was[n.dataset.id]=n.getBoundingClientRect());
    el.innerHTML=view(s);
    sc.forEach(([k,t])=>{const n=$(`[data-scroll="${k}"]`,el);if(n)n.scrollTop=t});
    if(!calm)$$('[data-id]',el).forEach((n,i)=>{const a=was[n.dataset.id],b=n.getBoundingClientRect();
      if(a&&b.width&&(a.x!=b.x||a.y!=b.y||a.width!=b.width))n.animate([{transformOrigin:'0 0',transform:`translate(${a.x-b.x}px,${a.y-b.y}px) scale(${a.width/b.width},${a.height/b.height})`},{transformOrigin:'0 0',transform:'none'}],{duration:550,delay:i*30,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'})});
    if(f&&first!==true){const t=$(f,el)||$('[data-focus]',el)||$(key,el);if(t){t.focus({preventScroll:true});if(caret!=null&&t.setSelectionRange)try{t.setSelectionRange(caret,caret)}catch(e){}}}
  };
  if(!quiet)el.setAttribute('aria-live','polite');
  const run=(k,v)=>{act(s,k,v,draw);draw()};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const [k,v]=b.dataset.a.split(':');run(k,v)});
  el.addEventListener('input',e=>{const d=e.target.dataset;if(d.i){s[d.i]=e.target.value;if('live' in d)draw()}});
  el.addEventListener('change',e=>{const d=e.target.dataset;if(d.c){s[d.c]=e.target.value;run('change',d.c)}});
  el.addEventListener('keydown',e=>{const d=e.target.dataset;if(e.key=='Enter'&&d.enter){e.preventDefault();run(d.enter)}else if(e.key=='Tab'&&!e.shiftKey&&d.tab&&e.target.value.trim()){e.preventDefault();run(d.tab)}else if(e.key=='Escape'&&(s.modal||s.open||s.menu)){e.preventDefault();e.stopPropagation();s.modal=s.open=s.menu=0;draw()}});
  draw(true);return {draw,run};
}
const b=(a,t,c='',x='')=>`<button type="button" class="b ${c}" data-a="${a}" ${x}>${t}</button>`;
const o=(a,on,t,s='',c='')=>`<button type="button" class="o ${c}" data-a="${a}" aria-pressed="${!!on}"><span>${t}${s?`<small>${s}</small>`:''}</span></button>`;
const sel=(c,v,list,label)=>`<select class="f" id="${c}" data-c="${c}" ${label?`aria-label="${label}"`:''}>${list.map((t,i)=>`<option value="${i}" ${i==v?'selected':''}>${t}</option>`).join('')}</select>`;
const mail=(n,t,d,p,un,c='',id='')=>`<div class="ml ${un?'un':''} ${c}" ${id?`data-id="${id}"`:''}><b>${n}</b><time>${d}</time><p>${t}</p>${p?`<p>${p}</p>`:''}</div>`;
const usd=(n,d=2)=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const until=(i)=>['23 July 2026','29 July 2026','22 August 2026','22 October 2026'][i];
// The webmail frame. top: search field and actions, main: list, right: chat or reading pane.
const wrow=(m,i,c='')=>`<div class="wrow ${m[4]?'un':''} ${c}" style="--i:${i}"><span class="l"><u></u><i class="sq"></i>${I('star',16)}<s></s></span><div><b>${m[0]}</b><p>${m[1]}</p><p>${m[2]}</p>${m[5]?`<span class="fi">${m[5]}</span>`:''}</div><span class="d">${m[3]}</span></div>`;
const rail=()=>`<div class="rail" aria-hidden="true">${[['mail','Mail'],['cal','Calendar'],['users','Contacts'],['gear','Settings']].map((x,i)=>`<div class="${i?'':'on'}"><i>${I(x[0],20)}</i>${x[1]}</div>`).join('')}<div><i><img src="images/crm.png" alt=""></i>MiniCRM</div></div>`;
const side=(on)=>`<div class="side" aria-hidden="true"><span class="b">${I('compose')} Compose</span>${[['inbox','Inbox'],['draft','Drafts'],['send','Sent'],['trash','Trash'],['spam','Spam']].map(x=>`<p class="${x[1]==on?'on':''}">${I(x[0])} ${x[1]}${x[1]=='Inbox'?'<em>2</em>':''}</p>`).join('')}<p class="fo">Folders</p><p class="ad">${I('plus',15)} Add folder</p>${'ABCD'.split('').map(x=>`<p>${I('folder')} Folder ${x}</p>`).join('')}<div class="st">2.40 GB used<b>Need more storage?</b><span>Upgrade</span></div></div>`;
const shell=(o)=>`<div class="wmw"><div class="one ui wm ${o.cls||''}"><div class="wm-top"><span class="logo1" role="img" aria-label="one.com"></span>${o.search||`<div class="wm-s"><div class="bx"><span class="ph">Search mail</span>${I('filter',16)}<span class="srb" style="display:grid;place-items:center">${I('search')}</span></div></div>`}<div class="acct">${o.ask||''}<span class="ac">${I('user',20)}&nbsp; Account</span></div></div><div class="wm-body ${o.body||''}">${rail()}${side(o.on||'Inbox')}${o.main}${o.right||''}</div>${o.over||''}</div></div>`;
// SiteLink move-in: units and the four steps, as in the original table and stepper.
const units=[[1002,'Storage Unit','10x10',57,1,'Exterior entrance',1],[1003,'Parking','10x20',189,0,'Interior entrance',1],[1004,'Mailbox','10x15',34,1,'Hallway exterior',1],[1005,'Storage Unit','5x5',142,1,'Interior entrance'],[1006,'Parking','5x10',76,1,'Exterior entrance'],[1007,'Mailbox','10x10',23,1,'Interior entrance'],[1008,'Storage Unit','10x20',167,1,'Hallway interior',1],[1009,'Parking','10x15',95,1,'Exterior entrance'],[1010,'Mailbox','5x5',11,1,'Interior'],[1011,'Storage Unit','5x10',45,1,'Hallway exterior']];
const area=u=>u[2].split('x').reduce((a,b)=>a*b);
const steps=n=>`<ol class="stp">${['Tenant Details','Unit Selection','Billing','Documents & Payments'].map((t,i)=>`<li class="${i<n?'fin':i==n?'on':''}" ${i==n?'aria-current="step"':''}><i>${i<n?I('check',13):i+1}</i><span>${t}</span></li>`).join('')}</ol>`;
return {units,area,steps,wrow,shell,$,$$,calm,esc,I,mount,b,o,sel,mail,usd,until};
})();
