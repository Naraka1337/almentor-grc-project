# Almentor GRC Practical Assignments — Complete Deliverables Pack

**Selected Organization:** Almentor (`ALMENTOR FZCO`) — EdTech / Online Learning Platform  
**Ethical Basis:** Publicly available information only. Zero scanning, testing, or probing performed.  
**Date / Version:** December 19, 2026 — Version 1.0  

**Team Members:**
- **Omar Alaa Abbas** (`692300180`) — *Team Leader* (Org Profile, Governance, Workbook Overview & Live Demo)
- **Ahmed Hassanen Mahmoud** (`692300187`) — *Assignment 1* (Risk Methodology, Register, Heatmaps & Overdue Alerts)
- **Yassin Yasser Elsayed** (`692300368`) — *Assignment 2* (ISO/IEC 27001:2022 SoA — 93 Controls, Traceability & Exclusions)
- **Zeyad Haitham Mahrous** (`692400187`) — *Assignment 3* (Live Compliance Dashboard, Visuals & Roadmap)

---

## Files in This Folder

| File | Type | What It Covers |
| :--- | :--- | :--- |
| **`Almentor_GRC_Master_Workbook.xlsx`** | Excel / Google Sheets (6 tabs) | **Single linked working tool:** `Overview & Guide`, `Org Profile & Method` (5×5 scales + live heatmaps), `A1 - Risk Register` (14 risks), `A1 - Risk Dashboard` (charts + overdue queue), `A2 - ISO 27001 SoA` (all 93 controls), and `A3 - Compliance Dashboard` (100% live-linked). |
| **`Almentor_Overdue_Review_Reminder.gs`** | Google Apps Script | Companion email reminder automation for Assignment 1 (R1.4). Scans overdue/due-soon risk reviews and sends HTML email alerts to role owners (ships in `DRY_RUN = true` mode). |
| **`00_Almentor_Organization_Profile.pdf`** | PDF (**1 page**) | Required 1-page Organization Profile separating public facts from clearly labeled illustrative baselines. |
| **`01_Assignment1_Risk_Register_Report.pdf`** | PDF (**6 pages**, spec: 4–8) | Full A1 written report: R1.1 methodology (EGP/downtime/records scales, appetite, approvals), automation, heatmaps, full 14-risk register, design decisions & reflection. |
| **`02_Assignment2_SoA_Report.pdf`** | PDF (**7 pages**, spec: 4–8) | Full A2 written report: document control, ISMS scope, Risk-to-Control traceability, 5 cloud-first Physical exclusions, gap analysis, complete 93-control index & roadmap. |
| **`03_Assignment3_Compliance_Dashboard_Report.pdf`** | PDF (**5 pages**, spec: 4–8) | Full A3 written report: 30-second executive view, R3.2 status truth table, live formula architecture, visual design choices, gap timeline & live-test proof. |
| **`04_Team_Discussion_and_Viva_Guide.pdf`** | PDF (**7 pages**) | Internal prep guide for your discussion: 60-second big picture, plain-English glossary, 4-member speaking split, 3-minute live demo script, 24 professor Q&As, and tear-out numbers cheat sheet. |

---

## Quick Verification Numbers

- **Assignment 1 (Risk Register):** 14 risks across 6 categories | Inherent: 2 Critical, 9 High, 3 Medium | Residual: 7 Medium, 7 Low | Avg score: **13.2 → 4.9 (62.7% reduction)** | **3 live overdue alerts** (`R-001`, `R-002`, `R-006`).
- **Assignment 2 (ISO 27001:2022 SoA):** **93 controls** (`37` Org + `8` People + `14` Physical + `34` Tech) | **88 Applicable (94.6%)** | **5 Excluded (5.4%)**: `7.6`, `7.8`, `7.11`, `7.12`, `7.13` | **11/11 High & Critical risks treated** | **3 evidence-only gaps** (`5.17`, `5.36`, `8.24`).
- **Assignment 3 (Compliance Dashboard):** **59.1% Compliant** (`52 ÷ 88`) — *CLOSING GAPS* | **52 Compliant** (Green) | **25 In Progress** (Amber) | **11 Non-Compliant** (Red).

---

## Uploading to Google Sheets & Enabling Email Reminders (Optional)

1. Upload **`Almentor_GRC_Master_Workbook.xlsx`** to Google Drive.
2. Open it → **File → Save as Google Sheets** (all formulas use universal Excel/Sheets functions — zero `#NAME?` errors!).
3. To enable the R1.4 email reminder script: go to **Extensions → Apps Script**, paste **`Almentor_Overdue_Review_Reminder.gs`**, click **Save**, and reload the sheet to see the **"Almentor GRC"** menu.
4. Keep `DRY_RUN: true` to test safely in the Execution Log before adding real role-distribution email addresses.
5. Before submitting a link, click **Share → Anyone with the link → Viewer** and test in an incognito browser tab.

## Live Demo Proof (10 Seconds)

Open **`A2 - ISO 27001 SoA`** side by side with **`A3 - Compliance Dashboard`**:
- Edit **Row 78 (`8.10 Information deletion`)**: change `G78` (`Implemented`) from `No` → `Yes` and `H78` (`Evidence Verified`) from `No` → `Yes`.
- Switch to **`A3 - Compliance Dashboard`**: Overall Compliance jumps **59.1% → 60.2%**, Non-Compliant drops **11 → 10**, charts update, and `8.10` disappears from the Action Table automatically! Press `Ctrl+Z` in A2 to restore the baseline.
