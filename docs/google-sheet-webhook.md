# Callback delivery

Static hosting offers WhatsApp. The optional Node release reads SHEET_WEBHOOK_URL from its private runtime and checks DEMO_DELIVERY_VERIFIED before showing a callback form. The browser sees only a boolean at /demo-config.json and submits JSON to /api/demo. Do not configure a VITE webhook. Retire an endpoint previously bundled into a public release.

[The handler](../server/demo.js) checks the origin, method, media type, body size, field lengths, phone, email, honeypot and per-peer rate. It fixes the source to contact-form. [The encoder](../src/lib/sheet.js) protects formula-like fields and posts to the server-configured receiver. Only an explicit acknowledgement produces HTTP 201 with accepted true. A login page, bare HTTP 200, timeout or failure leaves the form available for retry. A timeout may leave delivery uncertain. Check for duplicates at the receiver.

Run npm run test:seo and npm run test:hostinger after packaging. Only use synthetic records and an isolated test destination. Verify the receiver writes the expected row before enabling any public form. The example receiver below requires its own access, validation and abuse review. The optional chat function is a separate deployment.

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

Unset DEMO_DELIVERY_VERIFIED and restart the Node service. Confirm the config reports disabled and the public WhatsApp path remains available.
