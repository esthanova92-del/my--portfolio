(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Minimal brand entrance: the supplied artwork remains untouched.
const splash=$('#introScreen'),enter=$('#enterSite');
let voiceStarted=false, voiceFinished=false;
const introNarration = "Every great idea begins with a spark. A thought, a vision, a story waiting to be told. At Esthanova Creative, we bring those ideas to life through thoughtful strategy, meaningful content and creative storytelling. We help brands find their voice, connect with the right people and show up with confidence. Take a look around, and imagine what we could create together.";
function stopIntroVoice(){if('speechSynthesis' in window) window.speechSynthesis.cancel();voiceStarted=false;}
function startIntroVoice(){
  if(voiceStarted||voiceFinished||!splash||splash.classList.contains('leaving')||!('speechSynthesis' in window))return;
  const utterance=new SpeechSynthesisUtterance(introNarration);
  utterance.rate=.92;utterance.pitch=1.02;utterance.volume=1;
  const chooseVoice=()=>{const voices=window.speechSynthesis.getVoices();const preferred=voices.find(v=>/^en(-|_)/i.test(v.lang)&&/female|samantha|aria|jenny|zira|susan/i.test(v.name))||voices.find(v=>/^en(-|_)/i.test(v.lang));if(preferred)utterance.voice=preferred;};
  chooseVoice();
  utterance.onstart=()=>{voiceStarted=true;};
  utterance.onend=()=>{voiceStarted=false;voiceFinished=true;};
  utterance.onerror=()=>{voiceStarted=false;};
  // Browsers may block speech until a user gesture; make the immediate attempt regardless.
  voiceStarted=true;
  try{window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);}catch(e){voiceStarted=false;}
}
if(splash){
  if(sessionStorage.getItem('esthaEntered'))splash.remove();
  else{
    document.body.classList.add('intro-active');
    const begin=()=>{if(!voiceStarted&&!voiceFinished)startIntroVoice();};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin,{once:true});else begin();
    // Retry after the first ordinary interaction anywhere on the page, not a special audio/play button.
    const retry=()=>{begin();if(voiceStarted||voiceFinished){window.removeEventListener('pointerdown',retry);window.removeEventListener('keydown',retry);window.removeEventListener('touchstart',retry);}};
    window.addEventListener('pointerdown',retry);window.addEventListener('keydown',retry);window.addEventListener('touchstart',retry,{passive:true});
    enter?.addEventListener('click',()=>{stopIntroVoice();window.removeEventListener('pointerdown',retry);window.removeEventListener('keydown',retry);window.removeEventListener('touchstart',retry);sessionStorage.setItem('esthaEntered','1');splash.classList.add('leaving');document.body.classList.remove('intro-active');setTimeout(()=>splash.remove(),850);});
    window.addEventListener('pagehide',stopIntroVoice,{once:true});
  }
}
// GitHub Pages is case-sensitive. Resolve image assets from the common folder layouts
// used when uploading a site, while retaining the original filenames.
const imageExts=['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP'];
function tryImagePaths(img,base,done){
  const clean=String(base||'').replace(/^\.\//,'').replace(/^\//,'');
  const dirs=['images/','Images/','assets/images/','assets/',''];
  const candidates=[];
  if(/\.[a-z0-9]{3,5}$/i.test(clean)){
    dirs.forEach(d=>candidates.push(d+clean));
    const leaf=clean.split('/').pop();dirs.forEach(d=>candidates.push(d+leaf));
  }else{
    dirs.forEach(d=>imageExts.forEach(ext=>candidates.push(d+clean+'.'+ext)));
  }
  const unique=[...new Set(candidates)];let index=0;
  const attempt=()=>{if(index>=unique.length){done?.();return;}img.src='./'+unique[index++];};
  img.addEventListener('error',attempt);img.addEventListener('load',()=>img.classList.remove('asset-unavailable'),{once:true});attempt();
}
$$('img[data-asset]').forEach(img=>tryImagePaths(img,img.dataset.asset,()=>{img.classList.add('asset-unavailable');img.parentElement?.classList.add('asset-missing');}));
$$('.review-photo img[src]').forEach(img=>{const original=img.getAttribute('src');tryImagePaths(img,original,()=>{img.closest('.review-photo')?.classList.add('portrait-missing');img.alt='Add '+original.split('/').pop()+' to the images folder to display this photo';});});
const menu=$('.menu-toggle'),nav=$('.main-nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
// Expandable, keyboard-accessible insight cards.
$$('.truth-grid article').forEach(card=>{const toggle=()=>{const expanded=card.classList.toggle('expanded');card.setAttribute('aria-expanded',String(expanded));const label=$('.truth-toggle',card);if(label)label.textContent=expanded?'CLOSE THE NOTE −':'EXPLORE THE IDEA +'};card.addEventListener('click',toggle);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}})});
// Review slider with pause-on-hover, touch swipe and automatic movement.
const cards=$$('.review-card');let current=0,timer;function showReview(i){if(!cards.length)return;current=(i+cards.length)%cards.length;cards.forEach((c,n)=>{c.classList.toggle('active',n===current);c.setAttribute('aria-hidden',String(n!==current))})}function start(){if(cards.length>1){clearInterval(timer);timer=setInterval(()=>showReview(current+1),5600)}}function stop(){clearInterval(timer)}$('[data-next]')?.addEventListener('click',()=>{showReview(current+1);start()});$('[data-prev]')?.addEventListener('click',()=>{showReview(current-1);start()});$('.review-slider')?.addEventListener('mouseenter',stop);$('.review-slider')?.addEventListener('mouseleave',start);let touchX=0;$('.review-slider')?.addEventListener('touchstart',e=>touchX=e.changedTouches[0].screenX,{passive:true});$('.review-slider')?.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>45){showReview(current+(dx<0?1:-1));start()}},{passive:true});start();
// Expand/collapse all project designs on the Projects page.
$('#moreProjects')?.addEventListener('click',e=>{const grid=$('.design-grid');const expanded=grid.classList.toggle('show-all');e.currentTarget.setAttribute('aria-expanded',String(expanded));e.currentTarget.innerHTML=expanded?'SHOW FEWER PROJECTS <span>−</span>':'VIEW ALL DESIGNS <span>＋</span>';});
// Reveal elements on scroll, with a gentle stagger so the page feels composed rather than mechanical.
const revealTargets=$$('.truth-grid article,.work-card,.service-list a,.review-card,.about-values>div,.services-page article,.design-grid figure,.video-projects article,.insight-grid figure,.home-insight-grid figure');revealTargets.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=`${(i%3)*75}ms`});if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.12});revealTargets.forEach(el=>io.observe(el))}else revealTargets.forEach(el=>el.classList.add('in-view'));
// Tiny pointer response on interactive cards; disabled for touch and reduced-motion users.
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){$$('.work-card,.truth-grid article,.home-insight-grid figure,.about-values>div').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*3).toFixed(2)}deg) translateY(-3px)`});card.addEventListener('pointerleave',()=>card.style.transform='')})}
// Ambient interactions: page progress, gentle scroll depth and focused review controls.
const progress=document.createElement('div');progress.className='page-progress';document.body.appendChild(progress);
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`};window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
$('.review-slider')?.addEventListener('focusin',stop);$('.review-slider')?.addEventListener('focusout',start);
// Give the about-page values a soft reveal on entry, then let hover and pointer tilt add depth.
$$('.about-values>div').forEach((card,i)=>{card.style.transitionDelay=`${i*110}ms`;card.setAttribute('tabindex','0')});

// Gentle section-by-section text flow. Elements reveal once, with small stagger and no layout shifts.
const flowTargets=$$('main h1,main h2,main h3,main p,main .eyebrow,.closing-band h2,.closing-band .eyebrow,.footer-top>p');
flowTargets.forEach((el,i)=>{if(el.closest('.truth-grid article')||el.closest('.review-card'))return;el.classList.add('flow-in');el.style.transitionDelay=`${(i%3)*65}ms`});
if('IntersectionObserver'in window){const flowObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('flow-visible');flowObserver.unobserve(entry.target)}}),{threshold:.16,rootMargin:'0px 0px -5% 0px'});flowTargets.forEach(el=>{if(!el.closest('.truth-grid article')&&!el.closest('.review-card'))flowObserver.observe(el)})}else flowTargets.forEach(el=>el.classList.add('flow-visible'));

$('#year')&&($('#year').textContent=new Date().getFullYear());$$('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
})();
