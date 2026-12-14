import { writeSheet } from '../src/lib/sheet.js';
export async function pushLeadToSheet(lead) {
  return process.env.SHEET_WEBHOOK_URL ? writeSheet(process.env.SHEET_WEBHOOK_URL, lead) : false;
}
