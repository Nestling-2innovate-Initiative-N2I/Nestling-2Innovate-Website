// N2I website backend connector. Loaded by every page.
// Paste the web app URL from backend/google-apps-script.gs into `endpoint` to switch
// every form and the newsletter from "open the visitor's email app" to direct delivery.
(function () {
  var CONFIG = {
    endpoint: '',            // e.g. 'https://script.google.com/macros/s/XXXX/exec'
    inbox: 'info@beevif.org',
    timeoutMs: 15000
  };
  function hasEndpoint() { return /^https:\/\//.test(CONFIG.endpoint); }
  function submit(form, data) {
    if (!hasEndpoint()) return Promise.reject(new Error('no-endpoint'));
    var payload = Object.assign({ form: form, page: location.pathname, sentAt: new Date().toISOString() }, data);
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, CONFIG.timeoutMs);
    // text/plain keeps this a "simple" request, which Google Apps Script web apps accept without a preflight.
    return fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctrl.signal })
      .then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) { if (!j || j.ok !== true) throw new Error((j && j.error) || 'rejected'); return j; });
  }
  window.N2I = { config: CONFIG, hasEndpoint: hasEndpoint, submit: submit };
})();
