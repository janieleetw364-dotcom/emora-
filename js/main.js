document.documentElement.classList.add('js-ready');
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));}
const navbar=document.querySelector('.navbar'),links=[...document.querySelectorAll('.nav-link')],sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
function navUpdate(){if(navbar)navbar.classList.toggle('scrolled',scrollY>20);let current='';sections.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.42)current=s.id;});links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current));}
addEventListener('scroll',navUpdate,{passive:true});navUpdate();
const reveal=document.querySelectorAll('.section-kicker,.story-image,.story-copy,.section-heading,.list-item,.craft-image,.craft-copy,.reservation-inner,.contact-grid');
reveal.forEach((el,i)=>{el.classList.add('reveal');if(el.classList.contains('list-item'))el.classList.add('reveal-delay-'+((i%3)+1));});
if('IntersectionObserver'in window){const io=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target);}}),{threshold:.12});reveal.forEach(el=>io.observe(el));}else reveal.forEach(el=>el.classList.add('is-visible'));
const modal=document.querySelector('#productModal'),modalImage=document.querySelector('#modalImage'),modalTitle=document.querySelector('#modalTitle'),modalKicker=document.querySelector('#modalKicker'),modalDescription=document.querySelector('#modalDescription'),close=document.querySelector('.modal-close');let lastFocus=null;
function closeModal(){if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');if(lastFocus)lastFocus.focus();}
document.querySelectorAll('.product-trigger').forEach(btn=>btn.addEventListener('click',()=>{if(!modal)return;lastFocus=btn;const img=btn.querySelector('img');modalImage.src=img.src;modalImage.alt=img.alt;modalTitle.textContent=btn.dataset.title||'作品系列';modalKicker.textContent=btn.dataset.kicker||'EMORA COLLECTION';modalDescription.textContent=btn.dataset.description||'探索艾莫拉的設計作品。';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');close.focus();}));
if(close)close.addEventListener('click',closeModal);if(modal)modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal&&modal.classList.contains('open'))closeModal();});
const contact=document.querySelector('#modalContact');if(contact)contact.addEventListener('click',closeModal);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}}));


/* ==================================================
   EMORA Logo 返回首頁動畫
   其他頁面：淡出後回到 index.html
   首頁：平滑捲動回頂端
================================================== */
document.querySelectorAll('.home-transition').forEach(logo => {
    logo.addEventListener('click', event => {
        const targetUrl = new URL(logo.href, window.location.href);
        const currentPath = window.location.pathname.replace(/\/+$/, '');
        const targetPath = targetUrl.pathname.replace(/\/+$/, '');
        const samePage = currentPath === targetPath ||
            (currentPath.endsWith('/index.html') && targetPath === currentPath.replace(/\/index\.html$/, ''));

        if (samePage || window.location.pathname.endsWith('/index.html') || window.location.pathname.endsWith('/')) {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            document.body.classList.add('page-returning');
            window.setTimeout(() => {
                document.body.classList.remove('page-returning');
            }, 650);
            return;
        }

        event.preventDefault();
        document.body.classList.add('page-leaving');
        window.setTimeout(() => {
            window.location.href = targetUrl.href;
        }, 450);
    });
});
// BACK TO TOP 回到頁面頂部
document.addEventListener('DOMContentLoaded', () => {
  const backTop = document.querySelector('.back-top');

  if (backTop) {
    backTop.addEventListener('click', (event) => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});