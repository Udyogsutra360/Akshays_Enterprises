(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('off'),600));
/* header, progress, active link */
const hd=$('header'),pg=$('#prog'),links=$$('nav a');
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>40);pg.style.width=y/(document.body.scrollHeight-innerHeight)*100+'%';
},{passive:true});
const H=document.documentElement,nv=$('nav'),ov=$('#ov'),bg=$('.burger');
const setM=o=>{nv.classList.toggle('open',o);ov.classList.toggle('on',o);H.classList.toggle('mo',o);bg.setAttribute('aria-expanded',String(o))};
bg.onclick=()=>setM(true);$('.nclose').onclick=()=>setM(false);ov.onclick=()=>setM(false);addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)});addEventListener('resize',()=>{if(innerWidth>1000)setM(false)});
$$('.sub-t').forEach(b=>b.onclick=()=>{const li=b.parentElement,o=!li.classList.contains('open');li.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))});
$$('nav a').forEach(a=>a.addEventListener('click',()=>setM(false)));
/* sticky jump tabs: scroll arrows + active highlight */
$$('.jw').forEach(w=>{const jb=w.querySelector('.jb'),l=w.querySelector('.l'),r=w.querySelector('.r'),tabs=[...jb.querySelectorAll('a')],secs=tabs.map(a=>document.getElementById(a.getAttribute('href').slice(1)));let last=-2;
const upd=()=>{l.hidden=jb.scrollLeft<4;r.hidden=jb.scrollLeft+jb.clientWidth>=jb.scrollWidth-4};
l.onclick=()=>jb.scrollBy({left:-260,behavior:'smooth'});r.onclick=()=>jb.scrollBy({left:260,behavior:'smooth'});jb.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
const spy=()=>{let k=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<=180)k=i});if(k!==last){last=k;tabs.forEach((a,i)=>a.classList.toggle('on',i===k));if(k>=0){const a=tabs[k];jb.scrollTo({left:a.offsetLeft-jb.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}}};
addEventListener('scroll',spy,{passive:true});spy()});
/* reveal */
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
/* counters */
const co=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,t=+el.dataset.n,sf=el.dataset.s||'';let n=0;
const st=()=>{n+=t/50;if(n>=t){el.textContent=t+sf}else{el.textContent=Math.floor(n)+sf;requestAnimationFrame(st)}};st();co.unobserve(el)}),{threshold:.6});
$$('[data-n]').forEach(el=>co.observe(el));
/* 3D tilt */
if(matchMedia('(hover:hover)').matches)$$('.card').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateX(${-y*7}deg) rotateY(${x*7}deg) translateY(-6px)`};c.onmouseleave=()=>c.style.transform=''});
/* Continuous logo loop; arrows and hover settle on complete responsive pages. */
$$('[data-client-slider]').forEach(slider=>{
const track=slider.querySelector('.client-logo-track'),viewport=slider.querySelector('.client-logo-window'),groups=[...track.querySelectorAll('.client-logo-group')],originals=[...groups[0].children].map(card=>card.cloneNode(true)),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let offset=0,pageWidth=0,loopWidth=0,frame=null,lastTime=0,tween=null,hovered=false,focused=false;
const wrap=value=>loopWidth?((value%loopWidth)+loopWidth)%loopWidth:0;
const render=()=>{track.style.transform=`translateX(-${offset}px)`};
const tick=time=>{
frame=null;
const elapsed=lastTime?Math.min(time-lastTime,64):0;lastTime=time;
if(tween){
if(tween.start===null)tween.start=time;
const progress=Math.min(1,(time-tween.start)/650),eased=progress<.5?4*progress**3:1-(-2*progress+2)**3/2;
offset=tween.from+(tween.to-tween.from)*eased;
if(progress===1){offset=wrap(tween.to);tween=null}
}else if(!hovered&&!focused&&!reduced.matches&&!document.hidden){offset=wrap(offset+elapsed*.032)}
render();
if(tween||(!hovered&&!focused&&!reduced.matches))frame=requestAnimationFrame(tick);
};
const start=()=>{if(frame===null){lastTime=0;frame=requestAnimationFrame(tick)}};
const slideTo=target=>{
if(reduced.matches){offset=wrap(target);tween=null;render();return}
if(target<0){offset+=loopWidth;target+=loopWidth}
tween={from:offset,to:target,start:null};start();
};
const align=()=>slideTo(Math.round(offset/pageWidth)*pageWidth);
const layout=()=>{
if(frame!==null)cancelAnimationFrame(frame);frame=null;tween=null;
const oldPage=pageWidth?Math.round(offset/pageWidth):0,columns=Number(getComputedStyle(slider).getPropertyValue('--client-columns'))||5,gap=parseFloat(getComputedStyle(groups[0]).columnGap)||0,cardWidth=(viewport.clientWidth-gap*(columns-1))/columns;
slider.style.setProperty('--client-card-width',`${cardWidth}px`);
groups.forEach(group=>group.replaceChildren(...originals.map(card=>card.cloneNode(true))));
pageWidth=columns*(cardWidth+gap);loopWidth=Math.ceil(originals.length/2)*(cardWidth+gap);offset=wrap(oldPage*pageWidth);render();start();
};
/* Keep autoplay paused over both the logo viewport and its arrow controls. */
slider.addEventListener('mouseenter',()=>{hovered=true;align()});
slider.addEventListener('mouseleave',()=>{hovered=false;start()});
viewport.addEventListener('focusin',()=>{focused=true;align()});
viewport.addEventListener('focusout',()=>{focused=false;start()});
slider.querySelectorAll('[data-client-step]').forEach(arrow=>arrow.addEventListener('click',()=>{
const step=Number(arrow.dataset.clientStep),origin=tween?tween.to:Math.round(offset/pageWidth)*pageWidth;
slideTo(origin+step*pageWidth);
}));
new ResizeObserver(layout).observe(viewport);
reduced.addEventListener('change',layout);
layout();
});
/* Responsive home page sliders */
const initCardSlider=(trackSelector,buttonSelector)=>{const track=$(trackSelector);if(!track)return;const cards=[...track.children],buttons=$$(buttonSelector);let index=0;const perView=()=>innerWidth<=600?1:innerWidth<=900?2:3;const update=()=>{const visible=perView(),gap=parseFloat(getComputedStyle(track).gap)||0,max=Math.max(0,cards.length-visible);index=Math.min(index,max);track.style.transform=`translateX(-${index*(cards[0].getBoundingClientRect().width+gap)}px)`;buttons.forEach(b=>b.disabled=index===0&&b.dataset.step==='-1'||index>=max&&b.dataset.step==='1')};buttons.forEach(b=>b.addEventListener('click',()=>{index=Math.max(0,Math.min(cards.length-perView(),index+Number(b.dataset.step)));update()}));addEventListener('resize',update,{passive:true});update()};
initCardSlider('.product-slider-track','.product-carousel-arrow');
initCardSlider('.service-slider-track','.service-slider-controls .carousel-arrow');
/* project filter */
$$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');const f=b.dataset.f;$$('.pj').forEach(p=>p.parentElement.style.display=(f==='all'||p.dataset.t.includes(f))?'':'none')});
/* lightbox */const lb=$('#lb');if(lb){$$('.zoom').forEach(z=>z.onclick=e=>{e.preventDefault();lb.querySelector('img').src=z.querySelector('img').src;lb.classList.add('on')});lb.onclick=()=>lb.classList.remove('on')}
/* image fallback */
$$('.pimg img').forEach(i=>i.onerror=()=>i.remove());
const cv0=$('.water canvas');if(cv0){/* hero water canvas: waves + bubbles + ripples */
const cv=cv0,c=cv.getContext('2d');let W,H,bub=[],rip=[],t=0;
const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;bub=Array.from({length:Math.min(40,W/30|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*7+2,s:Math.random()*.7+.25,p:Math.random()*6}))};rs();addEventListener('resize',rs);
const hero=$('.water');const add=e=>{const r=hero.getBoundingClientRect();rip.push({x:e.clientX-r.left,y:e.clientY-r.top,r:0,a:.6})};
hero.addEventListener('click',add);let lm=0;hero.addEventListener('mousemove',e=>{if(Date.now()-lm>260){lm=Date.now();add(e)}});
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function draw(){t+=.012;c.clearRect(0,0,W,H);
[[.78,28,.9,'#19b5d61f'],[.82,22,1.4,'#1f5fae33'],[.87,18,2,'#19b5d62b']].forEach(([lv,a,sp,col])=>{c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=12)c.lineTo(x,H*lv+Math.sin(x/(W/6)+t*sp*2)*a+Math.sin(x/90+t*sp)*a/3);c.lineTo(W,H);c.fillStyle=col;c.fill()});
bub.forEach(b=>{b.y-=b.s;b.x+=Math.sin(t*2+b.p)*.4;if(b.y<-10){b.y=H+10;b.x=Math.random()*W}c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.strokeStyle='#bff2ff88';c.lineWidth=1.2;c.stroke();c.fillStyle='#ffffff14';c.fill();c.beginPath();c.arc(b.x-b.r/3,b.y-b.r/3,b.r/4,0,7);c.fillStyle='#fff9';c.fill()});
rip=rip.filter(r=>r.a>.01);rip.forEach(r=>{r.r+=3;r.a*=.96;[0,18,36].forEach(o=>{if(r.r>o){c.beginPath();c.arc(r.x,r.y,r.r-o,0,7);c.strokeStyle=`rgba(160,235,255,${r.a})`;c.lineWidth=2;c.stroke()}})});
if(!red)requestAnimationFrame(draw)})();
}
/* Email enquiry opens the visitor's configured email app with form details. */
const emailButton=$('#email-enquiry'),emailForm=$('#cf');if(emailButton&&emailForm)emailButton.addEventListener('click',()=>{if(!emailForm.reportValidity())return;const fd=new FormData(emailForm),subject=String(fd.get('subj')||'Website Enquiry - Akshay Enterprises').trim(),body=[`Name: ${fd.get('name')||''}`,`Company: ${fd.get('company')||''}`,`Mobile: ${fd.get('mobile')||''}`,`Email: ${fd.get('email')||''}`,`Requirement: ${fd.get('req')||''}`,`Capacity/Quantity: ${fd.get('cap')||''}`,`Location: ${fd.get('loc')||''}`,`Message: ${fd.get('msg')||''}`].join('\n');location.href=`mailto:akshayenterprises.mumbai@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`});
/* form -> WhatsApp (sanitised, encoded) */
const cf=$('#cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const fd=new FormData(cf),g=n=>String(fd.get(n)||'').replace(/[\u0000-\u001f\u007f<>]/g,' ').trim().slice(0,300);
const m=['Enquiry from website','Name: '+g('name'),'Subject: '+g('subj'),'Company: '+g('company'),'Mobile: '+g('mobile'),'Email: '+g('email'),'Requirement: '+g('req'),'Capacity/Qty: '+g('cap'),'Location: '+g('loc'),'Message: '+g('msg')].join('\n');
window.open('https://wa.me/919892776989?text='+encodeURIComponent(m),'_blank','noopener,noreferrer');$('#ok').hidden=false};
})();

