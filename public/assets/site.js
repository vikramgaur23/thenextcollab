(function(){
  var header=document.querySelector('.site-header');
  var onScroll=function(){ if(header) header.classList.toggle('scrolled', window.scrollY>8); };
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var toggle=document.querySelector('.menu-toggle'), links=document.querySelector('.nav-links');
  if(toggle&&links){
    toggle.addEventListener('click',function(){
      var open=links.classList.toggle('open'); toggle.classList.toggle('open',open);
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');toggle.classList.remove('open');toggle.setAttribute('aria-expanded','false');});});
  }

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }

  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});
})();

/* ---------- Analytics ----------
   Paste your Google Analytics 4 Measurement ID below (looks like G-XXXXXXXXXX).
   Leave it empty to turn GA4 off. Cloudflare Web Analytics needs no code. */
var GA_ID='';
(function(){
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){ dataLayer.push(arguments); };
  if(GA_ID){
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID; document.head.appendChild(s);
    gtag('js',new Date()); gtag('config',GA_ID);
  }
  window.tncTrack=function(name,params){ try{ if(GA_ID) gtag('event',name,params||{}); }catch(e){} };
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('wa.me')>-1) tncTrack('whatsapp_click',{link_url:h.split('?')[0]});
    else if(h.indexOf('mailto:')===0) tncTrack('email_click');
    else if(h.indexOf('tel:')===0) tncTrack('phone_click');
    else if(h.indexOf('linkedin.com')>-1) tncTrack('linkedin_click',{link_url:h});
  });
})();
