// Utility functions for email and document template management

export interface TemplateData {
  // Client information
  client_first_name: string;
  client_last_name: string;
  client_email: string;
  client_phone: string;
  client_account_number?: string;

  // Opportunity details
  opportunity_name: string;
  issuer_company: string;
  sector: string;
  structure_type: string;
  spv_name?: string;

  // Financial details
  currency: string;
  allocation_amount: string;
  min_investment: string;
  fees_summary: string;

  // Dates and deadlines
  deadline_datetime: string;
  settlement_date: string;
  payment_deadline_datetime: string;
  reservation_expiry_date?: string;
  signature_deadline?: string;
  document_date?: string;
  publication_date?: string;

  // Links
  secure_upload_link?: string;
  booking_link?: string;
  client_portal_url?: string;
  suitability_questionnaire_url?: string;
  document_signing_url?: string;

  // Banking details
  bank_account_name?: string;
  bank_name?: string;
  bank_address?: string;
  sort_code?: string;
  account_number_bank?: string;
  iban?: string;
  swift_bic?: string;
  payment_reference?: string;

  // Company details
  logo_url: string;
  support_email: string;
  support_phone: string;
  sender_name?: string;
  company_number?: string;
  registered_office_address?: string;
  current_year?: string;
  version?: string;

  // Custom text fields
  reason_basis?: string;
  detailed_reason_text?: string;
}

// Sample data for testing
export const getSampleTemplateData = (): TemplateData => {
  const currentYear = new Date().getFullYear().toString();

  return {
    // Client information
    client_first_name: 'James',
    client_last_name: 'Thompson',
    client_email: 'james.thompson@example.com',
    client_phone: '+44 7700 900123',
    client_account_number: 'KC-2025-0123',

    // Opportunity details
    opportunity_name: 'SpaceX Secondary 2025',
    issuer_company: 'Space Exploration Technologies Corp.',
    sector: 'Aerospace & Defence',
    structure_type: 'SPV - Limited Partnership',
    spv_name: 'Kumbra SpaceX LP 2025-01',

    // Financial details
    currency: '£',
    allocation_amount: '50,000',
    min_investment: '25,000',
    fees_summary: '2% setup fee, 1.5% annual management fee, 15% performance fee on gains',

    // Dates and deadlines
    deadline_datetime: '15 February 2025, 5:00pm GMT',
    settlement_date: '28 February 2025',
    payment_deadline_datetime: '20 February 2025, 3:00pm GMT',
    reservation_expiry_date: '10 February 2025',
    signature_deadline: '18 February 2025',
    document_date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    publication_date: 'January 2025',

    // Links
    secure_upload_link: 'https://app.kumbracapital.com/kyc/upload',
    booking_link: 'https://calendly.com/kumbracapital/consultation',
    client_portal_url: 'https://app.kumbracapital.com/portal',
    suitability_questionnaire_url: 'https://app.kumbracapital.com/suitability',
    document_signing_url: 'https://app.kumbracapital.com/sign/abc123',

    // Banking details
    bank_account_name: 'Kumbra Capital Client Account',
    bank_name: 'Barclays Bank PLC',
    bank_address: '1 Churchill Place, London E14 5HP',
    sort_code: '20-00-00',
    account_number_bank: '12345678',
    iban: 'GB29 NWBK 6016 1331 9268 19',
    swift_bic: 'BARCGB22',
    payment_reference: 'KC-SPX-2025-0123',

    // Company details
    logo_url: '/logolight.png',
    support_email: 'support@kumbracapital.com',
    support_phone: '+44 20 7946 0958',
    sender_name: 'Alexander Reed',
    company_number: '12345678',
    registered_office_address: '123 Fleet Street, London EC4A 2AB, United Kingdom',
    current_year: currentYear,
    version: '1.0',

    // Custom text fields
    reason_basis: 'the information provided in your suitability questionnaire',
    detailed_reason_text: 'Based on the investment experience, risk tolerance, and financial circumstances you described, we believe that the risks associated with illiquid private company investments may not align appropriately with your profile at this time.',
  };
};

// Populate template with data
export const populateTemplate = (template: string, data: TemplateData): string => {
  let populated = template;

  // Replace all {{placeholder}} instances
  Object.entries(data).forEach(([key, value]) => {
    const regex = new RegExp(`{{${key}}}`, 'g');
    populated = populated.replace(regex, value || '');
  });

  return populated;
};

// Load template from file
export const loadTemplate = async (templatePath: string): Promise<string> => {
  try {
    const response = await fetch(templatePath);
    if (!response.ok) {
      throw new Error(`Failed to load template: ${response.statusText}`);
    }
    return await response.text();
  } catch (error) {
    console.error('Error loading template:', error);
    throw error;
  }
};

// Email templates list
export const emailTemplates = [
  { id: '01', name: 'Post-Call Follow-Up', file: '01-post-call-followup.html', subject: 'Thank you for your interest in Pre-IPO opportunities' },
  { id: '02', name: 'Reminder Email', file: '02-reminder-email.html', subject: 'Following up - Pre-IPO investment opportunities' },
  { id: '03', name: 'Suitability & Risk Framing', file: '03-suitability-risk-framing.html', subject: 'Important: Understanding Suitability and Risks' },
  { id: '04', name: 'Allocation Available', file: '04-allocation-available.html', subject: '⏰ Time-Sensitive: {{opportunity_name}} Allocation Available' },
  { id: '05', name: 'Allocation Reserved', file: '05-allocation-reserved.html', subject: 'Allocation Reserved - {{opportunity_name}}' },
  { id: '06', name: 'Account Opening Instructions', file: '06-account-opening-instructions.html', subject: 'Next Steps: Account Opening' },
  { id: '07', name: 'KYC Request', file: '07-kyc-request.html', subject: 'Action Required: Identity Verification Documents' },
  { id: '08', name: 'KYC Received', file: '08-kyc-received.html', subject: 'Documents Received - Under Review' },
  { id: '09', name: 'KYC Approved', file: '09-kyc-approved.html', subject: 'Verification Complete - Ready to Proceed' },
  { id: '10', name: 'Investment Pack Sent', file: '10-investment-pack-sent.html', subject: 'Investment Documentation Ready - Action Required' },
  { id: '11', name: 'Funding Instructions', file: '11-funding-instructions.html', subject: 'Funding Instructions - {{opportunity_name}}' },
  { id: '12', name: 'Trade Completed', file: '12-trade-completed.html', subject: 'Investment Complete - {{opportunity_name}}' },
  { id: '13', name: 'Quarterly Update', file: '13-quarterly-update.html', subject: 'Quarterly Portfolio Update - {{opportunity_name}}' },
  { id: '14a', name: 'Liquidity: Tender Offer', file: '14a-liquidity-tender-offer.html', subject: 'Liquidity Opportunity - Tender Offer' },
  { id: '14b', name: 'Liquidity: IPO Filing', file: '14b-liquidity-ipo-filing.html', subject: 'Update: IPO Filing Announcement' },
  { id: '14c', name: 'Liquidity: Exit Distribution', file: '14c-liquidity-exit-distribution.html', subject: 'Exit Event - Distribution Notice' },
  { id: '15', name: 'Not Suitable - Decline', file: '15-not-suitable-decline.html', subject: 'Update on Your Investment Inquiry' },
];

// Document templates list
export const documentTemplates = [
  { id: '01', name: 'Investor Overview Guide', file: '01-investor-overview-guide.html', type: 'Multi-page Guide' },
  { id: '02', name: 'Risk Acknowledgement Form', file: '02-risk-acknowledgement-form.html', type: 'Signable Form' },
  { id: '04', name: 'Terms Summary Sheet', file: '04-terms-summary-sheet.html', type: 'One-page Summary' },
  { id: '07', name: 'Funding Instructions Sheet', file: '07-funding-instructions-sheet.html', type: 'Banking Details' },
  { id: '08', name: 'Trade Confirmation', file: '08-trade-confirmation.html', type: 'Contract Note' },
];

// Generate PDF from HTML (client-side using window.print)
export const generatePDF = (htmlContent: string, filename: string) => {
  // Open a new window
  const printWindow = window.open('', '_blank');

  if (!printWindow) {
    alert('Please allow popups to generate PDFs');
    return;
  }

  // Write the HTML content
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  // Wait for content to load, then trigger print
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };
};

// Send test email via SendGrid edge function
export const sendTestEmail = async (
  template: string,
  data: TemplateData,
  recipientEmail: string,
  subject: string
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch('/api/send-test-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        template,
        data,
        to: recipientEmail,
        subject,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to send email');
    }

    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Error sending email:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to send email'
    };
  }
};
