const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce && 'IntersectionObserver' in window){
 document.documentElement.classList.add('js-motion');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
const cards=[...document.querySelectorAll('.project-grid .project')];
const filters=[...document.querySelectorAll('.filters button')];
const count=document.querySelector('#project-count');
count.setAttribute('aria-live','polite');
filters.forEach(btn=>btn.addEventListener('click',()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 let shown=0;
 cards.forEach(card=>{const show=btn.dataset.filter==='all'||card.dataset.category===btn.dataset.filter;card.hidden=!show;if(show){shown++;card.classList.add('visible');}});
 count.textContent=`${shown} project${shown===1?'':'s'}`;
}));
const glow=document.querySelector('.cursor-glow');
if(!reduce && matchMedia('(pointer:fine)').matches)window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});
// Interactive particle sculpture. No libraries or WebGL needed.
const canvas=document.querySelector('#sphere'),ctx=canvas.getContext('2d');
const pts=Array.from({length:620},(_,i)=>{const y=1-2*(i+.5)/620,r=Math.sqrt(1-y*y),a=i*2.3999632297;return [r*Math.cos(a),y,r*Math.sin(a)];});
let angle=.3,tilt=.18,target=.18, speed=0,visible=true,frame=0;
function draw(){const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);const cx=w/2,cy=h/2,R=w*.35; if(!reduce){angle+=.003+speed;speed*=.96;tilt+=(target-tilt)*.045;} const a=Math.cos(angle),b=Math.sin(angle),c=Math.cos(tilt),d=Math.sin(tilt);const projected=pts.map(([x,y,z])=>{let xx=x*a-z*b,zz=x*b+z*a,yy=y*c-zz*d;zz=y*d+zz*c;const scale=3/(3-zz);return [cx+xx*R*scale,cy+yy*R*scale,zz,scale];}).sort((a,b)=>a[2]-b[2]); for(const [x,y,z,k] of projected){ctx.fillStyle=z>.15?`rgba(164,246,124,${.35+.55*(z+1)/2})`:`rgba(121,216,255,${.12+.5*(z+1)/2})`;ctx.beginPath();ctx.arc(x,y,1.65*k,0,Math.PI*2);ctx.fill();}ctx.strokeStyle='#79d8ff44';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,cy,w*.46,w*.13,-.38,0,Math.PI*2);ctx.stroke();if(!reduce&&visible)frame=requestAnimationFrame(draw);}
if(!reduce){canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();target=(e.clientY-r.top-r.height/2)/r.height*.9;speed=(e.clientX-r.left-r.width/2)/r.width*.025;});canvas.addEventListener('pointerleave',()=>{target=.18;});if('IntersectionObserver'in window){new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(frame);if(visible)draw();}).observe(canvas);}else draw();}else draw();
if(!reduce&&matchMedia('(pointer:fine)').matches)cards.forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',`${e.clientX-r.left}px`);card.style.setProperty('--my',`${e.clientY-r.top}px`);}));
const progress=document.querySelector('.progress');function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max>0?scrollY/max*100:0}%`;let active='';document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.35)active=s.id;});nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active));}window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();

// Quiet AI cursor accent; standard cursor stays available.
const cursorAI=document.querySelector('.cursor-ai');
if(!reduce && matchMedia('(pointer:fine)').matches){window.addEventListener('pointermove',e=>{cursorAI.style.left=e.clientX+'px';cursorAI.style.top=e.clientY+'px';cursorAI.style.opacity='1';},{passive:true});document.documentElement.addEventListener('pointerleave',()=>cursorAI.style.opacity='0');}
// Travel between alternate section-side gutters; track the active section in viewport coordinates.
const rover=document.querySelector('#rover'),roverToggle=document.querySelector('#rover-toggle'),roverCta=document.querySelector('#rover-cta');
if(!reduce){const stops=[...document.querySelectorAll('main section')];let x=0,y=0,tx=0,ty=0,enabled=true,initialized=false,raf=0,activeId='';
function destination(){if(!enabled||innerWidth<=760)return;let index=0;stops.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.44)index=i;});const section=stops[index];activeId=section.id||'';const rect=section.getBoundingClientRect();const heading=section.querySelector('.section-head,.hero-copy,.contact-box')||section;const hr=heading.getBoundingClientRect();const pad=parseFloat(getComputedStyle(section).paddingLeft)||0;const left=rect.left+Math.max(2,(pad-64)/2);const right=rect.right-pad+Math.max(2,(pad-64)/2);
if(activeId==='contact'){
  tx=Math.max(10,Math.min(innerWidth-150, rect.right-pad-132));
  ty=Math.max(110,Math.min(innerHeight-170, rect.top+Math.min(rect.height*.42,190)));
  rover.classList.add('finale');
  rover.classList.remove('look-right');
  rover.classList.add('look-left');
  roverCta?.classList.add('show');
}else{
  tx=Math.max(2,Math.min(innerWidth-66,index%2?left:right));
  ty=Math.max(84,Math.min(innerHeight-84,hr.top+Math.min(65,hr.height*.3)));
  rover.classList.remove('finale');
  roverCta?.classList.remove('show');
}
if(!initialized){x=tx;y=ty;initialized=true;}rover.style.opacity='1';if(!raf)raf=requestAnimationFrame(move);}
function move(){raf=0;if(!enabled)return;const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);if(d>.7){const step=Math.min(d,Math.max(activeId==='contact'?2.2:1.5,Math.min(activeId==='contact'?10:8,d*.13)));x+=dx/d*step;y+=dy/d*step;rover.classList.add('moving');if(activeId!=='contact' && Math.abs(dx)>1){rover.classList.toggle('look-left',dx<0);rover.classList.toggle('look-right',dx>0);}raf=requestAnimationFrame(move);}else{rover.classList.remove('moving');if(activeId!=='contact'){rover.classList.toggle('look-left',x>innerWidth/2);rover.classList.toggle('look-right',x<=innerWidth/2);}}rover.style.transform=`translate3d(${x}px,${y}px,0)`;}
window.addEventListener('scroll',destination,{passive:true});window.addEventListener('resize',destination);roverToggle.addEventListener('click',()=>{enabled=!enabled;rover.style.opacity=enabled?'1':'0';if(roverCta)roverCta.classList.toggle('show', enabled && activeId==='contact');roverToggle.setAttribute('aria-label',enabled?'Hide portfolio companion':'Show portfolio companion');roverToggle.title=enabled?'Hide portfolio companion':'Show portfolio companion';if(enabled)destination();});destination();}
