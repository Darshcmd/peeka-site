(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone=matchMedia('(max-width: 760px)');

/* the sea paintings: fetch only the one for the theme you're looking at, and the other when you switch */
const lightQ=matchMedia('(prefers-color-scheme: light)');
function syncSea(){const t=document.documentElement.dataset.theme,day=t?t==='light':lightQ.matches;
  document.querySelectorAll(`img.sea.${day?'day':'night'}[data-src]`).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')})}
syncSea();lightQ.addEventListener('change',syncSea);
new MutationObserver(syncSea).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const rand=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>Math.min(Math.max(v,a),b), DEG=Math.PI/180;

/* the mark: a white tile in black ink, the notch on its top edge with two eyes peeking out */
let markN=0;
function mark(size){const id='tile'+(markN++);
  return `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="${id}"><rect x="4" y="4" width="92" height="92" rx="24"/></clipPath></defs><rect x="4" y="4" width="92" height="92" rx="24" fill="#fff"/><g clip-path="url(#${id})"><path d="M28 0h44v18a12 12 0 0 1-12 12h-20a12 12 0 0 1-12-12z" fill="#111"/><circle cx="42" cy="17" r="6.5" fill="#fff"/><circle cx="58" cy="17" r="6.5" fill="#fff"/><circle class="pup" cx="43" cy="19" r="3.2" fill="#111"/><circle class="pup" cx="59" cy="19" r="3.2" fill="#111"/><path d="M28 52H72M28 64H62M28 76H68" stroke="#111" stroke-width="5" stroke-linecap="round"/></g><rect x="5.5" y="5.5" width="89" height="89" rx="22.5" fill="none" stroke="#111" stroke-width="3"/></svg>`}
document.querySelectorAll('[data-mark]').forEach(el=>{el.outerHTML=mark(+el.dataset.mark)});

/* torn edges */
function tear(el){const n=Math.max(8,Math.round(el.offsetWidth/26)),a=+(el.dataset.amp||2.6),t=[],b=[],l=[],r=[];
  for(let i=0;i<=n;i++){const p=(i/n*100).toFixed(2);t.push(`${p}% ${(Math.random()*a).toFixed(2)}px`);b.unshift(`${p}% calc(100% - ${(Math.random()*a).toFixed(2)}px)`)}
  for(let i=1;i<4;i++){const p=(i/4*100).toFixed(1);r.push(`calc(100% - ${(Math.random()*a*.6).toFixed(2)}px) ${p}%`);l.unshift(`${(Math.random()*a*.6).toFixed(2)}px ${p}%`)}
  el.style.setProperty('--tear',`polygon(${[...t,...r,...b,...l].join(',')})`)}
const tearAll=()=>document.querySelectorAll('.torn').forEach(tear);tearAll();

/* eyes follow the pointer */
const pups=[...document.querySelectorAll('.pup')],nEyes=[...document.querySelectorAll('#notch .eyes b')],wEyes=[...document.querySelectorAll('.word .e i')];
let px=-1e4,py=-1e4;
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;
  const mv=(el,m)=>{const r=el.getBoundingClientRect(),dx=px-(r.left+r.width/2),dy=py-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(m,d/60);return [dx/d*k,dy/d*k]};
  pups.forEach(p=>{const [x,y]=mv(p,2.4);p.setAttribute('transform',`translate(${x} ${y})`)});
  nEyes.forEach(p=>{const [x,y]=mv(p,1.6);p.style.transform=`translate(${x}px,${y}px)`});
  /* the big wordmark: measure from the letter (not the moving pupil) and stay inside the e's eye */
  wEyes.forEach(p=>{const e=p.parentElement,r=e.getBoundingClientRect(),F=parseFloat(getComputedStyle(e).fontSize),
    cx=r.left+r.width*.61,cy=r.top+r.height*.525,dx=px-cx,dy=py-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/160);
    p.style.transform=`translate(${(dx/d*k*F*.05).toFixed(2)}px,${(dy/d*k*F*.016).toFixed(2)}px)`});
},{passive:true});

/* ---------- hero parallax: scroll sinks near layers, the pointer tilts them ---------- */
const hero=document.querySelector('.hero');
const layers=[...hero.querySelectorAll('[data-depth]')].map(el=>({el,d:+el.dataset.depth,t:+(el.dataset.tilt||0)}));
let tx=0,ty=0,cx=0,cy=0;
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1},{passive:true});
hero.addEventListener('pointerleave',()=>{tx=0;ty=0});
function parallax(){cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;const s=Math.min(scrollY,1200);
  for(const L of layers)L.el.style.transform=`translate3d(${(-cx*L.t).toFixed(2)}px,${(s*L.d-cy*L.t*.6).toFixed(2)}px,0)`}

/* ---------- butterflies ---------- */
const SPECIES=[
  {src:'art/fly-cabbage-white.webp',sh:'art/fly-cabbage-white-shadow.webp',w:125,h:89,hz:5.5},
  {src:'art/fly-brimstone.webp',sh:'art/fly-brimstone-shadow.webp',w:129,h:98,hz:5},
  {src:'art/fly-small-blue.webp',sh:'art/fly-small-blue-shadow.webp',w:121,h:97,hz:6.5},
];
const layer=document.getElementById('flock');
const flock=[];
let W=0,H=0,perches=[];
function measure(){const r=hero.getBoundingClientRect();W=r.width;H=r.height;
  perches=[...hero.querySelectorAll('[data-perch]')].map(el=>{const b=el.getBoundingClientRect();const [fx,fy]=el.dataset.perch.split(',').map(Number);return {el,x:b.left-r.left+fx*b.width,y:b.top-r.top+fy*b.height}})}
function hatch(sp,i){
  layer.insertAdjacentHTML('beforeend',`<i class="bf-shadow" style="width:${sp.w+16}px;height:${sp.h+16}px;background-image:url(${sp.sh})"></i><div class="bf" style="width:${sp.w}px;height:${sp.h}px;--src:url(${sp.src})"><div class="bf-stage"><i></i><i></i></div></div>`);
  const el=layer.lastChild;
  return {sp,el,shadow:el.previousSibling,wings:el.firstChild.children,x:0,y:0,hd:rand(-30,30),
    size:(phone.matches?.32:.42)*rand(.9,1.08),mode:'rest',perch:null,leg:null,ph:rand(0,6),amp:0,lift:0,glide:0,nextGlide:rand(1.5,3),rest:rand(1,3)+i*1.6,beat:0,seed:rand(0,9)};
}
function draw(b,x,y,hd,lift,wing){
  const {w,h}=b.sp,s=b.size*(1+.12*lift),sp=s*(1+.3*lift),off=(4+34*lift)*b.size*2;
  b.el.style.transform=`translate3d(${x-w/2}px,${y-h/2}px,0) rotate(${hd}deg) scale(${s})`;
  b.wings[0].style.transform=`rotateY(${wing}deg)`;b.wings[1].style.transform=`rotateY(${-wing}deg)`;
  b.shadow.style.transform=`translate3d(${x-w/2-8+off*.8}px,${y-h/2-8+off}px,0) rotate(${hd}deg) scale(${sp*Math.cos(wing*DEG)},${sp})`;
  b.shadow.style.opacity=lift?`calc(var(--bf-shadow) * ${(1-.55*lift).toFixed(2)})`:'';
}
const textBox=()=>{const c=hero.querySelector('.hero-copy').getBoundingClientRect(),r=hero.getBoundingClientRect();return {l:c.left-r.left+W*.2,r:c.right-r.left-W*.2,t:c.top-r.top+30,b:c.bottom-r.top}};
function airPoint(){const tb=textBox();for(let k=0;k<12;k++){const x=rand(60,W-60),y=rand(70,H*.62);if(!(x>tb.l&&x<tb.r&&y>tb.t&&y<tb.b))return {x,y}}return {x:rand(60,W-60),y:rand(70,H*.5)}}
function freePerch(b){const open=perches.filter(p=>!flock.some(o=>o!==b&&o.perch===p)&&Math.hypot(p.x-b.x,p.y-b.y)>160);return open.length?open[Math.floor(Math.random()*open.length)]:null}
/* one leg of flight: a cubic curve that leaves along the current heading */
function plan(b,to,landing,fromX,fromY){
  const x0=fromX??b.x,y0=fromY??b.y,dir=b.hd*DEG;
  const chord=Math.hypot(to.x-x0,to.y-y0),reach=clamp(chord*.45,50,220);
  const x1=x0+Math.sin(dir)*reach,y1=y0-Math.cos(dir)*reach;
  const arrive=landing?-Math.PI/2+rand(-.4,.4):Math.atan2(to.y-y1,to.x-x1)+rand(-.6,.6);
  const c=clamp(chord*.35,40,170);
  const x2=to.x-Math.cos(arrive)*c,y2=to.y-Math.sin(arrive)*c;
  const len=(chord+Math.hypot(x1-x0,y1-y0)+Math.hypot(to.x-x2,to.y-y2)+c)/2;
  b.leg={x0,y0,x1,y1,x2,y2,x3:to.x,y3:to.y,t:0,d:clamp(len/rand(42,62),2.2,9),landing,takeoff:b.mode!=='fly'};
  b.mode='fly';
}
function takeoff(b,awayX,awayY){
  b.perch=null;
  if(awayX!=null){const a=Math.atan2(b.x-awayX,-(b.y-awayY))/DEG;b.hd=a}
  const p=Math.random()<.35?freePerch(b):null;
  if(p){b.perch=p;plan(b,p,true)}else plan(b,airPoint(),false);
}
function enter(b,i){/* fly in from just past a side edge */
  const left=i%2===0;b.x=left?-60:W+60;b.y=rand(H*.12,H*.45);b.hd=left?rand(60,110):rand(-110,-60);
  b.mode='fly';const p=airPoint();plan(b,p,false,b.x,b.y);b.leg.takeoff=false;
}
function step(b,dt){
  if(b.mode==='rest'){
    b.rest-=dt;
    /* now and then the wings open and close while resting */
    b.beat-=dt;let wing=0;
    if(b.beat<=0&&b.beat>-1.1){wing=35*(1-Math.cos(2*Math.PI*(-b.beat)/1.1))/2}else if(b.beat<=-1.1){b.beat=rand(2,4.5)}
    if(b.settle>0){b.settle-=dt;wing=40*(1-Math.cos(2*Math.PI*2*(1-b.settle/.9)))/2}
    draw(b,b.x,b.y,b.hd,0,wing);
    if(b.rest<=0)takeoff(b);
    return;
  }
  const L=b.leg;L.t+=dt;let u=Math.min(L.t/L.d,1);
  /* ease only where it starts from rest or ends on a perch, so air legs chain smoothly */
  let s=u;if(L.takeoff&&L.landing)s=(1-Math.cos(Math.PI*u))/2;else if(L.takeoff)s=1-Math.pow(1-u,1.6)*(1-u*.0);else if(L.landing)s=Math.sin(u*Math.PI/2);
  const m=1-s;
  const x=m*m*m*L.x0+3*m*m*s*L.x1+3*m*s*s*L.x2+s*s*s*L.x3;
  const y=m*m*m*L.y0+3*m*m*s*L.y1+3*m*s*s*L.y2+s*s*s*L.y3;
  const dx=3*m*m*(L.x1-L.x0)+6*m*s*(L.x2-L.x1)+3*s*s*(L.x3-L.x2);
  const dy=3*m*m*(L.y1-L.y0)+6*m*s*(L.y2-L.y1)+3*s*s*(L.y3-L.y2);
  const len=Math.hypot(dx,dy)||1;
  /* wings: steady beats, with a short glide every couple of seconds */
  b.nextGlide-=dt;if(b.nextGlide<=0){b.glide=rand(.35,.7);b.nextGlide=rand(1.6,3.4)}
  if(b.glide>0)b.glide-=dt;
  const left=L.d-L.t,endBeat=L.landing&&left<.45;
  const hz=endBeat?3:b.sp.hz;b.ph+=2*Math.PI*hz*dt;
  const ampT=b.glide>0?14:(L.landing?72*clamp(left/.25,0,1):72);b.amp+=(ampT-b.amp)*Math.min(1,dt*8);
  const wing=b.amp*(1-Math.cos(b.ph))/2;
  /* lift rises off a perch and settles onto one; each beat bobs it a little */
  const liftT=(L.takeoff?Math.min(1,u*3):1)*(L.landing?Math.min(1,left/.5):1)*.55;b.lift+=(liftT-b.lift)*Math.min(1,dt*6);
  const bob=Math.sin(b.ph)*2.4+Math.sin(L.t*2.1+b.seed)*6*Math.sin(Math.PI*u);
  const hx=x-(dy/len)*bob,hy=y+(dx/len)*bob;
  const want=Math.atan2(dx,-dy)/DEG;let diff=((want-b.hd)%360+540)%360-180;b.hd+=diff*Math.min(1,dt*7);
  /* a pointer close by nudges it off course */
  const r=heroRect,pdx=hx-(px-r.left),pdy=hy-(py-r.top),pd=Math.hypot(pdx,pdy);
  if(pd<90&&!L.landing&&L.t>.4){b.x=hx;b.y=hy;b.hd=Math.atan2(pdx,-pdy)/DEG;plan(b,airPoint(),false);return draw(b,hx,hy,b.hd,b.lift,wing)}
  b.x=hx;b.y=hy;draw(b,hx,hy,b.hd,b.lift,wing);
  if(u>=1){
    if(L.landing){b.mode='rest';b.x=L.x3;b.y=L.y3;b.hd=(Math.abs(b.hd)>90?180:0)+rand(-12,12);b.rest=rand(3,8);b.settle=.9;b.beat=rand(1.5,3);b.lift=0;b.amp=0}
    else{const p=Math.random()<.3?freePerch(b):null;if(p){b.perch=p;plan(b,p,true)}else plan(b,airPoint(),false);b.leg.takeoff=false}
  }
}
function startle(){const r=hero.getBoundingClientRect();for(const b of flock)if(b.mode==='rest'&&Math.hypot(b.x-(px-r.left),b.y-(py-r.top))<110){b.settle=0;takeoff(b,px-r.left,py-r.top)}}
hero.addEventListener('pointermove',startle,{passive:true});

measure();
const count=phone.matches?2:4;
for(let i=0;i<count;i++)flock.push(hatch(SPECIES[i%SPECIES.length],i));
if(reduce){/* still life: each one rests on a perch */
  flock.forEach((b,i)=>{const p=perches[i%perches.length];b.x=p.x;b.y=p.y;draw(b,b.x,b.y,rand(-12,12),0,20)});
}else{
  flock.forEach((b,i)=>{b.x=-200;b.y=-200;draw(b,-200,-200,0,0,0);setTimeout(()=>{enter(b,i);b.live=true},1400+i*1700)});
}
addEventListener('resize',()=>{clearTimeout(window._rm);window._rm=setTimeout(()=>{measure();tearAll()},150)});
document.fonts?.ready.then(measure);

/* one clock for the hero */
let heroOn=true,heroRect=hero.getBoundingClientRect(),last=performance.now(),heroLoop=false;
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
  if(reduce||!heroOn||document.hidden){heroLoop=false;return}
  heroRect=hero.getBoundingClientRect();parallax();for(const b of flock)if(b.live)step(b,dt);
  requestAnimationFrame(frame)}
function wakeHero(){if(heroLoop||reduce||!heroOn||document.hidden)return;heroLoop=true;last=performance.now();requestAnimationFrame(frame)}
new IntersectionObserver(([e])=>{heroOn=e.isIntersecting;wakeHero()}).observe(hero);
document.addEventListener('visibilitychange',wakeHero);
wakeHero();

/* ---------- the laptop: a small working peeka ---------- */
const notch=document.getElementById('notch'),reel=document.getElementById('reel'),reelBox=reel.parentElement,ta=document.getElementById('script');
const esc=t=>t.replace(/[<&]/g,c=>c=='<'?'&lt;':'&amp;');
let mode='interview',playing=false,ivOn=false,meetBusy=false,scrollMode='steady',speed=1,off=0,wi=0,wordClock=0,meetTimers=[];
const keepOpen=()=>playing||ivOn||meetBusy;
let closeT=0;
const open=v=>{if(v)clearTimeout(closeT);notch.classList.toggle('open',v)};
const closeSoon=ms=>{clearTimeout(closeT);closeT=setTimeout(()=>{if(!keepOpen()&&!notch.matches(':hover'))open(false)},ms)};
const glow=(ms=900)=>{notch.classList.add('glow');setTimeout(()=>notch.classList.remove('glow'),ms)};
function setStatic(html){reelBox.classList.add('static');reel.style.transform='';reel.innerHTML=html}
function loadScript(){reelBox.classList.remove('static');
  const lines=ta.value.split(/\n+/).map(x=>x.trim()).filter(Boolean);
  reel.innerHTML=lines.map(l=>`<div>${l.split(/\s+/).map(w=>`<span>${esc(w)}</span>`).join(' ')}</div>`).join('')+'<div class="dim">the end</div>';
  off=0;wi=0;wordClock=0;reel.style.transform='translateY(0)'}
function renderNotch(){
  if(ivOn)return;
  if(mode==='script')loadScript();
  else if(mode==='interview')setStatic('<div>pick a call app. your replies show up here.</div>');
  else if(mode==='meet'&&!meetBusy)setStatic('<div class="dim">say “peeka” and what you need.</div>');
  else if(mode==='practice')setStatic(`<div>${esc(document.getElementById('pq').textContent)}</div>`);
}
/* tabs */
const sideBtns=[...document.querySelectorAll('.side button')];
const HINTS={interview:'pick a call app, then watch the notch',script:'press play and read it in the notch',meet:'tap a phrase, then watch the notch',practice:'answer out loud, the question waits up top'};
const hintT=document.getElementById('hintT');
function setHint(k){const t=HINTS[k];if(!hintT||hintT.textContent===t)return;hintT.classList.add('swap');setTimeout(()=>{hintT.textContent=t;hintT.classList.remove('swap')},220)}
function setMode(m){mode=m;queueMicrotask(()=>wakeDemo());setHint(m);sideBtns.forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));
  document.querySelectorAll('.pane').forEach(p=>p.hidden=p.dataset.p!==m);
  if(m!=='script'&&playing)togglePlay(false);
  renderNotch();if(m!=='script'||ivOn)open(true);closeSoon(2600)}
sideBtns.forEach((b,i)=>{b.addEventListener('click',()=>setMode(b.dataset.m));
  b.addEventListener('keydown',e=>{const d=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();const n=sideBtns[(i+d+4)%4];n.focus();setMode(n.dataset.m)}})});
/* prompter */
ta.addEventListener('input',()=>{if(!ivOn)loadScript()});
const playBtn=document.getElementById('play');
function togglePlay(v=!playing){playing=v;if(v)queueMicrotask(()=>wakeDemo());playBtn.textContent=v?'pause':'play';playBtn.classList.toggle('on',v);
  if(v){if(ivOn)return;if(reel.querySelector('.dim')&&off>reel.scrollHeight-60)loadScript();open(true);glow()}else closeSoon(1200)}
playBtn.addEventListener('click',()=>togglePlay());
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{scrollMode=b.dataset.scroll;document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));loadScript()}));
document.getElementById('speed').addEventListener('input',e=>speed=+e.target.value);
/* interview mode: hears their question, writes your reply, scrolls it at your pace */
const QA=[
  ['so tell me a bit about yourself and what you’re working on right now.','sure. i’m a developer who likes building small, focused tools. right now i’m working on peeka, a teleprompter that lives in the macbook notch. i designed and shipped the first version in about two weeks, on my own.'],
  ['what was the hardest decision you made on that project?','probably the name. i liked the first one, but people kept confusing it with another app. i tested three options with ten users, picked the clearest, and shipped the change the same day.'],
  ['why do you want to join our team?','because you build tools people use every day and you care about the small details. that’s the work i enjoy most, and i’d like to do it with people who care about it too.'],
];
const callwin=document.getElementById('callwin'),app=document.getElementById('app');
let iv={q:0,phase:'listen',t:0,n:0,shown:0,said:0,off:0},ivPace=1,qEl=null,aEl=null,aSpans=[];
/* pace: follows the speaker on its own until you grab the slider */
const paceBox=document.getElementById('pace'),paceIn=document.getElementById('ivPace'),paceLbl=document.getElementById('paceLbl'),paceAuto=document.getElementById('paceAuto');
let paceIsAuto=true,paceGoal=1,paceGoalT=0,lastLbl='',lastTrend=0;
const wpm=v=>Math.round(60000/(360/v));
function paceLabel(t){if(t!==lastLbl){lastLbl=t;paceLbl.textContent=t}}
function setPaceAuto(v){paceIsAuto=v;paceBox.classList.toggle('auto',v);paceAuto.hidden=v;
  if(v){paceGoalT=0;paceLabel('matching your pace')}else paceLabel(`your pace, ${wpm(ivPace)} wpm`)}
paceIn.addEventListener('input',e=>{ivPace=+e.target.value;if(paceIsAuto)setPaceAuto(false);paceLabel(`your pace, ${wpm(ivPace)} wpm`)});
paceAuto.addEventListener('click',()=>setPaceAuto(true));
function paceTick(dt){if(!paceIsAuto)return;
  if(iv.phase!=='speak'){paceLabel(iv.phase==='listen'?'listening for your pace':'ready when you are');return}
  paceGoalT-=dt;if(paceGoalT<=0){paceGoal=.7+Math.random()*.85;paceGoalT=1600+Math.random()*1400}
  const before=ivPace;ivPace+=(paceGoal-ivPace)*Math.min(1,dt/700);paceIn.value=ivPace.toFixed(2);
  const trend=Math.abs(paceGoal-ivPace)<.04?0:Math.sign(ivPace-before);if(trend)lastTrend=trend;
  paceLabel(trend>0?`speeding up, ${wpm(ivPace)} wpm`:trend<0?`slowing down, ${wpm(ivPace)} wpm`:`matching you, ${wpm(ivPace)} wpm`)}
function ivRound(){const [q,a]=QA[iv.q%QA.length];iv.phase='listen';iv.t=0;iv.n=0;iv.shown=0;iv.said=0;iv.off=0;
  reelBox.classList.add('static');reel.style.transform='';
  reel.innerHTML=`<div class="live"><p class="they"><em>they</em><span id="ivQ"></span><i class="ear" aria-hidden="true"></i></p><div class="say"><em>you</em><div class="sayWin"><div id="ivA">${a.split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ')}</div></div></div></div>`;
  qEl=document.getElementById('ivQ');aEl=document.getElementById('ivA');aSpans=[...aEl.children]}
function ivStep(dt){const [q]=QA[iv.q%QA.length],qw=q.split(' ');iv.t+=dt;paceTick(dt);
  if(iv.phase==='listen'){const n=Math.min(qw.length,Math.floor(iv.t/210));if(n!==iv.n){iv.n=n;qEl.textContent=qw.slice(0,n).join(' ')}
    if(n>=qw.length&&iv.t>qw.length*210+500){iv.phase='write';iv.t=0;reel.querySelector('.ear').remove()}}
  else if(iv.phase==='write'){const n=Math.min(aSpans.length,Math.floor(iv.t/45));for(;iv.shown<n;iv.shown++)aSpans[iv.shown].classList.add('shown');
    if(n>=aSpans.length&&iv.t>aSpans.length*45+400){iv.phase='speak';iv.t=0;glow(600)}}
  else if(iv.phase==='speak'){if(iv.t>360/ivPace&&iv.said<aSpans.length){aSpans[iv.said].classList.add('said');iv.said++;iv.t=0}
    const cur=aSpans[Math.min(iv.said,aSpans.length-1)];const target=Math.max(0,cur.offsetTop-21);iv.off+=(target-iv.off)*.1;aEl.style.transform=`translateY(${-iv.off}px)`;
    if(iv.said>=aSpans.length&&iv.t>1600){iv.q++;ivRound()}}
}
function setInterview(v,appName='Google Meet'){ivOn=v;if(v)queueMicrotask(()=>wakeDemo());setHint(mode);document.querySelector('.hint').classList.toggle('off',v);
  document.querySelectorAll('.chips button').forEach(c=>c.setAttribute('aria-disabled',v));
  document.getElementById('meetHint').textContent=v?'interview mode is running. end it to use meeting commands.':'say “peeka” and what you need. tap one to hear it.';
  callwin.hidden=!v;app.classList.toggle('min',v);notch.classList.toggle('live',v);
  if(v){togglePlay(false);meetTimers.forEach(clearTimeout);meetBusy=false;document.getElementById('cwTitle').textContent=appName;iv.q=0;setPaceAuto(true);ivRound();open(true);glow()}
  else{renderNotch();closeSoon(1200)}}
document.querySelectorAll('.launch button').forEach(b=>b.addEventListener('click',()=>setInterview(true,b.dataset.app)));
document.getElementById('ivEnd').addEventListener('click',()=>setInterview(false));
/* meeting commands */
const MEET={
  notes:[['notes','launch moves to <span class="hl">friday</span>'],['','maya owns the <span class="hl">release checklist</span>'],['','next sync on <span class="hl">tuesday</span>']],
  captions:[['maya','so let’s move the launch to friday.'],['sam','i can take the release notes.'],['maya','great, then we’re set.']],
  translate:[['maya','movamos el lanzamiento al viernes.'],['sam','yo me encargo de las notas.'],['maya','perfecto, entonces listo.']],
  recap:[['recap','launch on <span class="hl">friday</span>'],['','maya: checklist, sam: notes'],['','one open question on pricing']],
};
document.querySelectorAll('.chips button').forEach(c=>c.addEventListener('click',()=>{
  if(ivOn)return;meetTimers.forEach(clearTimeout);meetTimers=[];meetBusy=true;
  setStatic(`<div>${esc(c.textContent)}</div>`);open(true);glow(1000);
  const rows=MEET[c.dataset.cmd];let html='';
  rows.forEach((r,i)=>meetTimers.push(setTimeout(()=>{html+=`<em>${r[0]}</em><span class="fade-in">${r[1]}</span>`;setStatic(`<div class="prep">${html}</div>`)},1300+i*1100)));
  meetTimers.push(setTimeout(()=>{meetBusy=false;closeSoon(10)},1300+rows.length*1100+3200));
}));
/* practice */
const QS=['tell me about a hard tradeoff you made.','why do you want this role?','tell me about a time you were wrong.','what are you proud of building?'];let qi=0;
const pq=document.getElementById('pq'),ans=document.getElementById('answer');
document.getElementById('nextq').addEventListener('click',()=>{qi=(qi+1)%QS.length;pq.textContent=QS[qi];ans.value='';renderNotch();open(true)});
document.getElementById('grade').addEventListener('click',()=>{
  const t=ans.value.trim();if(!t){ans.focus();ans.placeholder='write a few sentences first, then get notes.';return}
  const words=t.split(/\s+/).length,fill=(t.match(/\b(um+|uh+|like|you know|basically|actually|kind of|sort of)\b/gi)||[]),secs=Math.round(words/150*60);
  const tip=words<25?'add one concrete example with a number.':fill.length>2?'pause instead of reaching for filler words.':/^(i |we |my )/i.test(t)?'good start. end with what you learned.':'lead with the decision, then why.';
  setStatic(`<div class="prep"><em>length</em><span>${words} words, about ${secs}s out loud</span><em>fillers</em><span>${fill.length?fill.length+' ('+[...new Set(fill.map(f=>f.toLowerCase()))].join(', ')+')':'none'}</span><em>tip</em><span class="fade-in">${tip}</span></div>`);open(true);glow();
  closeSoon(6000)});
/* hover, focus and shortcuts */
notch.addEventListener('mouseenter',()=>open(true));notch.addEventListener('mouseleave',()=>{if(!keepOpen())open(false)});
notch.addEventListener('focus',()=>open(true));notch.addEventListener('blur',()=>{if(!keepOpen())open(false)});
addEventListener('keydown',e=>{if(!(e.ctrlKey&&e.altKey&&e.metaKey))return;const k=e.key.toLowerCase();
  if(k==='p'){e.preventDefault();setMode('script');togglePlay()}else if(k==='i'){e.preventDefault();setMode('interview');setInterview(!ivOn)}});
loadScript();renderNotch();
let lt=performance.now(),demoLoop=false;function tick(t){const dt=Math.min(50,t-lt);lt=t;
  if(!(ivOn||playing&&mode==='script')||reduce||document.hidden){demoLoop=false;return}
  if(ivOn&&!reduce)ivStep(dt);
  if(playing&&!ivOn&&mode==='script'&&!reduce){
    if(scrollMode==='steady'){off+=dt*.018*speed;if(off>reel.scrollHeight-40)off=0}
    else{const spans=reel.querySelectorAll('span');wordClock+=dt*speed;if(wordClock>300&&wi<spans.length){spans[wi].classList.add('said');wi++;wordClock=0}
      const cur=spans[Math.min(wi,spans.length-1)];if(cur){const target=Math.max(0,cur.offsetTop-26);off+=(target-off)*.08}
      if(wi>=spans.length&&wordClock>1500)loadScript()}
    reel.style.transform=`translateY(${-off}px)`}
  requestAnimationFrame(tick)}
function wakeDemo(){if(demoLoop)return;demoLoop=true;lt=performance.now();requestAnimationFrame(tick)}
document.addEventListener('visibilitychange',wakeDemo);
if(!reduce)setTimeout(()=>{open(true);glow(1100);closeSoon(3200)},2400);

/* ---------- trailers ---------- */
const T={
 interview:{h:'interview mode',p:'peeka hears the question, writes a reply in your words and scrolls it at the pace you speak. start it from meet, zoom, teams or any call app.',k:'⌃⌥⌘ i starts and ends interview mode',
  q:'what was the hardest decision you made on that project?'.split(' '),a:'probably the name. i tested three options with ten users, picked the clearest, and shipped it the same day.'.split(' '),
  draw(r,i){const ph=i%40,qn=Math.min(this.q.length,ph),an=Math.max(0,ph-this.q.length-2)*2;r.innerHTML=`<div class="prep"><em>they</em><span>${this.q.slice(0,qn).join(' ')}</span><em>you</em><span>${this.a.map((w,j)=>`<span style="opacity:${j<an?1:0};color:${j<an-6?'rgb(255 255 255 / .35)':'#f4f1ea'}">${w}</span>`).join(' ')}</span></div>`}},
 talk:{h:'teleprompter',p:'pick a fixed speed, let it match your pace, or let it follow the exact words you say. pause, and it waits for you.',k:'⌃⌥⌘ p starts or pauses',
  words:'thanks everyone for coming. today i want to show you something small that changed how i give talks.'.split(' '),
  draw(r,i){const w=this.words,n=i%(w.length+6);r.innerHTML=`<div style="text-align:left">${w.map((x,j)=>`<span style="color:${j<n?'rgb(255 255 255 / .35)':'#f4f1ea'}">${x}</span>`).join(' ')}</div>`}},
 meet:{h:'meetings',p:'say “peeka” and what you need: notes, captions, a translation, a recap or a timer. it glows once so you know it heard you.',k:'⌃⌥⌘ k talks to peeka',
  draw(r,i){const ph=i%12;r.innerHTML=ph<4?`<div>“peeka, take notes.”</div>`:`<div class="prep"><em>notes</em><span>launch moves to <b style="background:rgb(246 227 160 / .25);font-weight:500">friday</b></span><em></em><span>maya owns the release checklist</span></div>`;
   document.getElementById('tnotch').classList.toggle('glow',ph===4);const c=document.getElementById('tcap');c.hidden=ph<5;c.textContent='so let’s move the launch to friday, maya can own the checklist.'}},
 study:{h:'practice',p:'a mock interviewer asks, you answer out loud, and you get notes on pace, filler words and structure.',k:'open practice from the menu bar',
  draw(r,i){const s=i%10;r.innerHTML=`<div class="prep"><em>asked</em><span>tell me about a hard tradeoff.</span><em>pace</em><span>${140+s} words a minute, a little fast</span><em>fillers</em><span>“like”, ${Math.min(3,s>>1)} times</span><em>tip</em><span>lead with the decision, then why.</span></div>`}},
};
let cur='interview',fr=0;const tre=document.getElementById('treel');
function show(k){cur=k;fr=0;const t=T[k];document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===k));
  document.getElementById('th').textContent=t.h;document.getElementById('tp').textContent=t.p;document.getElementById('tk').textContent=t.k;
  document.getElementById('tcap').hidden=true;document.getElementById('tnotch').classList.remove('glow');t.draw(tre,0)}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.t)));
show('interview');
if(!reduce)setInterval(()=>{fr++;T[cur].draw(tre,fr)},360);

/* ---------- trailer: one clock drives every scene ---------- */
(()=>{
const film=document.getElementById('film');
const S=[
  {k:'open',d:4.2,cap:'an interview on google meet.'},
  {k:'call',d:4.8,cap:'the interviewer asks a question.'},
  {k:'notch',d:5.6,cap:'peeka writes an answer under the camera.'},
  {k:'share',d:5,cap:'it doesn’t show up on screen share.'},
  {k:'talk',d:6.6,cap:'in a talk, it follows your voice.'},
  {k:'meet',d:6.6,cap:'in a meeting, ask it for notes.'},
  {k:'prac',d:6,cap:'practice with a mock interviewer.'},
  {k:'priv',d:5,cap:'your voice stays on your mac.'},
  {k:'end',d:6,cap:''},
];
let acc=0;S.forEach(x=>{x.t0=acc;acc+=x.d});const total=acc;
const scs=[...film.querySelectorAll('.sc')],cap=document.getElementById('fcap'),bg=film.querySelector('.f-bg'),bar=document.getElementById('fbar');
bar.innerHTML=S.map(x=>`<i style="flex:${x.d}"><b></b></i>`).join('');const fills=[...bar.querySelectorAll('b')];
const W='thanks for having me. today i want to show you something small that changed how i give talks.'.split(' ');
const fw=document.getElementById('fwords');fw.innerHTML='<div>'+W.map(w=>`<span>${w}</span>`).join(' ')+'</div>';const fws=[...fw.querySelectorAll('span')];
const waves=[document.getElementById('fwave'),document.getElementById('fwave2')];waves.forEach(w=>w.innerHTML='<i></i>'.repeat(18));
let t=0,playing=false,last=0,cur=-1;
function render(){
  let i=S.findIndex(x=>t<x.t0+x.d);if(i<0)i=S.length-1;const sc=S[i],l=t-sc.t0;
  if(i!==cur){cur=i;film.dataset.scene=sc.k;scs.forEach(e=>e.classList.toggle('on',e.dataset.s.split(' ').includes(sc.k)));
    cap.classList.remove('on');setTimeout(()=>{if(cur===i){cap.textContent=sc.cap;cap.classList.toggle('on',!!sc.cap)}},sc.k==='open'?250:420)}
  film.querySelectorAll('.sc.on [data-at]').forEach(e=>e.classList.toggle('in',l>=+e.dataset.at));
  film.querySelectorAll('.sc:not(.on) [data-at].in').forEach(e=>e.classList.remove('in'));
  bg.style.transform=`scale(${1.04+.1*t/total}) translateX(${-1.5*t/total}%)`;
  if(sc.k==='talk'){const n=Math.floor((l-.6)*3.1);fws.forEach((s,j)=>s.classList.toggle('said',j<n))}
  if(sc.k==='talk'||sc.k==='prac'){const w=waves[sc.k==='talk'?0:1];[...w.children].forEach((b,j)=>b.style.height=(18+70*Math.abs(Math.sin(t*7+j*.9)*Math.sin(t*2.3+j*.4)))+'%')}
  S.forEach((x,j)=>fills[j].style.width=(j<i?100:j>i?0:l/x.d*100)+'%');
  bar.setAttribute('aria-valuenow',Math.round(t/total*100));
}
const icon=document.getElementById('fpi'),pbtn=document.getElementById('fplay');
function setPlay(v){playing=v;film.classList.toggle('paused',!v);film.classList.remove('idle');icon.setAttribute('d',v?'M4 3h3v10H4zM9 3h3v10H9z':'M4 2.5v11l9-5.5z');pbtn.setAttribute('aria-label',v?'pause':'play');if(v){if(t>=total-.05)t=0;last=performance.now();requestAnimationFrame(loop)}}
function loop(now){if(!playing)return;t+=Math.min(.1,(now-last)/1000);last=now;if(t>=total){t=total-.001;render();setPlay(false);return}render();requestAnimationFrame(loop)}
pbtn.addEventListener('click',()=>setPlay(!playing));
document.getElementById('fstart').addEventListener('click',()=>setPlay(true));
function seek(e){const r=bar.getBoundingClientRect();t=clamp((e.clientX-r.left)/r.width,0,.999)*total;cur=-1;render()}
bar.addEventListener('click',seek);
bar.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();
  const i=S.findIndex(x=>t<x.t0+x.d);const j=clamp(i+d,0,S.length-1);t=S[j].t0+.01;cur=-1;render()});
film.addEventListener('keydown',e=>{if(e.key===' '&&e.target===film){e.preventDefault();setPlay(!playing)}});
render();
if(reduce){film.classList.add('idle','paused')}
else{let started=false;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!started){started=true;setPlay(true)}else if(!e.isIntersecting&&playing){setPlay(false)}},{threshold:.55}).observe(film)}
})();

/* ---------- clippings land the first time they come into view ---------- */
if(!reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('landing');io.unobserve(e.target)}}),{threshold:.4});document.querySelectorAll('.clipw').forEach((c,i)=>{c.style.animationDelay=i*.12+'s';io.observe(c)})}

/* ---------- theme ---------- */
const root=document.documentElement;
document.getElementById('theme').addEventListener('click',()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':!matchMedia('(prefers-color-scheme: light)').matches;root.dataset.theme=dark?'light':'dark'});

/* Support note: "buy me a coffee" links open a small note with ways to say thanks.
   Set UPI to a UPI ID (and add assets/upi-qr.png) to show the UPI option. */
(()=>{
  const UPI='soni.darsh2004@okaxis';
  const dlg=document.getElementById('support');if(!dlg||!dlg.showModal)return;
  if(UPI){const box=dlg.querySelector('.upi');box.hidden=false;box.querySelector('code').textContent=UPI;box.querySelector('img').src='assets/upi-qr.png';
    box.querySelector('.open').href=`upi://pay?pa=${UPI}&pn=Peeka&cu=INR`}
  let back=null;
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href*="buymeacoffee.com"]');
    if(!a||dlg.contains(a)||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
    e.preventDefault();back=a;dlg.showModal();tear(dlg.querySelector('.sheet'));
  });
  dlg.querySelector('.x').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>{back&&back.focus()});
})();
})();

/* Visit counts with GoatCounter: no cookies, nothing stored on your device, no personal data.
   Counts a visit, the first time someone tries the demo, and clicks on the download button. */
(()=>{
  const GC='https://peeka.goatcounter.com/count';
  const local=/^(localhost|127\.|\[::1\]|$)/.test(location.hostname)||navigator.webdriver;
  const send=(p,event)=>{
    if(local)return;
    const q=new URLSearchParams({p,t:event?p:document.title,rnd:Math.random().toString(36).slice(2,7)});
    if(event)q.set('e','true');else if(document.referrer)q.set('r',document.referrer);
    q.set('s',`${screen.width},${screen.height},${devicePixelRatio||1}`);
    new Image().src=`${GC}?${q}`;
  };
  send(location.pathname);
  let tried=false;
  const tryIt=()=>{if(tried)return;tried=true;send('interacted',true)};
  ['demo','stage','trailer'].forEach(id=>{const el=document.getElementById(id);
    if(el)['pointerdown','keydown'].forEach(ev=>el.addEventListener(ev,tryIt,{passive:true}))});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href*="Peeka.dmg"]');if(a)send('download-dmg',true)});
})();
