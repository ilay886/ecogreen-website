/* EcoGreen review page: ZIP code -> nearest office -> its Google review form.
   ZIP coordinates in /review/zips.json (PA, NJ, DE, NY; from the zipcodes npm package, BSD). */
(function(){
  var OFFICES=[
    ['Philadelphia','ChIJrTdnJyq3xokRNEQKNYGsV6g',40.0147,-75.1505],
    ['Bala Cynwyd','ChIJh0YvA3rHxokRVEJtFtL830w',40.0028,-75.2253],
    ['Doylestown','ChIJPx7fFTypxokRbVy0dOcL_qc',40.3052,-75.1321]
  ];
  var W='https://search.google.com/local/writereview?placeid=';
  var f=document.getElementById('zform'),zi=document.getElementById('zip'),zb=document.getElementById('zgo'),zm=document.getElementById('zmsg');
  if(!f)return;
  var zips=null;
  function hav(a,b,c,d){var r=Math.PI/180,x=Math.pow(Math.sin((c-a)*r/2),2)+Math.cos(a*r)*Math.cos(c*r)*Math.pow(Math.sin((d-b)*r/2),2);return 3958.8*2*Math.asin(Math.sqrt(x))}
  function fail(t){zm.className='err';zm.textContent=t;zb.disabled=false;zb.textContent='Continue'}
  zi.addEventListener('input',function(){zi.value=zi.value.replace(/\D/g,'').slice(0,5)});
  f.addEventListener('submit',function(e){
    e.preventDefault();var z=zi.value;
    if(!/^\d{5}$/.test(z)){fail('Please enter a 5-digit ZIP code.');return}
    zb.disabled=true;zb.textContent='Finding your office\u2026';zm.className='';zm.textContent='';
    (zips?Promise.resolve(zips):fetch('/review/zips.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return zips=j}))
    .then(function(Z){
      var c=Z[z];
      if(!c){fail('We couldn\u2019t find that ZIP. Please pick your office below.');var l=document.getElementById('list');if(l)l.scrollIntoView({behavior:'smooth'});return}
      var best=null;OFFICES.forEach(function(o){var m=hav(c[0],c[1],o[2],o[3]);if(!best||m<best.m)best={o:o,m:m}});
      var u=W+best.o[1];
      zm.textContent='Opening EcoGreen '+best.o[0]+'\u2026 ';
      var a=document.createElement('a');a.href=u;a.textContent='Tap here if it doesn\u2019t open';zm.appendChild(a);
      zb.disabled=false;zb.textContent='Continue';
      location.href=u;
    })
    .catch(function(){fail('Something went wrong. Please pick your office below.')});
  });
})();
