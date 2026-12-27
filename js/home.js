// repeat a list until wide enough, twice over, for a seamless loop
const loop=(el,list,fn)=>{let a=[];while(list.length&&a.length<8)a=a.concat(list);const h=`<div>${a.map(fn).join("")}</div>`;el.innerHTML=h+h};
$("#t1").innerHTML=letters(S.hero[0]);$("#t2").innerHTML=letters(S.hero[1]);
$("#bar").innerHTML=S.toolbar.map(s=>`<i>${img(s)}</i>`).join("");
loop($("#works .track"),S.homeCards.map(id=>S.works.find(w=>w.id===id)).filter(Boolean),w=>`<a class="card" href="client.html?p=${w.id}"><div><h3>${w.title}</h3><p>${w.text}</p></div>${img(w.image,w.title)}</a>`);
$("#dock").innerHTML=S.software.map(s=>`<i>${img(s)}</i>`).join("");
loop($("#exp .track"),S.expertise,t=>`<span>${t}   |   </span>`);
$("#xp").innerHTML=S.experience.map(e=>`<div class="row">${img(e.logo,e.name)}<div>${e.role}<small>${e.type}</small></div><span>${e.years}</span></div>`).join("");
$$(".brows .track").forEach((el,i)=>loop(el,i?S.brandsRow2:S.brandsRow1,([s,n])=>`<div class="logo">${img(s,n)}</div>`));
// Mac-style proximity effect
function magnify(items,x,range,max){items.forEach(el=>{const r=el.parentNode.getBoundingClientRect(),c=r.left+el.offsetLeft-el.parentNode.offsetLeft+el.offsetWidth/2;
 const bar=el.parentNode.id==="bar", cx=bar?r.left+el.offsetLeft+el.offsetWidth/2:c;
 const d=Math.max(0,1-Math.abs(x-cx)/range);el.style.transform=`translateY(${el.parentNode.id==="dock"?-d*d*60*innerWidth/1920:0}px) scale(${1+(max-1)*d*d})`;el.style.margin=`0 ${(max-1)*d*d*el.offsetWidth/2}px`})}
const icons=$$("#dock i"),dock=$("#dock"),rest=()=>icons.forEach(e=>{e.style.transform="";e.style.margin=""});
dock.onpointermove=e=>magnify(icons,e.clientX,innerWidth*.14,2.1);
dock.onpointerleave=rest;

// hero cursor: enters from the right, then sweeps the toolbar start to end
const tools=$$("#bar i"),cur=$("#cur"),bar=$("#bar"),ease=t=>t<.5?2*t*t:1-2*(1-t)**2;let t0;
function play(now){t0??=now;const t=((now-t0)/1000)%7,b=bar.getBoundingClientRect(),h=cur.parentNode.getBoundingClientRect(),W=innerWidth,u=cur.getBoundingClientRect().width/55;
 const q=(k,a,c,d)=>(1-k)**2*a+2*(1-k)*k*c+k*k*d;let x,y=0;
 if(t<1.8){const k=ease(t/1.8);x=q(k,W,W*.55,b.left);y=q(k,-760*u,-120*u,0)}
 else if(t<5.3)x=b.left+b.width*ease((t-1.8)/3.5);
 else{const k=ease(Math.min(1,(t-5.3)/1.4));x=q(k,b.right,W*.9,W+60);y=q(k,0,-120*u,-760*u)}
 cur.style.transform=`translate(${x-h.left}px,${y}px)`;cur.style.opacity=Math.min(1,t/.5,Math.max(0,(6.7-t)/.5));toolbar(x,t>1.8&&t<5.3);requestAnimationFrame(play)}
requestAnimationFrame(play);

$("#xp").classList.add("fade");addEventListener("load",rest);
// match the exact lettering width in Figma, at every screen size
function fit(){[["#t1",1239,.5,300],["#t2",1230,-2,244]].forEach(([q,w,o,f])=>{const h=$(q),u=parseFloat(getComputedStyle(h).fontSize)/f;h.style.width="max-content";h.style.left=`calc(50% + ${o*u}px)`;const orig=h.textContent===(q==="#t1"?"MOTION":"DESIGNER");h.style.transform=`translateX(-50%) scaleX(${orig?w*u/h.offsetWidth:Math.min(1,1500*u/h.offsetWidth)})`})}
document.fonts.ready.then(fit);
addEventListener("resize",()=>{fit();rest()});
// any number of software icons still fits the row
const n=icons.length;if(n>11)$("#dock").style.gap=`calc(${Math.max(8,(1610-n*71)/(n-1))}*var(--u))`;
["#exp","#xp",".brows","#dockwrap"].forEach(q=>$$(q).forEach(e=>e.insertAdjacentHTML("beforeend",'<i class="eb l"></i><i class="eb r"></i>')));
// scrolling Mac-style dock
dock.onpointermove=dock.onpointerleave=null;
let mx=-1e4,my=-1e4,shift=0,speed=1,prev=0,items=[];
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY});
document.documentElement.addEventListener("pointerleave",()=>mx=my=-1e4);
function fill(){let a=[...S.software];while(a.length&&a.length<30)a=a.concat(S.software);dock.innerHTML=a.map(s=>`<i>${img(s)}</i>`).join("");items=[...dock.children].map(el=>({el,k:0}))}
fill();
(function glide(now=0){const dt=Math.min(50,now-prev);prev=now;const r=dock.getBoundingClientRect(),u=r.width/1920,w=items[0]?.el.offsetWidth||1,step=w+Math.max(83*u,22),total=step*items.length;
 const near=Math.max(0,1-Math.max(0,r.top-my,my-r.bottom)/(90*u)),range=Math.max(260*u,100);
 speed+=((near>.5?0:1)-speed)*.08;shift=(shift+dt*.05*u*speed)%total;
 items.forEach((it,i)=>{it.x=((i*step-shift)%total+total)%total-step;const d=Math.abs(mx-r.left-it.x-w/2);
  it.k+=((d<range?near*(1+Math.cos(Math.PI*d/range))/2:0)-it.k)*.16});
 const near_=items.filter(it=>it.k>.002);
 items.forEach(it=>{const push=near_.reduce((s,o)=>s+Math.sign(it.x-o.x)*o.k*.55*w,0);it.el.style.transform=`translate(${it.x+push}px,${-it.k*60*u}px) scale(${1+1.1*it.k})`});
 requestAnimationFrame(glide)})();
let amp=0;
function toolbar(x,on){amp+=((on?1:0)-amp)*.07;const left=bar.getBoundingClientRect().left+bar.clientWidth*0,range=Math.max(50,innerWidth*.06);
 const it=tools.map(el=>{const c=left+el.offsetLeft+el.offsetWidth/2,d=Math.abs(x-c);return{el,c,k:d<range?amp*(1+Math.cos(Math.PI*d/range))/2:0}});
 it.forEach(a=>{const push=it.reduce((s,o)=>s+Math.sign(a.c-o.c)*o.k*.175*a.el.offsetWidth,0);a.el.style.transform=`translateX(${push}px) scale(${1+.35*a.k})`});
 bar.style.setProperty("--x",it.reduce((s,a)=>s+a.k*.175*a.el.offsetWidth,0)+"px")}
// Selected Work: auto scroll + drag / swipe
const tr=$("#works .track");let off=0,last=null,sx=0,moved=0,pt=0;
tr.querySelectorAll("a,img").forEach(e=>e.draggable=false);
tr.addEventListener("pointerdown",e=>{if(e.button)return;last=sx=e.clientX;moved=0});
addEventListener("pointermove",e=>{if(last===null)return;off-=e.clientX-last;last=e.clientX;moved=Math.max(moved,Math.abs(e.clientX-sx))});
["pointerup","pointercancel"].forEach(n=>addEventListener(n,()=>last=null));
tr.addEventListener("click",e=>{if(moved>6)e.preventDefault()},true);
(function run(now=0){const half=tr.scrollWidth/2||1,dt=Math.min(50,now-pt);pt=now;
 if(last===null&&!tr.querySelector(".card:hover"))off+=half*dt/90000;
 off=(off%half+half)%half;tr.style.transform=`translateX(${-off}px)`;requestAnimationFrame(run)})();
const mid=Math.floor((tools.length-1)/2);tools.forEach((el,i)=>el.style.animationDelay=`${.8+Math.abs(i-mid)*.09}s`);
if(tools[mid]){const t=tools[mid],p=t.parentNode;t.style.setProperty("--c",p.clientWidth/2-t.offsetLeft-t.offsetWidth/2+"px");t.style.animationName="popmid";t.style.animationDuration=".9s";t.style.animationDelay=".3s"}
// tablet and phone: blur + fade each item as it nears a side edge (no overlay boxes, so no seams)
function edgeBlur(){
 const small=innerWidth<=1100,W=innerWidth,zone=W*.24;
 $$("#dock i").forEach(el=>{
  let t=0;if(small){const r=el.getBoundingClientRect();t=Math.min(1,Math.max(0,(zone-Math.min(r.left+r.width/2,W-r.left-r.width/2))/zone))}
  el.style.filter=t>.02?`blur(${(t*(W<=600?2.5:5)).toFixed(1)}px)`:"";el.style.opacity=t>.02?(1-t*(W<=600?.45:.75)).toFixed(2):""});
 requestAnimationFrame(edgeBlur)}
edgeBlur();
// Core Software: drag / swipe
let dx=null;
dock.addEventListener("pointerdown",e=>{if(e.button)return;dx=e.clientX;e.preventDefault()});
addEventListener("pointermove",e=>{if(dx===null)return;shift-=e.clientX-dx;dx=e.clientX});
["pointerup","pointercancel"].forEach(n=>addEventListener(n,()=>dx=null));
// Brands: slower auto scroll + drag / swipe; small screens blur only the logos at the edges
$$(".brows").forEach((row,n)=>{const track=row.querySelector(".track"),dir=n?-1:1;let pos=0,x=null,before=0;
 row.addEventListener("pointerdown",e=>{if(e.button)return;x=e.clientX;e.preventDefault()});
 addEventListener("pointermove",e=>{if(x===null)return;pos-=e.clientX-x;x=e.clientX});
 ["pointerup","pointercancel"].forEach(k=>addEventListener(k,()=>x=null));
 (function move(now=0){const half=track.scrollWidth/2||1,dt=Math.min(50,now-before);before=now;
  if(x===null)pos+=dir*half*dt/60000;
  pos=(pos%half+half)%half;track.style.transform=`translateX(${-Math.round(pos)}px)`;
  const box=row.getBoundingClientRect(),zone=box.width*.22;
  track.querySelectorAll(".logo").forEach(el=>{let t=0;
   if(innerWidth<=1100){const r=el.getBoundingClientRect(),c=r.left+r.width/2;t=Math.min(1,Math.max(0,(zone-Math.min(c-box.left,box.right-c))/zone))}
   el.style.filter=t>.05?`blur(${(t*3).toFixed(1)}px)`:""});
  requestAnimationFrame(move)})()});
