# Pre-IPO / SPV Investment Workflow
## Complete Email & Document Template System

---

## 📋 Overview

This folder contains a complete, production-ready set of **email templates** and **document templates** for facilitating Pre-IPO and private secondary investments via Special Purpose Vehicles (SPVs).

**Key Features:**
- ✅ British English throughout
- ✅ Compliance-aware (no guaranteed returns/IPO promises)
- ✅ Institutional, calm, transparent tone
- ✅ Mobile-responsive HTML emails
- ✅ Print-ready PDF documents (A4)
- ✅ Consistent placeholder variables for dynamic content
- ✅ Risk warnings and disclaimers throughout

---

## 📁 Folder Structure

```
/src/templates/preipo/
├── styles/
│   └── shared.css                    # Shared CSS for all emails and documents
├── emails/
│   ├── 01-post-call-followup.html
│   ├── 02-reminder-email.html
│   ├── 03-suitability-risk-framing.html
│   ├── 04-allocation-available.html
│   ├── 05-allocation-reserved.html
│   ├── 06-account-opening-instructions.html
│   ├── 07-kyc-request.html
│   ├── 08-kyc-received.html
│   ├── 09-kyc-approved.html
│   ├── 10-investment-pack-sent.html
│   ├── 11-funding-instructions.html
│   ├── 12-trade-completed.html
│   ├── 13-quarterly-update.html
│   ├── 14a-liquidity-tender-offer.html
│   ├── 14b-liquidity-ipo-filing.html
│   ├── 14c-liquidity-exit-distribution.html
│   └── 15-not-suitable-decline.html
├── emails/plaintext/
│   ├── 01-post-call-followup.txt
│   ├── 02-reminder-email.txt
│   ├── 03-suitability-risk-framing.txt
│   ├── 04-allocation-available.txt
│   ├── 07-kyc-request.txt
│   ├── 11-funding-instructions.txt
│   └── README.txt                   # Plain text email notes
├── docs/
│   ├── 01-investor-overview-guide.html
│   ├── 02-risk-acknowledgement-form.html
│   ├── 03-suitability-questionnaire.html (to be created)
│   ├── 04-terms-summary-sheet.html
│   ├── 05-account-opening-form.html (to be created)
│   ├── 06-kyc-checklist.html (to be created)
│   ├── 07-funding-instructions-sheet.html
│   ├── 08-trade-confirmation.html
│   ├── 09-statement-of-holdings.html (to be created)
│   └── 10-completion-pack-cover.html (to be created)
└── WORKFLOW_README.md                # This file
```

---

## 🔄 End-to-End Workflow

### Stage 1: Lead Generation & Education
**Goal:** Capture interest, educate prospects, assess suitability

| Step | Email/Doc | Purpose |
|------|-----------|---------|
| 1 | `01-post-call-followup.html` | Thank prospect, send overview guide & booking link |
| 2 | `02-reminder-email.html` | Gentle follow-up if no response |
| 3 | `03-suitability-risk-framing.html` | Risk education + suitability questionnaire |
| - | `01-investor-overview-guide.html` | Comprehensive educational document (PDF) |
| - | `02-risk-acknowledgement-form.html` | Risk acknowledgement for signature |

**Timing:** Days 1-14 after initial inquiry

---

### Stage 2: Opportunity Notification
**Goal:** Present specific opportunity with time-boxed response window

| Step | Email/Doc | Purpose |
|------|-----------|---------|
| 4 | `04-allocation-available.html` | Time-sensitive opportunity notification |
| - | `04-terms-summary-sheet.html` | One-page deal summary (PDF attachment) |

**Timing:** When opportunity arises (2-7 day response window)

---

### Stage 3: Allocation & Onboarding
**Goal:** Reserve allocation, open account, complete KYC

| Step | Email/Doc | Purpose |
|------|-----------|---------|
| 5 | `05-allocation-reserved.html` | Confirm indicative allocation reserved |
| 6 | `06-account-opening-instructions.html` | Guide to account application |
| 7 | `07-kyc-request.html` | Request ID & proof of address documents |
| 8 | `08-kyc-received.html` | Confirm receipt of KYC documents |
| 9 | `09-kyc-approved.html` | Verification complete, account active |

**Timing:** Days 1-7 after allocation reserved

---

### Stage 4: Documentation & Funding
**Goal:** Sign legal docs, transfer funds

| Step | Email/Doc | Purpose |
|------|-----------|---------|
| 10 | `10-investment-pack-sent.html` | Subscription docs ready for signature |
| 11 | `11-funding-instructions.html` | Bank details + payment reference |
| - | `07-funding-instructions-sheet.html` | Printable funding instructions (PDF) |

**Timing:** Days 7-14 after allocation (funding deadline typically 7-10 days)

---

### Stage 5: Completion & Confirmation
**Goal:** Confirm investment complete, issue contract note

| Step | Email/Doc | Purpose |
|------|-----------|---------|
| 12 | `12-trade-completed.html` | Investment complete notification |
| - | `08-trade-confirmation.html` | Official contract note (PDF attachment) |
| - | `09-statement-of-holdings.html` | Statement showing SPV interests held |
| - | `10-completion-pack-cover.html` | Cover page for completion pack |

**Timing:** Within 1-3 business days of funds received

---

### Stage 6: Ongoing Management
**Goal:** Keep investors informed, manage liquidity events

| Step | Email/Doc | Purpose |
|------|-----------|---------|
| 13 | `13-quarterly-update.html` | Regular investor update (Q1, Q2, Q3, Q4) |
| 14a | `14a-liquidity-tender-offer.html` | Tender offer / secondary sale opportunity |
| 14b | `14b-liquidity-ipo-filing.html` | IPO filing announcement (no hype) |
| 14c | `14c-liquidity-exit-distribution.html` | Exit event + distribution details |

**Timing:** Quarterly updates; liquidity emails as events occur

---

### Stage 7: Decline (If Unsuitable)
**Goal:** Politely decline unsuitable investors

| Step | Email/Doc | Purpose |
|------|-----------|---------|
| 15 | `15-not-suitable-decline.html` | Respectful decline with alternative suggestions |

**Timing:** After suitability assessment or at any stage if concerns arise

---

## 🔧 Technical Implementation

### Email Sending (Multipart)
Always send **both** HTML and plain text versions:

```javascript
// Example using Nodemailer
const mailOptions = {
  from: 'invest@kumbracapital.com',
  to: client.email,
  subject: 'Thank You - Pre-IPO Investment Opportunity',
  html: fs.readFileSync('./emails/01-post-call-followup.html', 'utf8'),
  text: fs.readFileSync('./emails/plaintext/01-post-call-followup.txt', 'utf8'),
};
```

### Document Generation (HTML → PDF)
Use a headless browser or PDF library:

```javascript
// Example using Puppeteer
const puppeteer = require('puppeteer');

async function generatePDF(htmlPath, outputPath, data) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const populated = populatePlaceholders(html, data);

  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(populated);
  await page.pdf({
    path: outputPath,
    format: 'A4',
    margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    printBackground: true,
  });
  await browser.close();
}
```

### Placeholder Population
Replace all `{{placeholder}}` variables with actual data:

```javascript
function populatePlaceholders(template, data) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return data[key] !== undefined ? data[key] : match;
  });
}

const data = {
  client_first_name: 'John',
  client_last_name: 'Smith',
  opportunity_name: 'SpaceX Secondary 2025',
  allocation_amount: '50,000',
  currency: '£',
  // ... etc
};
```

---

## 📝 Placeholder Variables

### Client Information
```
{{client_first_name}}
{{client_last_name}}
{{client_email}}
{{client_phone}}
{{client_address}}
{{client_account_number}}
```

### Opportunity Details
```
{{opportunity_name}}
{{issuer_company}}
{{sector}}
{{company_description}}
{{structure_type}}
{{spv_name}}
{{spv_manager_name}}
```

### Financial
```
{{currency}}              # e.g., £, $, €
{{min_investment}}
{{max_investment}}
{{allocation_amount}}
{{price_per_share}}
{{price_per_unit}}
{{units_allocated}}
{{net_investment_amount}}
```

### Fees
```
{{setup_fee_percentage}}
{{management_fee_percentage}}
{{performance_fee_percentage}}
{{fees_summary}}
```

### Dates & Deadlines
```
{{deadline_datetime}}
{{response_deadline}}
{{kyc_deadline_date}}
{{payment_deadline_datetime}}
{{settlement_date}}
{{trade_date}}
```

### Links
```
{{logo_url}}
{{overview_guide_url}}
{{booking_link}}
{{suitability_questionnaire_url}}
{{terms_summary_url}}
{{secure_upload_link}}
{{document_signing_url}}
{{client_portal_url}}
```

### Contact & Support
```
{{support_email}}
{{support_phone}}
{{registered_office_address}}
{{company_number}}
```

### Banking
```
{{bank_account_name}}
{{bank_name}}
{{bank_address}}
{{sort_code}}
{{account_number_bank}}
{{iban}}
{{swift_bic}}
{{payment_reference}}      # Critical for payment matching
```

---

## ⚠️ Compliance Guidelines

### ALWAYS Include:
- ✅ Risk warnings (illiquidity, total loss, no guaranteed exit)
- ✅ "This is not investment advice" disclaimers
- ✅ "Capital at risk" statements
- ✅ Contact information for questions

### NEVER Include:
- ❌ Guaranteed returns or percentages
- ❌ "Guaranteed IPO" or specific IPO timing promises
- ❌ Hype language ("once in a lifetime", "can't miss", etc.)
- ❌ Pressure tactics or urgency beyond factual allocation limits

### Key Phrases to Use:
- ✅ "May" / "Could" / "Potential" (not "will")
- ✅ "Subject to availability"
- ✅ "No guarantee"
- ✅ "Capital is at risk"
- ✅ "Suitable only for sophisticated investors"

---

## 🎨 Design & Styling

### Colours (defined in shared.css)
- **Primary:** #1e3a5f (Navy blue - headings, CTA buttons)
- **Secondary:** #2c5f8d (Lighter blue)
- **Accent:** #8b7355 (Bronze/taupe)
- **Warning:** #d97706 (Amber - deadlines)
- **Risk:** #dc2626 (Red - risk boxes)
- **Success:** #059669 (Green - confirmations)

### Typography
- Font stack: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif
- Body: 16px, line-height 1.6
- Headings: 600 weight, colour: primary

### Responsive Breakpoints
- Desktop: 600px+ (email), 800px+ (documents)
- Mobile: <600px (single column, larger touch targets)

---

## 🧪 Testing Checklist

### Email Testing
- [ ] Test across email clients (Gmail, Outlook, Apple Mail, etc.)
- [ ] Check mobile rendering
- [ ] Verify all links work
- [ ] Test plain text version alongside HTML
- [ ] Check spam score (Litmus, Mail Tester)
- [ ] Verify unsubscribe link (if applicable)

### Document Testing
- [ ] Print to PDF and check formatting
- [ ] Verify A4 page breaks are sensible
- [ ] Check all placeholders are replaced
- [ ] Test printing physical copy
- [ ] Verify readability on mobile (if viewing PDF on phone)

### Compliance Review
- [ ] Risk warnings present and prominent
- [ ] No guaranteed return language
- [ ] No guaranteed IPO promises
- [ ] Disclaimers complete
- [ ] Contact information accurate

---

## 📊 Workflow Metrics to Track

### Email Engagement
- Open rates (industry benchmark: 15-25%)
- Click-through rates (CTAs, docs)
- Response times (allocation interest)

### Process Efficiency
- Time from inquiry → allocation reserved (target: <7 days)
- Time from allocation → funding complete (target: <14 days)
- KYC approval time (target: 1-2 business days)

### Drop-Off Analysis
- Stage 1 → Stage 2 conversion (interest → allocation request)
- Stage 3 → Stage 4 conversion (allocation reserved → funding complete)
- Identify bottlenecks and optimize

---

## 🚀 Getting Started

### 1. Configure Environment Variables
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your_sendgrid_api_key
SUPPORT_EMAIL=invest@kumbracapital.com
SUPPORT_PHONE=+44 20 1234 5678
COMPANY_NUMBER=12345678
REGISTERED_OFFICE=123 Example St, London EC1A 1AA
LOGO_URL=https://kumbracapital.com/logo.png
CLIENT_PORTAL_URL=https://portal.kumbracapital.com
```

### 2. Set Up Email Service
- Configure SendGrid, AWS SES, or similar
- Set up SPF, DKIM, DMARC for deliverability
- Warm up IP address if using dedicated IP

### 3. Set Up Document Generation
- Install Puppeteer or similar PDF generator
- Configure fonts (ensure system fonts match CSS)
- Set up S3 or similar storage for generated PDFs

### 4. Populate Templates
- Create a data object with all placeholder values
- Use a templating function to replace placeholders
- Validate all required fields are present before sending

### 5. Test End-to-End
- Run through entire workflow with test data
- Verify emails deliver correctly
- Check PDFs generate properly
- Test on multiple devices

---

## 📞 Support & Questions

For questions about these templates or the workflow:

**Email:** dev@kumbracapital.com
**Documentation:** Internal wiki (link TBD)

---

## 📄 License & Usage

**© 2025 Kumbra Capital Limited. All rights reserved.**

These templates are proprietary and confidential. Do not share, distribute, or use outside Kumbra Capital without written permission.

---

**Last Updated:** January 2025
**Version:** 1.0
**Maintained by:** Kumbra Capital Operations Team
