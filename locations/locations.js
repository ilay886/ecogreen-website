{
const NAME='EcoGreen Roofing And Exteriors';
const offices=[
  {city:'Philadelphia',st:'PA',addr:'4030 N Broad St, Philadelphia, PA 19140',phone:'(215) 883-8037',lat:40.0115,lon:-75.152,lx:14,ly:5,an:'start'},
  {city:'Bala Cynwyd',st:'PA',addr:'45 E City Ave, Bala Cynwyd, PA 19004',phone:'(484) 992-8649',lat:40.0045,lon:-75.2215,lx:-14,ly:22,an:'end'},
  {city:'Doylestown',st:'PA',addr:'196 W Ashland St, Doylestown, PA 18901',phone:'(215) 598-6455',lat:40.31,lon:-75.133,lx:14,ly:5,an:'start'},
  {city:'Huntingdon Valley',st:'PA',addr:'Service area: we come to you',q:'Huntingdon Valley, PA',phone:'(267) 952-3200',lat:40.129,lon:-75.063,lx:-14,ly:-12,an:'end'},
  {city:'Sewell',st:'NJ',addr:'101 Raymond Dr, Sewell, NJ 08080',phone:'(856) 242-7123',lat:39.748,lon:-75.101,lx:14,ly:5,an:'start'}
];
// simple map: lon -75.40..-74.70, lat 39.68..40.40
const px=lon=>(lon+75.40)/0.70*460, py=lat=>(40.40-lat)/0.72*600;
const river=[[40.40,-74.99],[40.30,-74.88],[40.21,-74.77],[40.13,-74.80],[40.08,-74.90],[40.00,-75.03],[39.95,-75.13],[39.89,-75.20],[39.84,-75.36],[39.80,-75.42]];
const rp=river.map((p,i)=>(i?'L':'M')+px(p[1]).toFixed(1)+' '+py(p[0]).toFixed(1)).join('');
const njFill=rp+'L-20 600L460 600L460 0Z';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapUrl=o=>o.maps||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(NAME+' '+(o.q||o.addr));
const pinIco='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
const telIco='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
document.getElementById('list').innerHTML=offices.map(o=>`
  <article class="card">
    <div><span class="st">${esc(o.st==='NJ'?'New Jersey':'Pennsylvania')}</span><h2>${esc(o.city)}</h2></div>
    <p class="addr">${esc(o.addr)}</p>
    <div class="btns">
      <a class="btn map" href="${esc(mapUrl(o))}" target="_blank" rel="noopener">${pinIco}Google Maps</a>
      <a class="btn call" href="tel:+1${esc(o.phone.replace(/\D/g,''))}">${telIco}${esc(o.phone)}</a>
    </div>
  </article>`).join('');
document.getElementById('map').innerHTML=`
  <rect width="460" height="600" rx="12" fill="light-dark(#e8f0e6,#10241a)" style="fill:light-dark(#e8f0e6,#10241a)"/>
  <path d="${njFill}" style="fill:light-dark(#dfe9e3,#132b20)"/>
  <path d="${rp}" fill="none" stroke="#6fa8c9" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
  <text class="area" x="40" y="40">Pennsylvania</text>
  <text class="area" x="420" y="560" text-anchor="end">New Jersey</text>
  <text class="area" x="${px(-74.86)}" y="${py(40.03)}" transform="rotate(-42 ${px(-74.86)} ${py(40.03)})">Delaware River</text>
  ${offices.map(o=>{const x=px(o.lon),y=py(o.lat);return `
  <a href="${esc(mapUrl(o))}" target="_blank" rel="noopener" aria-label="${esc(o.city)} on Google Maps">
    <circle class="ring" cx="${x}" cy="${y}" r="22" fill="transparent"/>
    <path transform="translate(${x} ${y})" d="M0 0c0 0-13-13-13-23a13 13 0 0 1 26 0c0 10-13 23-13 23z" fill="#1f6b3a" stroke="#fff" stroke-width="2"/>
    <circle cx="${x}" cy="${y-23}" r="5" fill="#7cc242"/>
    <text x="${x+o.lx}" y="${y+o.ly}" text-anchor="${o.an}">${esc(o.city)}</text>
  </a>`}).join('')}`;
}
{
const f=document.getElementById('rvform'),inp=document.getElementById('photo'),img=document.getElementById('prev'),pick=document.getElementById('pick'),btn=document.getElementById('send');
if(new URLSearchParams(location.search).get('sent')){document.getElementById('sent').hidden=false;}
inp.addEventListener('change',()=>{const fl=inp.files[0];if(!fl){img.style.display='none';pick.textContent='Tap to choose your screenshot';return;}
  if(fl.size>5*1024*1024){inp.value='';img.style.display='none';pick.textContent='That photo is over 5 MB. Please choose a smaller one.';return;}
  const r=new FileReader();r.onload=()=>{img.src=r.result;img.style.display='block';pick.textContent='Change photo';};r.readAsDataURL(fl);});
window.addEventListener('pageshow',()=>{btn.disabled=false;btn.textContent='Send review photo';});
f.addEventListener('submit',()=>{btn.disabled=true;btn.textContent='Sending...';});
}
