# Where registrations go

The Register section on the landing page has two forms, **Hackathon team** and
**Individual · sub-event**. Both collect a school email and a phone number, and
`submitReg` in `landing/Main.dc.html` POSTs each sign-up as JSON to
`EVENT.registerEndpoint`. While that is empty, nothing is stored: the payload is
only printed to the browser console.

## Recommended: a Google Sheet via Apps Script (free, ~10 minutes)

The sheet is yours, the data never passes through a third party, and the page
keeps its own design. The script is `scripts/register-apps-script.gs`.

1. Create a Google Sheet called e.g. "TISB Hacks 2027 registrations".
2. Extensions → Apps Script. Replace the contents of `Code.gs` with
   `scripts/register-apps-script.gs`. Change `NOTIFY` if you don't want an email
   per sign-up.
3. Deploy → New deployment → type **Web app**. Execute as **Me**; who has access
   **Anyone**. Authorise when asked. Copy the URL ending in `/exec`.
4. Paste it into `EVENT.registerEndpoint` in `landing/Main.dc.html`, commit, push.
5. Test once from the live site. Two tabs appear on first use: **Teams** and
   **Individuals**, one row per sign-up with these columns.

| Teams | Individuals |
|---|---|
| at (ISO time, set by the script), team, lead, school, email, phone (10 digits), grade (the band, 6–8 or 9–12), category (Seniors/Juniors), members (one "Name <email>" per line, the leader not included), id | at, subevent, name, school, email, phone, grade, category, id |

Notes: the page reads the script's reply, `{ ok, duplicate, field, error }`, and
shows an error next to the field it names, so a problem inside the script is
no longer silent. The script repeats every check the page makes (the endpoint
is public), refuses sign-ups outside `OPENS`–`CLOSES`, skips duplicates (same
form `id`, same email and sub-event, same team leader email) and rejects a team
name that is taken. A failed or over-quota notification email never blocks a
sign-up. If you edit the script later, deploy a **new version** (Deploy →
Manage deployments → edit → Version: New version) or the old code keeps
running; the web-app URL stays the same. Clear test rows from both tabs (keep
the header row) before launch.

## Why not a Microsoft Form

Microsoft Forms has no way for an outside page to submit a response. The only
options are to embed the form in an iframe (it would look like a Microsoft Form,
not like the site, and the two-form toggle, validation and sub-event
pre-selection would go) or to link out to it. Power Automate's "HTTP request
received" trigger could take the JSON into an Excel/SharePoint list, but it is a
premium connector. If the school needs the data in Microsoft 365, the simplest
route is the Sheet above plus a periodic export, or File → Download → .xlsx.

## Other options, if the Sheet is not wanted

- **Formspree / Web3Forms**: change the endpoint and drop `mode:'no-cors'`; free
  tiers cap at about 50–250 submissions a month, which a 2026-sized hackathon
  would exceed.
- **Google Form**: same embedding problem as Microsoft Forms; posting to its
  `formResponse` URL works but relies on undocumented field IDs.
