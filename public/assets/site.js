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
   Google Analytics 4 property: thenextcollab.com (The Next Collab Media Private Limited).
   Set GA_ID to '' to turn GA4 off. */
var GA_ID='G-EG5MEELMSV';

/* ---------- Where did this visitor come from? ----------
   Works out a plain-English channel (LinkedIn, Instagram, WhatsApp, Google Search,
   Google Business Profile, ChatGPT, Direct, ...) from UTM tags, ad click IDs and the referrer.
   Remembers the FIRST channel a person ever came from and the LATEST one, so a brief
   email can say "First came from LinkedIn, came back from Google Search". */
(function(){
  var OWN=/(^|\.)thenextcollab\.(com|gaur-vikram0023\.workers\.dev)$|thenextcollab\.gaur-vikram0023\.workers\.dev$/;
  function stamp(){ try{ return new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+' IST'; }catch(e){ return new Date().toISOString().slice(0,16); } }
  function low(v){ return (v||'').toString().toLowerCase(); }
  function nice(s){ s=s.replace(/[_-]+/g,' '); return s.charAt(0).toUpperCase()+s.slice(1); }
  var BY_SOURCE=[
    [/^(linkedin|lnkd|li)$/,'LinkedIn'],
    [/^(instagram|ig|insta)$/,'Instagram'],
    [/^(whatsapp|wa|whatsapp_status|wa_status)$/,'WhatsApp'],
    [/^(facebook|fb|meta)$/,'Facebook'],
    [/^(twitter|x)$/,'X (Twitter)'],
    [/^(youtube|yt)$/,'YouTube'],
    [/^(gbp|google_business|google_business_profile|gmb|google_maps|maps)$/,'Google Business Profile'],
    [/^(email|gmail|outlook|newsletter|mail)$/,'Email'],
    [/^(chatgpt|openai)$/,'ChatGPT'],
    [/^(telegram|tg)$/,'Telegram'],
    [/^(qr|qrcode|visiting_card|card|brochure|deck|pitch_deck)$/,'Offline (QR / card / deck)'],
    [/^(gem|govt|tender)$/,'GeM / Tender']
  ];
  var BY_HOST=[
    [/(^|\.)(linkedin\.com|lnkd\.in)$/,'LinkedIn'],
    [/(^|\.)instagram\.com$/,'Instagram'],
    [/(^|\.)(whatsapp\.com|wa\.me)$/,'WhatsApp'],
    [/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/,'Facebook'],
    [/(^|\.)(t\.co|twitter\.com|x\.com)$/,'X (Twitter)'],
    [/(^|\.)(youtube\.com|youtu\.be)$/,'YouTube'],
    [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/,'ChatGPT'],
    [/(^|\.)perplexity\.ai$/,'Perplexity'],
    [/(^|\.)gemini\.google\.com$/,'Gemini'],
    [/(^|\.)(claude\.ai|copilot\.microsoft\.com)$/,'AI assistant'],
    [/(^|\.)(mail\.google\.com|outlook\.(live|office|office365)\.com|mail\.yahoo\.com)$/,'Email'],
    [/(^|\.)(maps\.google\.[a-z.]+|maps\.app\.goo\.gl|g\.page)$/,'Google Maps'],
    [/(^|\.)(google\.[a-z.]+)$/,'Google Search'],
    [/(^|\.)bing\.com$/,'Bing'],
    [/(^|\.)duckduckgo\.com$/,'DuckDuckGo'],
    [/(^|\.)(yahoo\.com|search\.yahoo\.com)$/,'Yahoo'],
    [/(^|\.)(t\.me|telegram\.org)$/,'Telegram'],
    [/(^|\.)reddit\.com$/,'Reddit'],
    [/(^|\.)(github\.com)$/,'GitHub'],
    [/(^|\.)(gem\.gov\.in)$/,'GeM / Tender'],
    [/(^|\.)(archy\.(app|so|com))$/,'Archy']
  ];
  function match(list,v){ for(var i=0;i<list.length;i++){ if(list[i][0].test(v)) return list[i][1]; } return ''; }

  function detect(){
    var q=new URLSearchParams(location.search), src=low(q.get('utm_source')), med=low(q.get('utm_medium')), camp=q.get('utm_campaign')||'';
    var ref='', host='';
    try{ ref=document.referrer||''; host=ref?new URL(ref).hostname.replace(/^www\./,''):''; }catch(e){}
    if(host && OWN.test(host)) return null;           /* moving between our own pages */
    var ch='', how='';
    if(src){
      ch=match(BY_SOURCE,src);
      if(!ch && src==='google' && /gbp|business|profile|maps|local/.test(med+low(camp))) ch='Google Business Profile';
      if(!ch && src==='google' && /cpc|ppc|paid|ads/.test(med)) ch='Google Ads';
      if(!ch) ch=nice(src);
      if(/cpc|ppc|paid|ads|sponsored/.test(med) && ch.indexOf('Ads')<0) ch+=' Ads';
      how='utm: '+[src,med,camp].filter(Boolean).join(' / ');
    } else if(q.get('gclid')||q.get('gbraid')||q.get('wbraid')){ ch='Google Ads'; how='Google Ads click'; }
    else if(q.get('li_fat_id')){ ch='LinkedIn Ads'; how='LinkedIn Ads click'; }
    else if(q.get('fbclid')){ ch=match(BY_HOST,host)||'Facebook / Instagram'; how='Meta link'+(host?' from '+host:''); }
    else if(host){ ch=match(BY_HOST,host)||('Website: '+host); how='referrer: '+host; }
    else { ch='Direct'; how='typed URL, bookmark, or an app that hides the source (often WhatsApp, Instagram DMs or PDFs)'; }
    return {channel:ch, detail:how, landing:location.pathname+(location.search||''), at:stamp()};
  }

  var store={};
  try{ store=JSON.parse(localStorage.getItem('tnc_src')||'{}')||{}; }catch(e){}
  var now=detect();
  if(now){
    if(!store.first) store.first=now;
    /* Direct after a known channel is usually the same person returning; keep the better label */
    if(!(now.channel==='Direct' && store.last && store.last.channel!=='Direct' && sessionStorage && sessionStorage.getItem('tnc_seen'))) store.last=now;
    if(!store.first) store.first=now;
  }
  if(!store.first){ store.first=store.last={channel:'Direct',detail:'no referrer',landing:location.pathname,at:stamp()}; }
  if(!store.last) store.last=store.first;
  try{ localStorage.setItem('tnc_src',JSON.stringify(store)); sessionStorage.setItem('tnc_seen','1'); }catch(e){}
  window.tncSource=function(){ return store; };
})();

(function(){
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){ dataLayer.push(arguments); };
  var src=(window.tncSource&&tncSource())||{};
  if(GA_ID){
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID; document.head.appendChild(s);
    gtag('js',new Date());
    gtag('config',GA_ID,{
      user_properties:{ first_channel:(src.first||{}).channel||'Direct' },
      traffic_channel:(src.last||{}).channel||'Direct'
    });
  }
  window.tncTrack=function(name,params){
    try{
      if(!GA_ID) return;
      params=params||{};
      params.traffic_channel=(src.last||{}).channel||'Direct';
      params.first_channel=(src.first||{}).channel||'Direct';
      gtag('event',name,params);
    }catch(e){}
  };
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('wa.me')>-1) tncTrack('whatsapp_click',{link_url:h.split('?')[0]});
    else if(h.indexOf('mailto:')===0) tncTrack('email_click');
    else if(h.indexOf('tel:')===0) tncTrack('phone_click');
    else if(h.indexOf('linkedin.com')>-1) tncTrack('linkedin_click',{link_url:h});
    else if(h.indexOf('instagram.com')>-1) tncTrack('instagram_click',{link_url:h});
    else if(h.indexOf('start-a-project')>-1) tncTrack('start_project_click',{link_text:(a.textContent||'').trim().slice(0,60)});
  });
})();

/* ---------- Light / dark mode ----------
   Follows the visitor's device setting until they press the toggle; their choice is then remembered. */
(function(){
  var root=document.documentElement;
  function current(){ return root.getAttribute('data-theme')==='dark'?'dark':'light'; }
  function label(){
    document.querySelectorAll('.theme-toggle').forEach(function(b){
      b.setAttribute('aria-label', current()==='dark'?'Switch to light mode':'Switch to dark mode');
    });
  }
  label();
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.theme-toggle'); if(!b) return;
    var next=current()==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{ localStorage.setItem('tnc-theme',next); }catch(err){}
    label();
    if(window.tncTrack) tncTrack('theme_toggle',{theme:next});
  });
  try{
    var mq=window.matchMedia('(prefers-color-scheme: dark)');
    var follow=function(ev){ var saved=null; try{saved=localStorage.getItem('tnc-theme');}catch(err){} if(saved) return; root.setAttribute('data-theme',ev.matches?'dark':'light'); label(); };
    if(mq.addEventListener) mq.addEventListener('change',follow); else if(mq.addListener) mq.addListener(follow);
  }catch(err){}
})();
