/* CURSOR */
const cursor=document.getElementById('cursor');
const ring=document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
(function animC(){
  cursor.style.transform=`translate(${mx-4}px,${my-4}px)`;
  rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;
  ring.style.transform=`translate(${rx-16}px,${ry-16}px)`;
  requestAnimationFrame(animC);
})();
document.querySelectorAll('a,button,.project-tile,.exp-row,.tool-tag,.chip').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
  el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
});

/* LOADER */
let pct=0;
const pEl=document.getElementById('loaderPct');
const iv=setInterval(()=>{
  pct+=Math.random()*14;
  if(pct>=100){pct=100;clearInterval(iv);}
  pEl.textContent=Math.floor(pct)+'%';
},110);
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const l=document.getElementById('loader');
    l.classList.add('done');
    setTimeout(()=>l.style.display='none',500);
  },1900);
});

/* MOBILE MENU */
document.getElementById('hamburger').addEventListener('click',()=>document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('mobileClose').addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open'));
document.querySelectorAll('.mobile-link').forEach(a=>a.addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open')));

/* SCROLL REVEAL */
const ro=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      e.target.style.transitionDelay=(i*0.06)+'s';
      e.target.classList.add('visible');
      e.target.querySelectorAll('.skill-fill2,.lang-fill2').forEach(b=>{
        b.style.transform=`scaleX(${parseFloat(b.dataset.w)})`;
      });
      ro.unobserve(e.target);
    }
  });
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));

/* NAV ACTIVE */
const secs=document.querySelectorAll('section[id]');
const nls=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';
  secs.forEach(s=>{if(window.scrollY>=s.offsetTop-100)cur=s.id;});
  nls.forEach(a=>{
    const active=a.getAttribute('href')==='#'+cur;
    a.style.color=active?'var(--ink)':'';
    a.style.fontWeight=active?'500':'';
  });
});