// The search animation, and the small product pieces that stand in for long text.
{
const {$,$$,I,o,b,calm}=Kit;
// ---- Search with Aida, played as a film. The dark labels and the pointer are notes on top, not part of the product.
const inbox=[['Emma Brown','Follow-up to our meeting','Hi Anna, thanks for meeting with me earlier today. I enjoyed discussing our project.','22/10/2026',1,'Document.pdf'],['Henk de Vries','Request for feedback','I would appreciate your feedback on the latest version of the report.','21/10/2026',1],['Olivia Wilson','Product launch feedback','We would appreciate your feedback on our latest product launch.','20/10/2026'],['Maria Rodriguez','Reminder: upcoming deadline','Hi all, just a friendly reminder that the deadline for the project is approaching.','19/10/2026'],['Sofia Garcia','Payment overdue: invoice #1234','We have not received payment for the outstanding invoice #1234.','19/10/2026',0,'Invoice_1234.pdf']];
const found=[['Sofia Garcia','Payment overdue: invoice #1234','We have not received payment for the outstanding invoice #1234 (€2,400).','19/10/2026',0,'Invoice_1234.pdf'],['CloudHost','Invoice CH-1023 for October','Your invoice CH-1023 for October hosting is ready. Amount: €89.00.','17/10/2026',0,'CH-1023.pdf'],['Acme Logistics','Invoice ACM-0901 for September','Please find attached your invoice for September. Amount due: €860.00.','30/09/2026',1,'Invoice_0901.pdf'],['Northwind Supplies','Invoice NOR-0902 for September','Please find attached your invoice for September.','30/09/2026',1,'Invoice_0902.pdf']];
const opt=(ic,t,sub,side,n)=>`<button type="button" data-f="${n}">${I(ic)}<span>${t}<small>${sub}</small></span><small>${side}</small></button>`;
const screen=s=>Kit.shell({ask:`<span class="b askb">${I('spark',16)} Ask Aida</span>`,
  search:`<div class="wm-s" data-f="field"><div class="bx ${s.dd?'on':''}"><span class="ph" style="${s.q?'color:inherit':''}">${s.q||'Search mail or ask Aida'}${s.dd?'<i class="caret"></i>':''}</span>${I('filter',16)}<span class="srb" style="display:grid;place-items:center">${I('search')}</span></div>${s.dd?`<div class="wm-dd" data-f="dd">${s.q?opt('spark',`“${s.q}”`,'Search with Aida','Ask Aida','aida')+opt('search',s.q,'Search all mail','Search','plain'):''}${['invoices from the last 7 days',...(s.q?[]:['order confirmation with tracking number','Emma Brown'])].map(x=>opt('hist',x,x=='Emma Brown'?'Searched all mail':'Searched with Aida','Recent','')).join('')}</div>`:''}</div>`,
  main:`<div class="main ${s.seek?'seek':''}" data-f="main"><div class="tools">${s.res?`<span data-f="back">${I('back',17)} Back to inbox</span>`:`<span>${I('refresh',17)} Refresh</span>`}</div><div class="box" style="overflow:hidden"><div data-f="head"><h3>${s.res?'Search results':'Inbox'}</h3>${s.res?`<p class="sub">Emails matching your Aida Mail search for “${s.q}”</p>`:''}</div><div class="flt"><i class="sq"></i> Select all</div><div data-f="rows">${(s.res?found:inbox).map((r,i)=>Kit.wrow(r,i,s.res&&!calm?'fly':'')).join('')}</div></div></div>`});
const word='invoices',type=word.split('').map((x,i)=>[250+i*110,{q:word.slice(0,i+1)}]);
const STEPS=[
  [5200,[[0,{q:'',dd:0,res:0,seek:0}],[500,{cur:'field'}],[1350,{tap:1}],[1500,{dd:1}],[2300,{spot:'dd',tag:'Recent searches only'}]]],
  [6200,[[0,{dd:1,res:0,seek:0,cur:''}],...type,[1600,{spot:'plain',tag:'Normal search, as always',key:'Enter'}],[3800,{spot:'aida',tag:'Or let Aida look',key:'Tab'}]]],
  [3600,[[0,{q:word,dd:1,res:0,cur:'',key:'Tab'}],[400,{key:'Tab',press:1}],[900,{dd:0,seek:1}],[1000,{spot:'',tag:'Aida is searching',at:'main'}]]],
  [8600,[[0,{q:word,dd:0,seek:0,res:1,cur:''}],[1100,{spot:'head',tag:'The results replace the inbox'}],[3500,{spot:'back',tag:'One click brings it back'}],[5700,{spot:'rows',tag:'Real emails, with the usual tools'}]]]];
$$('.filmw').forEach(w=>{
  const view=$('.view',w),st=$('.stagef',w),bs=$$('li button',w),hold=$('.hold',w),cur=$('.f-cur',w),spot=$('.f-spot',w),tag=$('.f-tag',w),key=$('.f-key',w);
  let s={},at=0,on=false,paused=calm,ts=[],last='';
  const size=()=>{const W=view.clientWidth<560?500:1000,k=view.clientWidth/W;st.style.width=W+'px';st.style.height=view.clientHeight/k+'px';st.style.setProperty('--h',view.clientHeight/k+'px');st.style.transform=`scale(${k})`};
  const box=n=>{const e=$(`[data-f="${n}"]`,st);if(!e)return null;const a=e.getBoundingClientRect(),v=view.getBoundingClientRect();return {x:a.x-v.x,y:a.y-v.y,w:a.width,h:Math.min(a.height,v.height-(a.y-v.y)-8)}};
  const paint=p=>{
    Object.assign(s,{tap:0,press:0},p);
    const d=JSON.stringify([s.q,s.dd,s.res,s.seek]);if(d!=last){st.innerHTML=screen(s);last=d}
    const r=s.spot&&box(s.spot),a=r||(s.tag&&s.at&&box(s.at));
    spot.classList.toggle('on',!!r);if(r)Object.assign(spot.style,{left:r.x-4+'px',top:r.y-4+'px',width:r.w+8+'px',height:r.h+8+'px'});
    tag.classList.toggle('on',!!(s.tag&&a));
    if(s.tag&&a){tag.textContent=s.tag;const th=tag.offsetHeight,tw=tag.offsetWidth,V=view.clientHeight,below=a.y+a.h+14+th<V-6;const top=!r?a.y+a.h/2-th/2:below?a.y+a.h+14:a.y-th-14>4?a.y-th-14:a.y+a.h-th-12;
      const left=!r?a.x+a.w/2-tw/2:!below&&a.y-th-14<=4?a.x+a.w-tw-12:a.x;// Beside the highlight when there is room, else under the whole menu, so it never covers the next choice.
      const side=r&&a.w<view.clientWidth*.6&&a.x+a.w+14+tw<view.clientWidth-8,m=/^(plain|aida)$/.test(s.spot)&&box('dd');
      Object.assign(tag.style,{top:(side?a.y+a.h/2-th/2:m?m.y+m.h+12:top)+'px',left:(side?a.x+a.w+14:Math.max(8,Math.min(view.clientWidth-tw-8,left)))+'px'})}
    const c=s.cur&&box(s.cur);cur.classList.toggle('on',!!c);if(c)cur.style.transform=`translate(${c.x+c.w*.3}px,${c.y+c.h*.5}px)`;cur.classList.toggle('tap',!!s.tap);
    key.textContent=s.key||'';key.classList.toggle('on',!!s.key);key.classList.toggle('press',!!s.press)};
  const clear=()=>{ts.forEach(clearTimeout);ts=[]};
  const zero={cur:'',spot:'',tag:'',key:'',at:''};
  const end=n=>{clear();s={};STEPS[n][1].forEach(x=>Object.assign(s,x[1]));Object.assign(s,{cur:''});paint({})};
  const mark=()=>{bs.forEach((b,i)=>b.setAttribute('aria-pressed',i==at));w.style.setProperty('--d',STEPS[at][0]+'ms')};
  const play=(n,once)=>{clear();at=n;mark();w.classList.remove('play');void w.offsetWidth;w.classList.toggle('play',!once);
    if(calm)return end(n);
    STEPS[n][1].forEach(([t,p],i)=>{const f=()=>paint(i?p:{...zero,...p});t?ts.push(setTimeout(f,t)):f()});
    if(!once)ts.push(setTimeout(()=>play((n+1)%STEPS.length),STEPS[n][0]))};
  const label=()=>hold.textContent=paused?'Play':'Pause';
  const stop=()=>{w.classList.remove('play');end(at)};
  hold.onclick=()=>{paused=!paused;label();if(paused)stop();else if(calm){end(at=(at+1)%4);mark();paused=true;label()}else play(at)};
  bs.forEach((b,i)=>b.onclick=()=>{paused=true;label();play(i,true)});
  size();mark();end(0);label();if(!calm)paint({...zero,q:'',dd:0});
  new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v==on)return;on=v;if(paused)return;v?play(at):(clear(),w.classList.remove('play'))},{threshold:.4}).observe(view);
  addEventListener('resize',()=>{size();paint({})});document.fonts&&document.fonts.ready.then(()=>paint({}));
});
// ---- small pieces of the product, with wording from the original screens and prototypes
const you=t=>`<div class="bub" style="margin-bottom:10px">${t}</div>`,say=t=>`<p>${t}</p>`,card=(h,c,f='')=>`<div class="mi">${h?`<div class="h">${h}</div>`:''}<div class="c">${c}</div>${f?`<div class="ft">${f}</div>`:''}</div>`;
const B=(t,c='')=>`<span class="b sm ${c}">${t}</span>`,op=(on,t,sub)=>`<div class="o" aria-pressed="${on}"><span>${t}${sub?`<small>${sub}</small>`:''}</span></div>`,fld=(l,v,bad,c='')=>`<label class="l">${l}</label><div class="f ${bad?'bad':''}" style="line-height:42px;min-height:44px;${c}">${v}</div>${bad?`<p class="er" style="margin-top:4px">${bad}</p>`:''}`;
const row=(i,m,st,act)=>`<div class="rw" style="padding:9px 0;border-bottom:1px solid var(--l)"><span style="display:flex;gap:9px;align-items:center;min-width:0"><span class="av" style="flex:none">${i}</span><span style="min-width:0;overflow-wrap:anywhere">${m}${st?`<br><small class="m">${st}</small>`:''}</span></span><b style="color:var(--b2);font-size:13px;flex:none;margin-left:12px">${act}</b></div>`;
const BITS={
 'a-draft':()=>you('Write an email to my boss about asking for holiday')+say('Here’s a simple, friendly version:'),
 'a-sum':()=>you('Summarise this email')+`<div class="mi"><div class="c"><i class="ln"></i><i class="ln" style="width:82%"></i><i class="ln" style="width:56%"></i></div></div>`,
 'a-move':()=>you('Move these to Folder A')+card('',`<b>Move 3 emails to Folder A?</b>`,B('Cancel','w')+B('Move')),
 'a-filter':()=>you('Only show unread')+card('',`<b>Filter the inbox?</b>`,B('Cancel','w')+B('Filter')),
 'a-which':()=>you('Translate this')+say('Which email do you mean?'),
 'a-type':()=>card('',`<b>Move 3 emails to Folder A?</b>`,B('Cancel','w')+B('Move'))+`<div style="height:12px"></div>`+you('yes please'),
 'p-before':()=>`<div class="mi" style="margin:0"><div class="c" style="padding:18px"><b>Protected email</b><p style="margin:6px 0"><b>printing.com</b> sent you a protected email.</p><p class="sml m">Access available until: 29 July 2026</p></div></div>`,
 'p-wrong':()=>`<div class="toast r still">Incorrect code</div><div class="boxes">${'482915'.split('').map(x=>`<i>${x}</i>`).join('')}</div>`,
 'p-resend':()=>`<div class="boxes">${'      '.split('').map(()=>'<i></i>').join('')}</div><p style="text-align:center;margin-top:14px;color:#777;font-weight:600">Resend code (9s)</p>`,
 'p-open':()=>`<div class="n y">${I('warn')}<span>This email is protected. Access expires <b>29 July 2026</b>.</span></div><i class="ln" style="margin-top:18px"></i><i class="ln" style="width:88%"></i><i class="ln" style="width:62%"></i>`,
 'p-back':()=>`<div class="n">${I('info')}<span>This email is protected. Access expires 29 July 2026.</span>${B('Revoke access','w')}</div>`,
 'p-end':()=>`<div style="text-align:center;padding:16px 0"><b style="font-size:17px">This email is unavailable</b><p style="margin-top:6px">You no longer have access to this email.</p></div>`,
 'l-wrong':()=>`<div class="n r" style="margin-bottom:6px">${I('spam')}<span>The email or password you entered is incorrect. Please try again.</span></div>`+fld('Email','shop@doe.com')+fld('Password','','','border-color:var(--err)'),
 'l-tech':()=>`<div class="n r">${I('spam')}<span>We can’t log you in because of a technical problem. Please try again later.</span></div>`+fld('Email','shop@doe.com')+fld('Password','••••••••'),
 'l-back':()=>fld('Email','info@doeconsulting.com')+fld('Password',''),
 'l-limit':()=>`<b style="font-size:16px">Manage accounts</b>`+row('JD','john@doe.com','','Log out')+row('IE','info@doeconsulting.com','Logged out','Remove'),
 'l-one':()=>`<div class="mi" style="margin:0"><div class="c"><div style="display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--l);padding-bottom:10px"><span class="av">JD</span><b>john@doe.com</b></div><p style="padding:9px 0">${I('plus')}&nbsp; Add another account</p><p style="font-weight:600">${I('back')}&nbsp; Log out</p></div></div>`,
};
$$('[data-bit]').forEach(e=>e.innerHTML=(BITS[e.dataset.bit]||(()=>'MISSING '+e.dataset.bit))());
}
