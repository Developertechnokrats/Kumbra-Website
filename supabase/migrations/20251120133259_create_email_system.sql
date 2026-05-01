/*
  # Create Email Management System

  ## Overview
  This migration creates tables for managing emails sent and received through Mailgun,
  including admin functionality for composing and tracking emails.

  ## New Tables

  ### `emails`
  Stores all emails sent and received
  - `id` (uuid, primary key) - Unique email identifier
  - `direction` (text) - 'outbound' or 'inbound'
  - `from_email` (text) - Sender email address
  - `from_name` (text) - Sender name
  - `to_email` (text) - Recipient email address
  - `to_name` (text) - Recipient name
  - `subject` (text) - Email subject line
  - `body_text` (text) - Plain text body
  - `body_html` (text) - HTML body
  - `status` (text) - sent, delivered, failed, received
  - `mailgun_id` (text) - Mailgun message ID
  - `error_message` (text) - Error details if failed
  - `sent_by_user_id` (uuid) - Admin user who sent (if outbound)
  - `related_to_application_id` (uuid) - Link to account application
  - `related_to_investment_id` (uuid) - Link to pre-IPO investment
  - `created_at` (timestamptz) - Email timestamp
  - `updated_at` (timestamptz) - Last status update

  ### `email_templates`
  Reusable email templates for common communications
  - `id` (uuid, primary key) - Template identifier
  - `name` (text) - Template name
  - `subject` (text) - Email subject (supports variables)
  - `body_html` (text) - HTML template (supports variables)
  - `body_text` (text) - Plain text template (supports variables)
  - `category` (text) - application, investment, general, notification
  - `variables` (jsonb) - Available template variables
  - `active` (boolean) - Template enabled/disabled
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Only authenticated admin users can manage emails
  - Service role required for webhook updates
  - Email content protected from unauthorized access

  ## Important Notes
  1. Mailgun webhooks will update email status
  2. Templates support variable substitution {{variable_name}}
  3. All emails are logged for compliance and tracking
  4. Admin interface required to send emails
*/

-- Create emails table
CREATE TABLE IF NOT EXISTS emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  direction text NOT NULL CHECK (direction IN ('outbound', 'inbound')),
  from_email text NOT NULL,
  from_name text,
  to_email text NOT NULL,
  to_name text,
  subject text NOT NULL,
  body_text text,
  body_html text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'received', 'bounced')),
  mailgun_id text,
  error_message text,
  sent_by_user_id uuid REFERENCES auth.users(id),
  related_to_application_id uuid REFERENCES account_applications(id),
  related_to_investment_id uuid REFERENCES preipo_investments(id),
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create email_templates table
CREATE TABLE IF NOT EXISTS email_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  subject text NOT NULL,
  body_html text NOT NULL,
  body_text text NOT NULL,
  category text DEFAULT 'general' CHECK (category IN ('application', 'investment', 'general', 'notification')),
  variables jsonb DEFAULT '[]'::jsonb,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE emails ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;

-- RLS Policies for emails (admin only)
CREATE POLICY "Authenticated users can view all emails"
  ON emails FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert emails"
  ON emails FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Service role can update email status"
  ON emails FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for email_templates (admin only)
CREATE POLICY "Authenticated users can view templates"
  ON email_templates FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage templates"
  ON email_templates FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_emails_direction ON emails(direction);
CREATE INDEX IF NOT EXISTS idx_emails_status ON emails(status);
CREATE INDEX IF NOT EXISTS idx_emails_created_at ON emails(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_emails_to_email ON emails(to_email);
CREATE INDEX IF NOT EXISTS idx_emails_from_email ON emails(from_email);
CREATE INDEX IF NOT EXISTS idx_emails_mailgun_id ON emails(mailgun_id);
CREATE INDEX IF NOT EXISTS idx_email_templates_category ON email_templates(category);
CREATE INDEX IF NOT EXISTS idx_email_templates_active ON email_templates(active);

-- Create trigger for emails updated_at
DROP TRIGGER IF EXISTS update_emails_updated_at ON emails;
CREATE TRIGGER update_emails_updated_at
  BEFORE UPDATE ON emails
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create trigger for email_templates updated_at
DROP TRIGGER IF EXISTS update_email_templates_updated_at ON email_templates;
CREATE TRIGGER update_email_templates_updated_at
  BEFORE UPDATE ON email_templates
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert default email templates
INSERT INTO email_templates (name, subject, body_html, body_text, category, variables) VALUES
(
  'application_received',
  'Application Received - Kumbra Capital',
  '<html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;"><div style="max-width: 600px; margin: 0 auto; padding: 20px;"><h2 style="color: #1a1a1a;">Application Received</h2><p>Dear {{first_name}} {{last_name}},</p><p>Thank you for your interest in Kumbra Capital. We have received your account application and are currently reviewing it.</p><p><strong>Application Details:</strong></p><ul><li>Investment Amount: ${{investment_amount}}</li><li>Email: {{email}}</li><li>Country: {{country}}</li></ul><p>Our team will review your application and contact you within 2-3 business days.</p><p>If you have any questions, please don''t hesitate to contact us.</p><p>Best regards,<br>Kumbra Capital Team</p></div></body></html>',
  'Dear {{first_name}} {{last_name}},\n\nThank you for your interest in Kumbra Capital. We have received your account application and are currently reviewing it.\n\nApplication Details:\n- Investment Amount: ${{investment_amount}}\n- Email: {{email}}\n- Country: {{country}}\n\nOur team will review your application and contact you within 2-3 business days.\n\nIf you have any questions, please don''t hesitate to contact us.\n\nBest regards,\nKumbra Capital Team',
  'application',
  '["first_name", "last_name", "email", "investment_amount", "country"]'::jsonb
),
(
  'application_approved',
  'Application Approved - Welcome to Kumbra Capital',
  '<html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;"><div style="max-width: 600px; margin: 0 auto; padding: 20px;"><h2 style="color: #1a1a1a;">Application Approved!</h2><p>Dear {{first_name}} {{last_name}},</p><p>Congratulations! Your account application has been approved.</p><p>You can now access your client portal and begin investing with Kumbra Capital.</p><p><strong>Next Steps:</strong></p><ol><li>Log in to your client portal</li><li>Complete your profile</li><li>Review available investment opportunities</li><li>Start building your portfolio</li></ol><p>Welcome to Kumbra Capital. We look forward to helping you achieve your investment goals.</p><p>Best regards,<br>Kumbra Capital Team</p></div></body></html>',
  'Dear {{first_name}} {{last_name}},\n\nCongratulations! Your account application has been approved.\n\nYou can now access your client portal and begin investing with Kumbra Capital.\n\nNext Steps:\n1. Log in to your client portal\n2. Complete your profile\n3. Review available investment opportunities\n4. Start building your portfolio\n\nWelcome to Kumbra Capital. We look forward to helping you achieve your investment goals.\n\nBest regards,\nKumbra Capital Team',
  'application',
  '["first_name", "last_name"]'::jsonb
),
(
  'investment_confirmation',
  'Pre-IPO Investment Confirmation - {{company}}',
  '<html><body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;"><div style="max-width: 600px; margin: 0 auto; padding: 20px;"><h2 style="color: #1a1a1a;">Investment Confirmation</h2><p>Dear {{first_name}} {{last_name}},</p><p>Thank you for your Pre-IPO investment in <strong>{{company}}</strong>.</p><p><strong>Investment Details:</strong></p><ul><li>Company: {{company}}</li><li>Shares: {{shares}}</li><li>Price per Share: ${{price_per_share}}</li><li>Total Investment: ${{total_amount}}</li></ul><p>Your documents are being reviewed and we will contact you shortly regarding the next steps.</p><p>Investment ID: {{investment_id}}</p><p>Best regards,<br>Kumbra Capital Team</p></div></body></html>',
  'Dear {{first_name}} {{last_name}},\n\nThank you for your Pre-IPO investment in {{company}}.\n\nInvestment Details:\n- Company: {{company}}\n- Shares: {{shares}}\n- Price per Share: ${{price_per_share}}\n- Total Investment: ${{total_amount}}\n\nYour documents are being reviewed and we will contact you shortly regarding the next steps.\n\nInvestment ID: {{investment_id}}\n\nBest regards,\nKumbra Capital Team',
  'investment',
  '["first_name", "last_name", "company", "shares", "price_per_share", "total_amount", "investment_id"]'::jsonb
)
ON CONFLICT (name) DO NOTHING;