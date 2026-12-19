// TISB Hacks 2027 — registration sink (Google Apps Script).
// Receives the JSON that landing/Main.dc.html's submitReg POSTs and appends one row per sign-up
// to the Google Sheet this script is bound to: hackathon teams on a "Teams" tab, individual
// sub-event entries on an "Individuals" tab. Setup: docs/registration-backend.md.
// The endpoint is public, so everything the page checks is checked again here: a POST that skips
// the page gets the same rules. The page reads the reply ({ ok, duplicate, field, error }).
// After editing: Deploy → Manage deployments → edit → Version: New version, or the old code keeps running.

const NOTIFY = 'raadvait@tisb.ac.in'; // an email per sign-up; '' to turn it off (keep in sync with EVENT.email)
// Keep in sync with EVENT.regOpens / EVENT.regCloses in landing/Main.dc.html.
const OPENS = '2026-12-01T09:00:00+05:30';
const CLOSES = '2027-01-15T23:59:00+05:30';
// The register form's sub-event options, exactly as written there, with the grades each is open to.
const SUBEVENTS = {
  'Code It Out (Seniors, grades 9–12)': [9, 12],
  'UI/UX Challenge (Juniors, grades 6–8)': [6, 8],
  'Decipher (Seniors, grades 9–12)': [9, 12]
};
const BANDS = ['6–8', '9–12']; // the team form's grade bands
const MAX = 120;              // longest name, team or school we keep
const EMAIL = /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/;

const COLS = {
  team: ['at', 'team', 'lead', 'school', 'email', 'phone', 'grade', 'category', 'members', 'id'],
  sub:  ['at', 'subevent', 'name', 'school', 'email', 'phone', 'grade', 'category', 'id']
};

function doPost(e) {
  try {
    let d;
    try { d = JSON.parse(e.postData.contents); } catch (err) { return reply({ ok: false, error: 'That request could not be read.' }); }
    const now = Date.now();
    if (now < Date.parse(OPENS)) return reply({ ok: false, error: 'Registration is not open yet.' });
    if (now >= Date.parse(CLOSES)) return reply({ ok: false, error: 'Registration has closed.' });
    const v = check(d);
    if (!v.row) return reply(v);
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) return reply({ ok: false, error: 'Lots of sign-ups at once. Please try again in a minute.' });
    try {
      const sh = sheetFor(v.kind), dup = findDuplicate(sh, v);
      if (dup) return reply(dup);
      // Phone: the leading apostrophe keeps it as text. Everything else goes through safe().
      sh.appendRow(COLS[v.kind].map(k => k === 'phone' ? "'" + v.row.phone : safe(v.row[k])));
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    notify(v);
    return reply({ ok: true });
  } catch (err) {
    console.error('doPost failed', err);
    return reply({ ok: false, error: '' }); // the page shows its own "try again, or email us" line
  }
}

// Returns { kind, row } for a valid sign-up, or { ok:false, field, error } for the first problem.
// Category is always worked out here from the grade; whatever the request says is ignored.
function check(d) {
  const kind = d.kind === 'team' ? 'team' : d.kind === 'sub' ? 'sub' : null;
  const bad = (field, error) => ({ ok: false, field: field, error: error });
  if (!kind) return bad('form', 'Unknown registration type.');
  const s = k => String(d[k] == null ? '' : d[k]).trim().replace(/\s+/g, ' ');
  for (const k of ['team', 'lead', 'name', 'school']) if (s(k).length > MAX) return bad(k, 'Keep this under ' + MAX + ' characters.');
  const r = {
    at: new Date().toISOString(), // the server's clock, not the browser's
    id: s('id').slice(0, 64),
    school: s('school'),
    email: s('email').toLowerCase(),
    phone: s('phone').replace(/[\s\-().]/g, '').replace(/^(\+91|0)(?=\d{10}$)/, '')
  };
  if (kind === 'team') {
    r.team = s('team'); r.lead = s('lead'); r.grade = s('grade');
    if (!r.team) return bad('team', 'Enter a team name. You can change it later.');
    if (!r.lead) return bad('lead', "Enter the team leader's full name.");
  } else {
    r.name = s('name'); r.subevent = s('subevent'); r.grade = s('grade');
    if (!r.name) return bad('name', 'Enter your full name.');
  }
  if (!r.school) return bad('school', "Enter your school's name.");
  if (!EMAIL.test(r.email) || r.email.length > MAX) return bad('email', 'Enter a full email address, like name@school.org.');
  if (!/^\d{10}$/.test(r.phone)) return bad('phone', 'Enter a 10-digit mobile number, like 98765 43210.');
  if (kind === 'team') {
    if (BANDS.indexOf(r.grade) < 0) return bad('form', 'Pick grades 6–8 or 9–12.');
    r.category = r.grade === '9–12' ? 'Seniors' : 'Juniors';
    const lines = String(d.members || '').split('\n').map(x => x.trim()).filter(Boolean);
    if (lines.length > 3) return bad('form', 'A team has at most four people.');
    const seen = [r.email], out = [];
    for (const line of lines) {
      const m = line.match(/^(.+?) <([^<>]+)>$/);
      const nm = m ? m[1].trim().replace(/\s+/g, ' ') : '', em = m ? m[2].trim().toLowerCase() : '';
      if (!nm || nm.length > MAX || !EMAIL.test(em)) return bad('form', 'Each member needs a full name and an email address.');
      if (seen.indexOf(em) >= 0) return bad('form', 'Two people on the team have the same email. Each member needs their own.');
      seen.push(em); out.push(nm + ' <' + em + '>');
    }
    r.members = out.join('\n');
  } else {
    const band = SUBEVENTS[r.subevent];
    if (!band) return bad('subevent', 'Pick a sub-event from the list.');
    const g = Number(r.grade);
    if (!(Number.isInteger(g) && g >= 6 && g <= 12)) return bad('form', 'Pick your grade, 6 to 12.');
    if (g < band[0] || g > band[1]) return bad('subevent', r.subevent.split(' (')[0] + ' is for grades ' + band[0] + '–' + band[1] + '.');
    r.grade = String(g);
    r.category = g >= 9 ? 'Seniors' : 'Juniors';
  }
  return { kind: kind, row: r };
}

// A resend of the same form (same id) or the same entry again counts once: the page is told it
// is a duplicate and nothing is added. Individuals: one row per email per sub-event. Teams: one
// team per leader's email, and team names are unique.
function findDuplicate(sh, v) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return null;
  const cols = COLS[v.kind], vals = sh.getRange(2, 1, n, cols.length).getValues();
  const at = k => cols.indexOf(k), low = x => String(x).trim().toLowerCase(), r = v.row;
  for (const row of vals) {
    if (r.id && low(row[at('id')]) === low(r.id)) return { ok: true, duplicate: true };
    if (v.kind === 'sub') {
      if (low(row[at('email')]) === r.email && low(row[at('subevent')]) === low(r.subevent)) return { ok: true, duplicate: true };
    } else {
      const sameLead = low(row[at('email')]) === r.email, sameName = low(row[at('team')]) === low(r.team);
      if (sameLead && sameName) return { ok: true, duplicate: true };
      if (sameLead) return { ok: false, field: 'email', error: 'This email already leads a team. Each person can be on one team; email us to change it.' };
      if (sameName) return { ok: false, field: 'team', error: 'Another team already uses that name. Pick a different one.' };
    }
  }
  return null;
}

// The tab for this kind, created if missing, with its header row matching COLS (this adds the
// "id" column to a sheet made by the earlier version of the script).
function sheetFor(kind) {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), name = kind === 'team' ? 'Teams' : 'Individuals', cols = COLS[kind];
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.setFrozenRows(1); }
  const head = sh.getRange(1, 1, 1, cols.length);
  if (head.getValues()[0].join('|') !== cols.join('|')) head.setValues([cols]);
  return sh;
}

// Sheets runs a cell that starts with = + - or @ as a formula; a leading apostrophe keeps it as text.
function safe(v) {
  const t = v == null ? '' : String(v);
  return /^[=+\-@\t\r]/.test(t) ? "'" + t : t;
}

// The notification never blocks a sign-up: the row is already saved, and a full mail quota
// (Apps Script allows a personal account about 100 recipients a day) or a mail error only skips the email.
function notify(v) {
  if (!NOTIFY) return;
  try {
    if (MailApp.getRemainingDailyQuota() < 1) return;
    const r = v.row, subject = v.kind === 'team' ? 'TISB Hacks: new team · ' + r.team : 'TISB Hacks: new entry · ' + r.name + ' · ' + r.subevent;
    MailApp.sendEmail(NOTIFY, subject, COLS[v.kind].map(k => k + ': ' + (r[k] == null ? '' : r[k])).join('\n'));
  } catch (err) {
    console.error('notify failed', err);
  }
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Open the web-app URL in a browser to check the deployment is live.
function doGet() { return ContentService.createTextOutput('TISB Hacks registration endpoint is up.'); }
