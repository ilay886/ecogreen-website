document.addEventListener('submit',async e=>{const f=e.target.closest('#est');if(!f)return;e.preventDefault();const ok=document.getElementById('ok'),b=f.querySelector('button[type=submit]');if(f._honey&&f._honey.value)return;b.disabled=true;b.textContent='Sending...';try{const fd=new FormData(f),g=k=>fd.get(k)||'';fetch('https://rankscope-fhlv.onrender.com/api/public/lead',{method:'POST',mode:'no-cors',keepalive:true,body:new URLSearchParams({name:g('Full name'),phone:g('Phone'),email:g('email'),zip:g('ZIP code'),service:g('Service needed'),message:g('Project description'),page:location.pathname})})}catch(e){}try{const r=await fetch(f.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{method:'POST',headers:{'Accept':'application/json'},body:new FormData(f)});const d=await r.json().catch(()=>({}));if(!r.ok||d.success===false||d.success==='false')throw 0;ok.classList.remove('err');ok.textContent='Thank you! Your request was sent. We will call you shortly to set up your free estimate.';ok.hidden=false;f.reset();b.textContent='Sent';}catch(_){f.submit();}});function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600);}document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"]');if(!a||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;e.preventDefault();const n=(a.textContent.match(/\(\d{3}\) \d{3}-\d{4}/)||[a.textContent.trim()])[0];try{navigator.clipboard.writeText(n).then(()=>toast('Number copied: '+n),()=>toast('Call us at '+n));}catch(_){toast('Call us at '+n);}});document.addEventListener('click',e=>{document.querySelectorAll('details.dd[open]').forEach(d=>{if(!d.contains(e.target))d.open=false;});});document.addEventListener('click',e=>{const a=e.target.closest('[data-scroll]');if(!a)return;const el=document.getElementById(a.dataset.scroll);if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'});}});
(function(){
var PRIV=window.EG_PRIV||'/privacy-policy/';
var LS={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var mem={};
function get(k){var v=LS.get(k);return v!==null?v:(mem[k]||null)}
function set(k,v){mem[k]=v;LS.set(k,v)}
/* ---------- cookie banner ---------- */
if(!get('eg_cookie')){
  var b=document.createElement('div');b.className='ckb';b.setAttribute('role','region');b.setAttribute('aria-label','Cookie choices');
  b.innerHTML='<p><b>Cookies on this site</b>We only use what the site needs to work and to remember your choices. We don’t use advertising or tracking cookies, and we never sell your information. <a href="'+PRIV+'">Privacy Policy</a></p><div class="ckb-btns"><button type="button" class="btn sm" data-ck="accepted">Accept</button><button type="button" class="btn sm line" data-ck="declined">Decline</button></div>';
  document.body.appendChild(b);
  b.addEventListener('click',function(e){var c=e.target.closest('[data-ck]');if(!c)return;set('eg_cookie',c.getAttribute('data-ck'));b.remove();});
}
/* ---------- accessibility ---------- */
var P;try{P=JSON.parse(get('eg_a11y')||'{}')}catch(e){P={}}
var root=document.documentElement;
function apply(){
  document.querySelectorAll('header.site,main,#app,footer,.preview').forEach(function(el){el.style.zoom=P.size&&P.size!==1?P.size:''});
  root.classList.toggle('a11y-hc',!!P.hc);root.classList.toggle('a11y-ul',!!P.ul);
  root.classList.toggle('a11y-rf',!!P.rf);root.classList.toggle('a11y-na',!!P.na);
  if(panel){panel.querySelectorAll('[data-t]').forEach(function(x){x.setAttribute('aria-pressed',P[x.getAttribute('data-t')]?'true':'false')});
    var s=panel.querySelector('.a11y-size');if(s)s.textContent=Math.round((P.size||1)*100)+'%';}
}
function save(){set('eg_a11y',JSON.stringify(P));apply()}
var ico='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M4 8.5c2.6.9 5.3 1.3 8 1.3s5.4-.4 8-1.3M12 9.8V15m0 0-3 6m3-6 3 6"/></svg>';
var btn=document.createElement('button');btn.type='button';btn.className='a11y-btn';btn.setAttribute('aria-label','Accessibility options');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','a11y-panel');btn.innerHTML=ico;
var panel=document.createElement('div');panel.id='a11y-panel';panel.className='a11y-panel';panel.setAttribute('role','region');panel.setAttribute('aria-label','Accessibility options');panel.hidden=true;
panel.innerHTML='<div class="a11y-head"><b>Accessibility</b><button type="button" class="a11y-x" aria-label="Close accessibility options">×</button></div>'+
 '<div class="a11y-row"><span>Text size</span><div class="a11y-sz"><button type="button" data-s="-1" aria-label="Smaller text">A−</button><span class="a11y-size" aria-live="polite">100%</span><button type="button" data-s="1" aria-label="Bigger text">A+</button></div></div>'+
 '<button type="button" class="a11y-opt" data-t="hc" aria-pressed="false">High contrast</button>'+
 '<button type="button" class="a11y-opt" data-t="ul" aria-pressed="false">Underline links</button>'+
 '<button type="button" class="a11y-opt" data-t="rf" aria-pressed="false">Easy-to-read font</button>'+
 '<button type="button" class="a11y-opt" data-t="na" aria-pressed="false">Stop animations</button>'+
 '<button type="button" class="a11y-reset">Reset all</button>';
document.body.appendChild(btn);document.body.appendChild(panel);
function open(o){panel.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false');if(o){var f=panel.querySelector('button');if(f)f.focus();}}
btn.addEventListener('click',function(){open(panel.hidden)});
panel.addEventListener('click',function(e){
  var t=e.target.closest('button');if(!t)return;
  if(t.classList.contains('a11y-x')){open(false);btn.focus();return;}
  if(t.hasAttribute('data-s')){var s=(P.size||1)+0.1*parseInt(t.getAttribute('data-s'),10);P.size=Math.min(1.5,Math.max(0.9,Math.round(s*10)/10));save();return;}
  if(t.hasAttribute('data-t')){var k=t.getAttribute('data-t');P[k]=!P[k];save();return;}
  if(t.classList.contains('a11y-reset')){P={};save();}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){open(false);btn.focus();}});
apply();
})();

(function(){
document.addEventListener('click',function(e){document.querySelectorAll('details.locdd[open]').forEach(function(d){if(!d.contains(e.target)||e.target.closest('.locname'))d.open=false;});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('details.locdd[open]').forEach(function(d){d.open=false;var s=d.querySelector('summary');if(s)s.focus();});});
})();

(function(){
var hdr=document.querySelector('header.site'),mb=hdr&&hdr.querySelector('.menu-btn');
if(mb){
 var set=function(o){hdr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');mb.setAttribute('aria-label',o?'Close menu':'Open menu');};
 mb.addEventListener('click',function(){set(!hdr.classList.contains('open'));});
 hdr.querySelector('nav').addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
 document.addEventListener('click',function(e){if(!hdr.contains(e.target))set(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&hdr.classList.contains('open')){set(false);mb.focus();}});
}
var t=document.querySelector('.hero a[href^="tel:"]'),href=t?t.getAttribute('href'):'tel:+18884941248';
var num=t?(t.textContent.match(/\(\d{3}\) \d{3}-\d{4}/)||['(888) 494-1248'])[0]:'(888) 494-1248';
var q=document.getElementById('quote');
var bar=document.createElement('div');bar.className='mbar';
bar.innerHTML='<a class="mbar-call" href="'+href+'" aria-label="Call '+num+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call Now</a><a class="mbar-est" href="'+(q?'#quote':'/#quote')+'"'+(q?' data-scroll="quote"':'')+'>Free Estimate</a>';
document.body.appendChild(bar);document.body.classList.add('has-mbar');
if(q&&'IntersectionObserver' in window){new IntersectionObserver(function(es){bar.classList.toggle('hide',es[0].isIntersecting);},{threshold:0.1}).observe(q);}
})();

/* homepage banner video: pause button, and stay still for people who turn off motion */
(function(){var v=document.querySelector('.h2-vid'),b=document.querySelector('.h2-pause');if(!v||!b)return;function show(){var paused=v.paused;b.setAttribute('aria-label',paused?'Play the video':'Pause the video');b.innerHTML=paused?'<span aria-hidden="true">&#9654;</span>':'<span aria-hidden="true">&#10074;&#10074;</span>';}v.addEventListener('play',show);v.addEventListener('pause',show);if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.preload='none';v.pause();}show();b.addEventListener('click',function(){if(v.paused){var r=v.play();if(r&&r.catch)r.catch(show);}else{v.pause();}});})();
