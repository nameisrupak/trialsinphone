const WHATSAPP="91XXXXXXXXXX"; // mom’s number: country code first, no + or spaces
const MENU_PDF=""; // link to the menu card PDF (upload it somewhere and paste the link)
const CAKES=["Vanilla","Chocolate","Chocolate truffle","Cookies and cream","Mocha / Choco mocha","Butterscotch","White chocolate mud","Vanilla berry**","Cream cheese","Black forest","White forest","Orange","Choco orange","Pistachio","Strawberry","Choco almond"];
const PREM=["Chocolate Tres Leches","Rosemilk Tres Leches","Neapolitan","Chocolate Enrobage"];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
$("#cakeChips").innerHTML=CAKES.map(c=>`<i>${c}</i>`).join("");
$("#premChips").innerHTML=PREM.map(c=>`<i>${c}</i>`).join("");
$("#pdf").href=MENU_PDF||"#menu";
$("#wa2").href=`https://wa.me/${WHATSAPP}`;

/* order ticket */
function fill(){const t=$("#oType").value;$("#fl").innerHTML=(t==="premium"?PREM:t==="cake"?CAKES:[]).map(f=>`<option value="${f}">`).join("");if(t==="premium")$("#oSize").value="1 kg"}
function upd(){
  const t=$("#oType").value;if(t==="premium"&&$("#oSize").value==="½ kg")$("#oSize").value="1 kg";
  const L=[`Type: ${t==="premium"?"Premium cake":t==="bento"?"Bento cake":"Cake"}`,`Flavour: ${$("#oFlav").value||"not decided yet"}`,`Size: ${$("#oSize").value==="other"?"will tell you":$("#oSize").value}`,`Eggless: ${$("#oEgg").checked?"Yes":"No"}`,`Needed on: ${$("#oDate").value||"not decided yet"}`,`Message on cake: ${$("#oMsg").value||"none"}`,`Name: ${$("#oName").value||"-"}`];
  $("#sum").textContent="";L.forEach(l=>{const d=document.createElement("div");d.textContent=l;$("#sum").appendChild(d)});
  $("#send").href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Mc’s Homebakes! I’d like to order:\n"+L.join("\n"))}`;
}
$("#oType").onchange=()=>{fill();upd()};
["#oFlav","#oSize","#oDate","#oName","#oMsg","#oEgg"].forEach(s=>{$(s).oninput=upd;$(s).onchange=upd});
$("#oDate").min=new Date().toISOString().slice(0,10);fill();upd();

/* hero: letters and dots dodge the pointer */
const wm=$("#wm");wm.innerHTML=[..."Mc’s Homebakes"].map(c=>c===" "?'<span class="sp"></span>':`<span class="l">${c}</span>`).join("");
const hero=$("#top"),dots=[];
for(let i=0;i<16;i++){const d=document.createElement("i");d.className="dot";d.style.setProperty("--s",(14+Math.random()*16)+"px");d.style.left=(Math.random()*96)+"%";d.style.top=(8+Math.random()*84)+"%";hero.appendChild(d);dots.push(d)}
function dodge(els,e,R,P){els.forEach(l=>{const r=l.getBoundingClientRect(),cx=r.left+r.width/2-(l._x||0),cy=r.top+r.height/2-(l._y||0),dx=cx-e.clientX,dy=cy-e.clientY,d=Math.hypot(dx,dy)||1,f=d<R?(1-d/R)*P:0;l._x=dx/d*f;l._y=dy/d*f;l.style.transform=`translate(${l._x}px,${l._y}px) rotate(${l._x*.4}deg)`})}

/* cursor ring + sprinkle trail */
const ring=$("#ring"),cols=["#F06A7E","#DCC7F0","#BDE8D4","#E98C98","#F7D774"];
let rx=0,ry=0,mx=0,my=0,last=0;
addEventListener("pointermove",e=>{
  mx=e.clientX;my=e.clientY;ring.style.opacity=1;
  const t=e.target.closest&&e.target.closest("[data-cur]");
  if(t){ring.textContent=t.dataset.cur;ring.classList.add("on")}else{ring.textContent="";ring.classList.remove("on")}
  if(!reduce){
    if(hero.getBoundingClientRect().bottom>0){dodge(wm.querySelectorAll(".l"),e,170,42);dodge(dots,e,130,50)}
    const n=performance.now();if(n-last>35){last=n;sprinkle(mx,my)}
  }
});
function sprinkle(x,y){
  const s=document.createElement("i");s.className="spr";s.style.background=cols[Math.random()*5|0];s.style.left=x+"px";s.style.top=y+"px";document.body.appendChild(s);
  const dx=(Math.random()-.5)*50;
  s.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${dx}px,${40+Math.random()*50}px) rotate(${Math.random()*540}deg)`,opacity:0}],{duration:700+Math.random()*400,easing:"ease-out"}).onfinish=()=>s.remove();
}
(function loop(){rx+=(mx-rx)*.2;ry+=(my-ry)*.2;ring.style.left=rx+"px";ring.style.top=ry+"px";requestAnimationFrame(loop)})();

/* scrolling: background colour changes, kinetic bands, counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.body.style.background=e.target.dataset.bg}),{rootMargin:"-45% 0px -45% 0px"});
$$("[data-bg]").forEach(s=>io.observe(s));
const bands=[[$("#k1"),1],[$("#k2"),-1]];
function kin(){if(reduce)return;bands.forEach(([b,d])=>{const r=b.parentNode.getBoundingClientRect();b.style.transform=`translateX(${d*(r.top-innerHeight/2)*.7-(d>0?600:900)}px)`})}
addEventListener("scroll",kin,{passive:true});kin();
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const n=+e.target.dataset.n,p=e.target.dataset.plus?"+":"",t0=performance.now();
  (function step(t){const k=Math.min(1,(t-t0)/1600);e.target.textContent=Math.round(n*(1-Math.pow(1-k,3)))+p;if(k<1)requestAnimationFrame(step)})(t0)}),{threshold:.6});
$$("[data-n]").forEach(b=>cio.observe(b));

/* gallery */
const S=[["🎂","#E98C98","Chocolate truffle for a 5th birthday"],["🍓","#F7B7BF","Strawberry cake with fresh berries"],["🧁","#DCC7F0","Cupcake box for an office party"],["🍫","#C79A86","Choco almond for Appa"],["🍰","#BDE8D4","Pistachio for a baby shower"],["🍒","#FFC9BD","Black forest, extra cherries"]];
const wall=$("#wall");let z=10;
S.forEach((s,i)=>{
  const p=document.createElement("div");p.className="pol";p.dataset.cur="Peek";
  p.innerHTML=`<div class="in"><div class="face"><div class="ph" style="background:${s[1]}">${s[0]}</div><p>Sample ${i+1}</p></div><div class="face back"><span>${s[2]}</span></div></div>`;
  p.style.left=(Math.random()*(wall.clientWidth-140)+5)+"px";p.style.top=(Math.random()*300+10)+"px";p.style.transform=`rotate(${Math.random()*24-12}deg)`;wall.appendChild(p);
  let sx,sy,ox,oy,moved=false;
  p.addEventListener("pointerdown",e=>{p.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=p.offsetLeft;oy=p.offsetTop;moved=false;p.style.zIndex=++z});
  p.addEventListener("pointermove",e=>{if(!p.hasPointerCapture(e.pointerId))return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>5)moved=true;p.style.left=Math.max(0,Math.min(wall.clientWidth-130,ox+dx))+"px";p.style.top=Math.max(0,Math.min(wall.clientHeight-160,oy+dy))+"px"});
  p.addEventListener("pointerup",()=>{if(!moved)p.classList.toggle("flip")});
});
