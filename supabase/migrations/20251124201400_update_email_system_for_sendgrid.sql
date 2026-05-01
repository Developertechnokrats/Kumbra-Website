/*
  # Update Email System for SendGrid

  ## Changes Made
  
  1. Column Rename
    - Rename `mailgun_id` to `provider_message_id` in the emails table
    - This makes the column name provider-agnostic (works with SendGrid, Mailgun, or any other provider)
  
  2. Documentation Update
    - Updated comments to reflect SendGrid usage
    - Removed references to Mailgun-specific functionality

  ## Important Notes
  - The column now stores the message ID from any email provider (currently SendGrid)
  - No data loss - existing data is preserved during rename
  - Indexes are automatically updated by PostgreSQL
*/

-- Rename mailgun_id column to provider_message_id for provider-agnostic naming
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'emails' AND column_name = 'mailgun_id'
  ) THEN
    ALTER TABLE emails RENAME COLUMN mailgun_id TO provider_message_id;
  END IF;
END $$;

-- Update index name if it exists
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE indexname = 'idx_emails_mailgun_id'
  ) THEN
    ALTER INDEX idx_emails_mailgun_id RENAME TO idx_emails_provider_message_id;
  END IF;
END $$;
