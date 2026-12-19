// TISB Hacks 2027 — registration sink (Google Apps Script).
// Receives the JSON that landing/Main.dc.html's submitReg POSTs and appends one row per sign-up
// to the Google Sheet this script is bound to: hackathon teams on a "Teams" tab, individual
// sub-event entries on an "Individuals" tab. Setup: docs/registration-backend.md.

const NOTIFY = 'raadvait@tisb.ac.in'; // an email per sign-up; '' to turn it off (keep in sync with EVENT.email)

const COLS = {
  team: ['at', 'team', 'lead', 'school', 'email', 'phone', 'grade', 'category', 'members'],
  sub:  ['at', 'subevent', 'name', 'school', 'email', 'phone', 'grade', 'category']
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // two teams submitting in the same second must not share a row
  try {
    const d = JSON.parse(e.postData.contents);
    const kind = d.kind === 'team' ? 'team' : 'sub', cols = COLS[kind];
    const ss = SpreadsheetApp.getActiveSpreadsheet(), name = kind === 'team' ? 'Teams' : 'Individuals';
    let sh = ss.getSheetByName(name);
    if (!sh) { sh = ss.insertSheet(name); sh.appendRow(cols); sh.setFrozenRows(1); }
    // Leading apostrophe keeps "+91…" as text: Sheets would otherwise read it as a formula and drop the plus.
    sh.appendRow(cols.map(k => k === 'phone' ? "'" + (d[k] || '') : d[k] == null ? '' : String(d[k])));
    if (NOTIFY) {
      const subject = kind === 'team' ? 'TISB Hacks: new team · ' + d.team : 'TISB Hacks: new entry · ' + d.name + ' · ' + d.subevent;
      MailApp.sendEmail(NOTIFY, subject, cols.map(k => k + ': ' + (d[k] == null ? '' : d[k])).join('\n'));
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

// Open the web-app URL in a browser to check the deployment is live.
function doGet() { return ContentService.createTextOutput('TISB Hacks registration endpoint is up.'); }
