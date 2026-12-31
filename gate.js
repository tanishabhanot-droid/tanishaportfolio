// Opens an encrypted case study in the browser. Without the password the files can't be read.
(()=>{const f=document.querySelector('.gate form'),i=f.querySelector('input'),b=f.querySelector('button'),er=document.querySelector('.gate .er'),K='pw-'+document.body.dataset.page;
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const load=(src,text)=>new Promise((ok,no)=>{const s=document.createElement('script');if(src){s.src=src;s.onload=ok;s.onerror=no}else s.textContent=text;document.body.append(s);if(!src)ok()});
// The encrypted file is large, so it loads on its own and the form waits for it.
let file;const data=()=>file||(file=load(document.body.dataset.page+'.data.js').catch(e=>{file=0;throw Error('load')}));
const open=async p=>{await data();const [s,v,d]=SEALED.map(raw),k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:600000},await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:v},k,d)))};
const go=async(p,quiet)=>{b.disabled=true;b.textContent='Opening…';er.textContent='';let x;
  try{x=await open(p)}catch(e){b.disabled=false;b.textContent='Open';if(!quiet){er.textContent=e.message=='load'?'The case study didn’t load. Check your connection and try again.':self.crypto&&crypto.subtle?'That password isn’t right. Please try again.':'Open this page over https to use the password.';i.select()}return}
  try{sessionStorage.setItem(K,p)}catch(e){}
  const T={png:'image/png',jpg:'image/jpeg',webp:'image/webp'},u={};for(const n in x.img)u[n]=URL.createObjectURL(new Blob([raw(x.img[n])],{type:T[n.split('.').pop()]}));
  const fix=t=>t.replace(/images\/([\w.-]+?\.(?:png|jpg|webp))/g,(m,n)=>u[n]||m);
  document.querySelector('#main').innerHTML=fix(x.main);document.querySelector('.askbar').hidden=false;
  await load('kit.js');for(const t of x.js)await load('',t);await load('site.js');
  // the assistant shows a small picture from this case study
  new MutationObserver(l=>document.querySelectorAll('.thumb').forEach(m=>{const s=m.getAttribute('src'),n=fix(s);if(n!=s)m.src=n})).observe(document.body,{childList:true,subtree:true});
  scrollTo(0,0);const h=document.querySelector('#main h1');h.tabIndex=-1;h.focus({preventScroll:true})};
f.onsubmit=e=>{e.preventDefault();go(i.value.trim())};
let p;try{p=sessionStorage.getItem(K)}catch(e){}b.disabled=false;if(p)go(p,1);else data().catch(()=>{})})();
