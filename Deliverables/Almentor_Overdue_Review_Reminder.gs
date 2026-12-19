/**
 * ============================================================================
 * ALMENTOR GRC PROJECT — ASSIGNMENT 1 (R1.4)
 * Automated Overdue Risk Review Email Reminder (Google Apps Script)
 * ============================================================================
 *
 * HOW TO USE:
 * 1. Upload "Almentor_GRC_Master_Workbook.xlsx" to Google Drive and open as Google Sheet.
 * 2. Go to Extensions -> Apps Script.
 * 3. Paste this entire file and click Save.
 * 4. Update OWNER_EMAILS below with real role-distribution emails.
 * 5. Keep DRY_RUN = true first to preview alerts in Execution Log without sending emails.
 * 6. Set DRY_RUN = false when ready to send live reminders.
 * 7. Run setupWeeklyTrigger() once to schedule automatic Monday 09:00 AM checks.
 */

const CONFIG = {
  SHEET_NAME: "A1 - Risk Register",
  FIRST_DATA_ROW: 6,
  LAST_DATA_ROW: 50, // Automatically skips blank rows
  DRY_RUN: true,     // Change to false to actually send emails
  DUE_SOON_DAYS: 14, // Also warn owners whose review is coming up within 14 days
  ORG_NAME: "Almentor (ALMENTOR FZCO)",
};

// Role-based distribution lists (roles, not personal names — aligned with R1.2!)
const OWNER_EMAILS = {
  "CISO": "ciso@almentor-example.com",
  "Head of Engineering": "engineering-lead@almentor-example.com",
  "IT Security Lead": "infosec@almentor-example.com",
  "Cloud Infrastructure Lead": "cloud-ops@almentor-example.com",
  "Vendor Risk Manager": "vendor-risk@almentor-example.com",
  "Legal & Privacy Officer (DPO)": "dpo-legal@almentor-example.com",
  "Product & Content Operations Lead": "content-ops@almentor-example.com",
  "HR & IT Operations Lead": "hr-it-ops@almentor-example.com",
  "Facilities & IT Admin Lead": "facilities@almentor-example.com",
};

const CISO_CC = "ciso@almentor-example.com";

/**
 * Main entry point: scans the Risk Register and alerts owners of overdue/upcoming reviews.
 */
function sendOverdueRiskReminders() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    throw new Error(`Sheet "${CONFIG.SHEET_NAME}" not found. Check tab name.`);
  }

  const lastRow = Math.min(sheet.getLastRow(), CONFIG.LAST_DATA_ROW);
  if (lastRow < CONFIG.FIRST_DATA_ROW) {
    Logger.log("No risk rows found.");
    return;
  }

  const numRows = lastRow - CONFIG.FIRST_DATA_ROW + 1;
  // Columns A (1) through S (19)
  const values = sheet.getRange(CONFIG.FIRST_DATA_ROW, 1, numRows, 19).getValues();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const buckets = {}; // { ownerRole: [ { id, asset, inhLevel, reviewDate, diffDays, status } ] }

  values.forEach((row) => {
    const riskId = row[0];       // Col A
    const asset = row[3];        // Col D
    const inhLevel = row[7];     // Col H
    const ownerRole = String(row[15] || "").trim(); // Col P
    const reviewDateRaw = row[16]; // Col Q

    if (!riskId || !ownerRole || !(reviewDateRaw instanceof Date)) return;

    const reviewDate = new Date(reviewDateRaw);
    reviewDate.setHours(0, 0, 0, 0);
    const diffDays = Math.round((reviewDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0 || diffDays <= CONFIG.DUE_SOON_DAYS) {
      if (!buckets[ownerRole]) buckets[ownerRole] = [];
      buckets[ownerRole].push({
        id: riskId,
        asset: asset,
        inhLevel: inhLevel,
        reviewDate: Utilities.formatDate(reviewDate, Session.getScriptTimeZone(), "yyyy-MM-dd"),
        diffDays: diffDays,
        status: diffDays < 0 ? "OVERDUE" : "DUE SOON",
      });
    }
  });

  const owners = Object.keys(buckets);
  if (owners.length === 0) {
    Logger.log("✅ All risks are on track. No reminders needed today.");
    return;
  }

  const sheetUrl = ss.getUrl();

  owners.forEach((ownerRole) => {
    const items = buckets[ownerRole].sort((a, b) => a.diffDays - b.diffDays);
    const overdueCount = items.filter((i) => i.status === "OVERDUE").length;
    const recipient = OWNER_EMAILS[ownerRole] || CISO_CC;

    const subject = overdueCount > 0
      ? `[ACTION REQUIRED] ${overdueCount} Overdue Risk Review(s) — ${CONFIG.ORG_NAME} (${ownerRole})`
      : `[Reminder] Upcoming Risk Review(s) — ${CONFIG.ORG_NAME} (${ownerRole})`;

    const rowsHtml = items.map((item) => {
      const badgeColor = item.status === "OVERDUE" ? "#DC2626" : "#D97706";
      const daysLabel = item.diffDays < 0
        ? `${Math.abs(item.diffDays)} day(s) OVERDUE`
        : `Due in ${item.diffDays} day(s)`;
      return `
        <tr>
          <td style="padding:8px;border:1px solid #CBD5E1;font-weight:bold;">${item.id}</td>
          <td style="padding:8px;border:1px solid #CBD5E1;">${item.asset}</td>
          <td style="padding:8px;border:1px solid #CBD5E1;text-align:center;">${item.inhLevel}</td>
          <td style="padding:8px;border:1px solid #CBD5E1;text-align:center;">${item.reviewDate}</td>
          <td style="padding:8px;border:1px solid #CBD5E1;color:${badgeColor};font-weight:bold;text-align:center;">${daysLabel}</td>
        </tr>`;
    }).join("");

    const htmlBody = `
      <div style="font-family:Arial,sans-serif;color:#1E293B;max-width:720px;">
        <div style="background:#0F172A;color:#FFFFFF;padding:16px 20px;border-radius:6px 6px 0 0;">
          <h2 style="margin:0;font-size:16px;">Almentor GRC — Risk Review Reminder</h2>
          <p style="margin:4px 0 0;font-size:12px;color:#CBD5E1;">Automated Governance Alert • Role: ${ownerRole}</p>
        </div>
        <div style="padding:18px 20px;border:1px solid #CBD5E1;border-top:none;border-radius:0 0 6px 6px;">
          <p>Hello <strong>${ownerRole}</strong>,</p>
          <p>The following risk(s) assigned to your role require review and treatment-status confirmation in the Risk Register:</p>
          <table style="border-collapse:collapse;width:100%;font-size:13px;margin:12px 0;">
            <thead>
              <tr style="background:#1E3A8A;color:#FFFFFF;">
                <th style="padding:8px;border:1px solid #CBD5E1;">Risk ID</th>
                <th style="padding:8px;border:1px solid #CBD5E1;text-align:left;">Affected Asset</th>
                <th style="padding:8px;border:1px solid #CBD5E1;">Inh. Level</th>
                <th style="padding:8px;border:1px solid #CBD5E1;">Review Date</th>
                <th style="padding:8px;border:1px solid #CBD5E1;">Status</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <p style="margin-top:16px;">
            <a href="${sheetUrl}" style="background:#0D9488;color:#FFFFFF;padding:10px 16px;text-decoration:none;border-radius:4px;font-weight:bold;">
              Open Risk Register Workbook
            </a>
          </p>
          <p style="font-size:11px;color:#64748B;margin-top:18px;">
            Automated reminder generated by Almentor ISMS Risk Governance Script (Assignment 1 R1.4).
          </p>
        </div>
      </div>`;

    if (CONFIG.DRY_RUN) {
      Logger.log(`[DRY RUN] Would send to: ${recipient} (CC: ${CISO_CC}) | Subject: ${subject}`);
      Logger.log(JSON.stringify(items, null, 2));
    } else {
      MailApp.sendEmail({
        to: recipient,
        cc: overdueCount > 0 ? CISO_CC : undefined,
        subject: subject,
        htmlBody: htmlBody,
      });
      Logger.log(`Sent reminder email to ${recipient} for ${items.length} risk(s).`);
    }
  });
}

/**
 * Creates a weekly automated trigger every Monday at 09:00 AM.
 * Run this function manually ONCE after pasting the script.
 */
function setupWeeklyTrigger() {
  // Remove duplicates first
  ScriptApp.getProjectTriggers().forEach((t) => {
    if (t.getHandlerFunction() === "sendOverdueRiskReminders") {
      ScriptApp.deleteTrigger(t);
    }
  });

  ScriptApp.newTrigger("sendOverdueRiskReminders")
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(9)
    .create();

  Logger.log("✅ Weekly Monday 09:00 AM trigger installed for sendOverdueRiskReminders().");
}

/**
 * Adds a convenient custom menu inside Google Sheets on open.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Almentor GRC")
    .addItem("Check Overdue Risk Reviews Now", "sendOverdueRiskReminders")
    .addItem("Install Weekly Monday Reminder", "setupWeeklyTrigger")
    .addToUi();
}
