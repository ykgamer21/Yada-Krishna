const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],S=SITE;
const letters=t=>[...t].map((c,i)=>`<span style="--i:${i}">${c===" "?"&nbsp;":c}</span>`).join("");
const img=(src,alt="")=>`<img src="${src}" alt="${alt}">`;
const here=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",`<nav><a href="index.html">${img(S.logo,"YK")}</a><div>${(S.resume===undefined?S.nav:S.nav.filter(n=>n[0]!=="Resume").concat(S.resume?[["Resume",S.resume]]:[])).map(([n,l])=>`<a class="${l===here||here==="client.html"&&l==="works.html"?"on":""}" href="${l}">${n}</a>`).join("")}</div></nav>`);
$("main").insertAdjacentHTML("afterend",`<footer><p style="left:calc(237*var(--u))">${S.copyright}</p><p style="right:calc(240*var(--u))">${S.city}</p><b>${letters(S.footerName)}</b></footer><div id="blur"></div>`);
function onScroll(){const f=$("footer");document.body.style.setProperty("--s",scrollY*.3+"px");f.classList.toggle("in",$("main").getBoundingClientRect().bottom<innerHeight-f.offsetHeight*.45)}
addEventListener("scroll",onScroll,{passive:true});
const LD=Object.assign({on:true,media:"",text:"YK",seconds:0},S.loader);
let seen=false;try{seen=!!sessionStorage.getItem("seen");sessionStorage.setItem("seen","1")}catch(e){}
const reload=performance.getEntriesByType("navigation")[0]?.type==="reload";
if(LD.on&&(reload||!seen)){const m=!LD.media?LD.text:/\.(mp4|webm|mov)(\?|$)/i.test(LD.media)?`<video src="${LD.media}" autoplay muted loop playsinline></video>`:`<img src="${LD.media}" alt="${LD.text}">`;
 document.body.insertAdjacentHTML("beforeend",`<div id="load">${m}</div>`);
 document.body.classList.add("loading");
 const raf=window.requestAnimationFrame.bind(window);let held=[],going=false;
 window.requestAnimationFrame=f=>going?raf(f):held.push(f);
 window.go=()=>{if(going)return;going=true;document.body.classList.remove("loading");held.forEach(raf);held=[]};
 const hide=()=>setTimeout(()=>{$("#load").classList.add("done");setTimeout(go,350)},0);
 if(LD.background)$("#load").style.background=LD.background;
 const art=$("#load video, #load img");if(art)art.style.width=LD.size||"220px";
 const v=$("#load video"),page=new Promise(r=>addEventListener("load",r));
 let clip=Promise.resolve();
 if(v){v.muted=true;v.play().catch(()=>{});
  // stay until the video has played once
  clip=new Promise(r=>{v.addEventListener("playing",()=>setTimeout(r,(isFinite(v.duration)?v.duration:3)*1000),{once:true});
   v.addEventListener("error",()=>{$("#load").textContent="Cannot load: "+LD.media;$("#load").style.fontSize="18px";setTimeout(r,4000)})})}
 if(LD.seconds>0)setTimeout(hide,LD.seconds*1000);else{Promise.all([page,clip]).then(hide);setTimeout(hide,8000)}}
addEventListener("load",onScroll);

$$("[data-t]").forEach(e=>e.textContent=S.text[e.dataset.t]);
// Figma "progressive blur": stacked layers, stronger towards the bottom
function progressive(el,steps){el.innerHTML+=steps.map((b,i)=>{const a=i*100/steps.length,z=100/steps.length,m=`linear-gradient(#0000 ${a}%,#000 ${a+z}%,#000 ${i===steps.length-1?100:a+2*z}%,#0000 ${i===steps.length-1?100:a+3*z}%)`;return `<i class="pl" style="backdrop-filter:blur(${b}px);-webkit-backdrop-filter:blur(${b}px);mask-image:${m};-webkit-mask-image:${m}"></i>`}).join("")}
progressive($("#blur"),[.5,1,2,4,7,12]);
progressive($("nav"),[5,8,12,18,25]);
$$(".pb").forEach(e=>progressive(e,[1,2,4,7,11,16]));
// missing pictures show a labelled placeholder
addEventListener("error",e=>{const t=e.target;if(t.tagName==="IMG"&&!t.dataset.ph){t.dataset.ph=1;t.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100"><rect width="160" height="100" fill="#ade0ff"/><text x="80" y="54" font-size="12" text-anchor="middle" fill="#003851">${t.alt||"image"}</text></svg>`)}},true);
$$("img").forEach(i=>{if(i.complete&&!i.naturalWidth)i.dispatchEvent(new Event("error"))});
// fade out before opening another page of this site
addEventListener("click",e=>{const a=e.target.closest("a[href]");
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.hasAttribute("download"))return;
 const u=new URL(a.href,location.href);
 if(u.origin!==location.origin||!/(\/|\.html)$/.test(u.pathname)||u.hash)return;
 e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=u.href,350)});
addEventListener("pageshow",()=>document.body.classList.remove("leaving"));
// font files listed in content.js
const own=(S.fonts||[]).filter(f=>f[1]);
if(own.length){document.head.insertAdjacentHTML("beforeend",`<style>${own.map(([w,u])=>`@font-face{font-family:SiteFont;font-weight:${w};src:url("${encodeURI(u)}")}`).join("")}body{font-family:SiteFont,Inter,sans-serif}</style>`);
 own.forEach(([w])=>document.fonts.load(`${w} 16px SiteFont`));document.fonts.ready.then(()=>dispatchEvent(new Event("resize")))}
