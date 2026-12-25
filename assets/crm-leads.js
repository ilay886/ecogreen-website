/* Website leads -> CRM ("Lead forms"), always with the address of the page they came from.
   1) <div class="crm-lead-form"></div> shows the CRM's own form there (loaded when the visitor gets near it).
   2) The website's own forms keep working as before; a copy of every request with a name and a US phone number also goes to the CRM. */
(function () {
  var CRM = 'https://ecogreen-crm.pages.dev', API = 'https://xdaqjsrqcwnbuvyrnacy.supabase.co/functions/v1/lead';

  /* ---- 1: the CRM form ---- */
  function load(box) {
    if (box.dataset.on) return;
    box.dataset.on = '1';
    var s = document.createElement('script');
    s.src = CRM + '/lead.js';
    box.appendChild(s);
  }
  function boxes() {
    document.querySelectorAll('.crm-lead-form').forEach(function (box) {
      box.style.minHeight = box.offsetWidth > 480 ? '740px' : '1000px';
      if (!('IntersectionObserver' in window)) return load(box);
      var io = new IntersectionObserver(function (e) {
        if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); load(box); }
      }, { rootMargin: '700px 0px' });
      io.observe(box);
    });
  }
  if (document.readyState === 'complete') boxes(); else window.addEventListener('load', boxes);

  /* ---- 2: a copy of the website's own forms ---- */
  var TRAP = /honey|website_hp|site2|^company$|^website$|^url$/i;
  function label(el) {
    var l = (el.labels && el.labels[0]) || (el.id && document.querySelector('label[for="' + String(el.id).replace(/"/g, '') + '"]'));
    if (l) { l = l.cloneNode(true); l.querySelectorAll('select,input,textarea,button,option').forEach(function (x) { x.remove(); }); }
    var t = ((l && l.textContent.trim()) || el.getAttribute('aria-label') || el.placeholder || (el.tagName === 'SELECT' && el.options[0] && !el.options[0].value ? el.options[0].text : '') || el.name || '');
    return t.replace(/[\s*:]+/g, ' ').trim().slice(0, 60);
  }
  function usPhone(v) { var d = String(v).replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); return /^[2-9]\d{2}[2-9]\d{6}$/.test(d) ? d : ''; }
  function read(form) {
    var L = [], trapped = false, sms = form.querySelector('input[type=checkbox][name=consent_sms]'); /* text message consent box */
    Array.prototype.forEach.call(form.elements, function (el) {
      var n = el.name || el.id || '', t = (el.type || '').toLowerCase(), v = String(el.value || '').trim();
      if (!n || el.disabled || /^(submit|button|reset|password|file|image)$/.test(t)) return;
      if (TRAP.test(n) && t !== 'checkbox') { if (v) trapped = true; return; }
      if (/^(post_id|form_id|referer_title|queried_id|action|nonce|_.*|g-recaptcha.*|cf-turnstile.*|consent.*|terms.*)$/i.test(n) || /recaptcha|nonce/i.test(n)) return;
      if ((t === 'checkbox' || t === 'radio') && (!el.checked || v === 'on')) return;
      if (!v) return;
      if (el.tagName === 'SELECT') v = (el.selectedOptions[0] && el.selectedOptions[0].text.trim()) || v;
      L.push({ s: el.tagName === 'SELECT' || t === 'radio', n: n, k: (n + ' ' + label(el)).toLowerCase(), l: label(el), t: t, v: v });
    });
    if (trapped) return null;
    function take(test) { for (var i = 0; i < L.length; i++) if (test(L[i])) return L.splice(i, 1)[0].v; return ''; }
    var email = take(function (f) { return f.t === 'email' || /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(f.v); });
    var phone = take(function (f) { return (f.t === 'tel' || /phone|tel\b|mobile|cell/.test(f.k)) && usPhone(f.v); }) || take(function (f) { return /^[\d\s()+.-]+$/.test(f.v) && usPhone(f.v); });
    var first = take(function (f) { return /first.?name|fname/.test(f.k); }), last = take(function (f) { return /last.?name|lname/.test(f.k); });
    var name = (first + ' ' + last).trim() || take(function (f) { return /name/.test(f.k) && !/company|business/.test(f.k); });
    if (name.length < 2 || !phone) return null;
    var isNeed = function (f) { return /service|need|help with|repair type|project/.test(f.k) && !/date|time|address|window|message|comment|description/.test(f.k) && f.v.length < 80; };
    var need = take(function (f) { return f.s && isNeed(f); }) || take(isNeed);
    var address = [/address|street/, /city|town/, /\bstate\b/, /zip|postal/].map(function (re) { return take(function (f) { return re.test(f.k) && f.v.length < 140; }); }).filter(Boolean).join(', ');
    var note = L.filter(function (f) { return f.t !== 'hidden' || /appoint|date|time/.test(f.k); }).map(function (f) {
      return /message|comment|detail|note|description/.test(f.k) ? f.v : (/appointment_datetime/.test(f.n) ? 'Appointment' : /^(form_)?fields?[\[_]/i.test(f.l) ? 'Other' : f.l) + ': ' + f.v;
    }).join('\n');
    return { name: name, phone: phone, email: email, address: address, need: need || 'Website request', note: note,
      page: location.href.split('#')[0].slice(0, 500), ref: (document.referrer || '').slice(0, 300), sms: !!(sms && sms.checked), smsText: sms && sms.checked ? ((sms.closest('label') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 900) : '' };
  }
  var last = '';
  document.addEventListener('submit', function (e) {
    try {
      var f = e.target;
      if (/gift-?card/i.test(location.pathname)) return; /* claims, not requests for service */
      if (!f || f.tagName !== 'FORM' || /search/i.test((f.getAttribute('role') || '') + ' ' + f.className) || /wp-comments-post/.test(f.getAttribute('action') || '') || (!f.noValidate && !f.checkValidity())) return;
      var lead = read(f); if (!lead) return;
      var body = JSON.stringify(lead); if (body === last) return; last = body;
      /* sent without waiting for an answer, also when the page changes; the CRM drops a second request from the same phone */
      fetch(API, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body }).catch(function () {});
    } catch (x) {}
  }, true);
  window.crmLeadRead = read;
})();
