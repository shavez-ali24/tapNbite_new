# Google Sheet lead capture

The public form uses VITE_SHEET_WEBHOOK_URL. The chat function uses server-only SHEET_WEBHOOK_URL. Both pass through [the shared encoder](../src/lib/sheet.js). Preview and localhost skip writes. Set the two URLs separately on the approved host. There is no committed fallback.

| Source | `source` value | Where |
| --- | --- | --- |
| Home-page contact form | `contact-form` | [src/components/ContactForm.jsx](../src/components/ContactForm.jsx) |
| Chat assistant collecting details in conversation | `chatbot` | [server/chat.js](../server/chat.js), via the `save_lead` tool |

The contact form writes **from the visitor's browser** — there is no PHP backend. Two
consequences:

- The webhook URL is public (it is in the JS bundle). Anyone can post rows to your
  Sheet. The Apps Script is the only place you can filter that, so treat the `Status`
  column as a review queue rather than assuming every row is genuine.
- Leads no longer go out by email as well. The Sheet is the only record.

The chatbot path is still validated before it writes: restaurant name, city, phone and
email must all be present, the email must look like an email, and the phone must contain
at least 7 digits. A failure is returned to the model as a tool result so it re-asks the
guest instead of writing a bad row. Lead writes are capped at 5 per browser per hour
(`localStorage`, so it is a brake, not a security boundary).

## Requests must be CORS-simple

`pushLeadToSheet()` sends a form-encoded body with **no custom headers**. That is
deliberate: adding `Content-Type: application/json` would trigger a CORS preflight,
and Apps Script cannot answer `OPTIONS`, so the request would fail before it ran.

Apps Script also answers `/exec` with a `302` to `script.googleusercontent.com`, and
some deployments drop CORS headers on that hop — which surfaces in the browser as a
`TypeError` even though the row was written. `pushLeadToSheet()` retries once with
`mode: 'no-cors'` in that case so the lead still lands.

## Deployment settings

In the Apps Script editor: **Deploy → Manage deployments → edit (pencil) → Web app**

| Setting | Required value |
| --- | --- |
| Execute as | **Me** (your account) |
| Who has access | **Anyone** |

"Anyone **with a Google account**" is not enough — it still forces a sign-in. It must be
plain "Anyone".

Then **Deploy** and copy the `/exec` URL into `.env`. Each new deployment issues a new
URL; re-deploying an existing one keeps it.

Verify from the command line:

```bash
curl -s -o /dev/null -w '%{http_code}\n' -X POST \
  -d 'email=t@example.com&phone=9999999999&restaurantName=test' \
  'https://script.google.com/macros/s/.../exec'
```

`200` means it works. `401` means access is still restricted.

## Payload sent

```json
{
  "restaurantName": "Restaurant name",
  "email":          "guest@example.com",
  "phone":          "+91...",
  "city":           "City",
  "preferredTime":  "tomorrow after 4pm",
  "message":        "What they want to solve",
  "source":         "contact-form"
}
```

Empty values are dropped before sending. `preferredTime` is optional in the form and is
filled by the chatbot in the guest's own words. The Apps Script stamps `submittedAt`
itself, so the client does not send it.

The contact form asks for exactly these fields and nothing else — the visitor's personal
name is not collected, because the script has no column for it.

## Apps Script code

Column order, with the header row created on first run so it works on an empty sheet:

```javascript
var SHEET_NAME = 'Leads';
var TIMEZONE = 'Asia/Kolkata';

// Header row, in the order the columns are written.
var HEADERS = [
  'Email', 'Phone', 'City', 'Restaurant Name',
  'Preferred Time', 'Submitted At', 'Source', 'Notes', 'Status',
];

function doPost(e) {
  try {
    if (!e || !e.postData) {
      throw new Error('No POST body received');
    }

    // Supports form-encoded (what the website sends) and JSON.
    var data;
    if (e.postData.type === 'application/json') {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter || {};
    }

    var book = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = book.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = book.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    function field(key) {
      var v = data[key];
      return v === undefined || v === null ? '' : String(v);
    }

    var submittedAt = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');

    sheet.appendRow([
      field('email'),
      field('phone'),
      field('city'),
      field('restaurantName'),
      field('preferredTime'),
      submittedAt,
      field('source'),
      field('message'),
      'New',
    ]);

    return json({ result: 'success' });
  } catch (error) {
    console.error(error);
    return json({ result: 'error', error: String(error) });
  }
}

function doGet() {
  return json({ status: 'Lead capture API is running' });
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Bind the script to the target spreadsheet (open the Sheet → **Extensions → Apps Script**)
so `getActiveSpreadsheet()` resolves. If the script is standalone instead, replace it with
`SpreadsheetApp.openById('<spreadsheet-id>')`.

## Disabling

Set `VITE_SHEET_WEBHOOK_URL=` (empty) in `.env` and rebuild. The form will then report a
failure to the visitor, so pair it with pointing them at WhatsApp instead.
