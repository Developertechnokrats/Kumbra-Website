/*
  # Fix Security and Performance Issues

  ## Changes Made

  1. **Add Missing Foreign Key Indexes**
     - Add index on `emails.related_to_application_id`
     - Add index on `emails.related_to_investment_id`
     - Add index on `emails.sent_by_user_id`
     - These indexes improve query performance for foreign key lookups

  2. **Optimize RLS Policy Performance**
     - Update `account_applications` RLS policy to use `(select auth.jwt())` 
     - This prevents re-evaluation for each row, significantly improving performance at scale

  3. **Remove Unused Indexes**
     - Drop `idx_preipo_investments_user_id`
     - Drop `idx_emails_direction`
     - Drop `idx_emails_status`
     - Drop `idx_emails_created_at`
     - Drop `idx_emails_to_email`
     - Drop `idx_emails_from_email`
     - Drop `idx_email_templates_category`
     - Drop `idx_email_templates_active`
     - Drop `idx_emails_provider_message_id`
     - Removing unused indexes reduces storage overhead and improves write performance

  4. **Fix Duplicate RLS Policies**
     - Remove duplicate SELECT policy on `email_templates`
     - Keep the "FOR ALL" policy which covers all operations including SELECT

  ## Security Notes
  - Foreign key indexes improve query performance without compromising security
  - RLS optimization maintains same security while improving performance
  - Duplicate policy removal simplifies security configuration

  ## Performance Impact
  - Faster queries on email relationships
  - Improved RLS policy evaluation at scale
  - Reduced storage and faster writes due to removed unused indexes
*/

-- 1. Add missing foreign key indexes
CREATE INDEX IF NOT EXISTS idx_emails_related_to_application_id 
  ON emails(related_to_application_id) 
  WHERE related_to_application_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_emails_related_to_investment_id 
  ON emails(related_to_investment_id) 
  WHERE related_to_investment_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_emails_sent_by_user_id 
  ON emails(sent_by_user_id) 
  WHERE sent_by_user_id IS NOT NULL;

-- 2. Optimize RLS policy on account_applications
DROP POLICY IF EXISTS "Users can view own application" ON account_applications;

CREATE POLICY "Users can view own application"
  ON account_applications FOR SELECT
  TO authenticated
  USING ((select auth.jwt())->>'email' = email);

-- 3. Remove unused indexes
DROP INDEX IF EXISTS idx_preipo_investments_user_id;
DROP INDEX IF EXISTS idx_emails_direction;
DROP INDEX IF EXISTS idx_emails_status;
DROP INDEX IF EXISTS idx_emails_created_at;
DROP INDEX IF EXISTS idx_emails_to_email;
DROP INDEX IF EXISTS idx_emails_from_email;
DROP INDEX IF EXISTS idx_email_templates_category;
DROP INDEX IF EXISTS idx_email_templates_active;
DROP INDEX IF EXISTS idx_emails_provider_message_id;

-- 4. Fix duplicate RLS policies on email_templates
DROP POLICY IF EXISTS "Authenticated users can view templates" ON email_templates;
