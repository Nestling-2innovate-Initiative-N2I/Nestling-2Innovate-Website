/**
 * N2I website backend (Google Apps Script web app).
 * Receives every form and newsletter sign-up from the website, saves each one to a
 * Google Sheet (one tab per form) and emails a notification to the N2I inbox.
 * Setup steps are in backend/README.md.
 */
const SHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const NOTIFY = 'info@beevif.org';
const TABS = {
  apply: 'Applications',
  volunteer: 'Volunteers',
  partner: 'Partners',
  donate: 'Donation pledges',
  contact: 'Messages',
  newsletter: 'Newsletter'
};

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true });                 // honeypot: bots fill this, people never see it
    const tab = TABS[d.form];
    if (!tab) return out({ ok: false, error: 'unknown-form' });

    const email = clean(d.email, 254).toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return out({ ok: false, error: 'email' });

    // One submission per form per email address per minute.
    const cache = CacheService.getScriptCache();
    const key = d.form + ':' + email;
    if (cache.get(key)) return out({ ok: false, error: 'too-many' });
    cache.put(key, '1', 60);

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(tab) || ss.insertSheet(tab);
    const fields = d.fields || {};
    const labels = Object.keys(fields).slice(0, 20);

    if (d.form === 'newsletter') {
      if (sheet.getLastRow() === 0) sheet.appendRow(['Received', 'Email', 'Page']);
      const existing = sheet.getLastRow() > 1 ? sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues().flat() : [];
      if (existing.indexOf(email) === -1) sheet.appendRow([new Date(), email, clean(d.page, 200)]);
      return out({ ok: true });
    }

    const name = clean(d.name, 120);
    if (sheet.getLastRow() === 0) sheet.appendRow(['Received', 'Name', 'Email'].concat(labels));
    sheet.appendRow([new Date(), name, email].concat(labels.map(function (k) { return clean(fields[k], 2000); })));

    MailApp.sendEmail({
      to: NOTIFY,
      replyTo: email,
      subject: '[N2I website] ' + tab + ': ' + name,
      body: labels.map(function (k) { return k + ': ' + clean(fields[k], 2000); }).join('\n') + '\n\nSaved to the "' + tab + '" tab.'
    });
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: 'server' });
  }
}

// Trims input and stops spreadsheet formula injection.
function clean(v, max) {
  v = String(v == null ? '' : v).trim().slice(0, max || 200);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
