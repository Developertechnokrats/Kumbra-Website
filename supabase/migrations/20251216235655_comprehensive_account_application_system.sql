/*
  # Comprehensive Account Application System

  ## Overview
  This migration enhances the account application system to support comprehensive KYC, multiple account types,
  document collection, digital signatures, and secure client portal authentication.

  ## 1. Updates to account_applications table
    Adds new fields for:
    - Account type (Individual, Joint, Corporate)
    - Date of birth and nationality
    - Preferred language and English fluency
    - Contact preferences
    - Risk tolerance
    - Password hash for client portal
    - Investment preferences (asset class, range, currency)
    - Banking information
    - KYC preferences
    - Terms acceptance and signature
    - Legal acknowledgments

  ## 2. New Tables
    
    ### account_holders
    - Stores information for all account holders (primary + joint/corporate holders)
    - Links to account_applications
    - Includes personal details, nationality, date of birth
    
    ### kyc_documents
    - Stores uploaded KYC documents (ID proof, address proof)
    - Links to account applications and holders
    - Tracks document type, status, upload method
    
    ### application_signatures
    - Stores digital signatures
    - Supports typed, drawn, and uploaded signatures
    - Includes legal acknowledgments

  ## 3. Security
    - Enable RLS on all new tables
    - Add policies for authenticated users and service role
    - Secure document storage references
    
  ## 4. Important Notes
    - US citizens are restricted (enforced at application level)
    - UK-based company with multi-language support
    - Password stored as hash for client portal access
    - Documents can be uploaded now or later
    - Banking info optional at signup
    - All account holder names must match ID proof
*/

-- Add new columns to account_applications table
DO $$
BEGIN
  -- Account type
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'account_type'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN account_type text NOT NULL DEFAULT 'individual'
      CHECK (account_type IN ('individual', 'joint', 'corporate'));
  END IF;

  -- Date of birth
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'date_of_birth'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN date_of_birth date;
  END IF;

  -- Nationality
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'nationality'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN nationality text;
  END IF;

  -- Preferred language
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'preferred_language'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN preferred_language text;
  END IF;

  -- English fluency
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'english_fluency'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN english_fluency text
      CHECK (english_fluency IN ('native', 'fluent', 'intermediate', 'basic', 'none'));
  END IF;

  -- Contact preference
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'contact_preference'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN contact_preference text[]
      DEFAULT ARRAY['email'];
  END IF;

  -- Risk tolerance
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'risk_tolerance'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN risk_tolerance text
      CHECK (risk_tolerance IN ('conservative', 'moderate', 'balanced', 'growth', 'aggressive'));
  END IF;

  -- Password hash for client portal
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'password_hash'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN password_hash text;
  END IF;

  -- Preferred investment asset class
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'preferred_asset_class'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN preferred_asset_class text[]
      DEFAULT ARRAY[]::text[];
  END IF;

  -- Investment range
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'investment_range'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN investment_range text;
  END IF;

  -- Preferred currency
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'preferred_currency'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN preferred_currency text DEFAULT 'USD';
  END IF;

  -- Bank name
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'bank_name'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN bank_name text;
  END IF;

  -- Bank account number (encrypted/hashed)
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'bank_account_number'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN bank_account_number text;
  END IF;

  -- Bank account holder name
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'bank_account_holder'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN bank_account_holder text;
  END IF;

  -- KYC upload preference
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'kyc_upload_preference'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN kyc_upload_preference text DEFAULT 'now'
      CHECK (kyc_upload_preference IN ('now', 'email', 'later'));
  END IF;

  -- Terms accepted
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'terms_accepted'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN terms_accepted boolean DEFAULT false;
  END IF;

  -- Terms accepted at
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'terms_accepted_at'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN terms_accepted_at timestamptz;
  END IF;

  -- Digital signature acknowledgment
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'digital_signature_acknowledged'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN digital_signature_acknowledged boolean DEFAULT false;
  END IF;

  -- IP address at submission
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'submission_ip'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN submission_ip inet;
  END IF;
END $$;

-- Create account_holders table for joint and corporate accounts
CREATE TABLE IF NOT EXISTS account_holders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES account_applications(id) ON DELETE CASCADE,
  holder_type text NOT NULL CHECK (holder_type IN ('primary', 'joint', 'corporate_director', 'corporate_shareholder')),
  first_name text NOT NULL,
  last_name text NOT NULL,
  date_of_birth date,
  nationality text,
  email text,
  phone text,
  position text, -- For corporate accounts (e.g., "Director", "CEO")
  ownership_percentage numeric, -- For corporate accounts
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_account_holders_application_id ON account_holders(application_id);

-- Create kyc_documents table
CREATE TABLE IF NOT EXISTS kyc_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES account_applications(id) ON DELETE CASCADE,
  holder_id uuid REFERENCES account_holders(id) ON DELETE CASCADE,
  document_type text NOT NULL CHECK (document_type IN ('passport', 'national_id', 'drivers_license', 'utility_bill', 'bank_statement', 'other')),
  document_category text NOT NULL CHECK (document_category IN ('identity_proof', 'address_proof')),
  file_path text, -- Storage path in Supabase Storage
  file_name text,
  file_size integer,
  mime_type text,
  upload_method text DEFAULT 'web' CHECK (upload_method IN ('web', 'email', 'secure_link')),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected')),
  rejection_reason text,
  reviewed_by uuid REFERENCES auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for faster lookups
CREATE INDEX IF NOT EXISTS idx_kyc_documents_application_id ON kyc_documents(application_id);
CREATE INDEX IF NOT EXISTS idx_kyc_documents_holder_id ON kyc_documents(holder_id);
CREATE INDEX IF NOT EXISTS idx_kyc_documents_status ON kyc_documents(status);

-- Create application_signatures table
CREATE TABLE IF NOT EXISTS application_signatures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES account_applications(id) ON DELETE CASCADE,
  holder_id uuid REFERENCES account_holders(id) ON DELETE CASCADE,
  signature_type text NOT NULL CHECK (signature_type IN ('typed', 'drawn', 'uploaded')),
  signature_data text NOT NULL, -- Base64 encoded image or typed text
  signature_date timestamptz DEFAULT now(),
  ip_address inet,
  user_agent text,
  legal_acknowledgments jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_application_signatures_application_id ON application_signatures(application_id);

-- Enable RLS on new tables
ALTER TABLE account_holders ENABLE ROW LEVEL SECURITY;
ALTER TABLE kyc_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_signatures ENABLE ROW LEVEL SECURITY;

-- RLS Policies for account_holders

CREATE POLICY "Service role can manage account holders"
  ON account_holders FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can view own account holders"
  ON account_holders FOR SELECT
  TO authenticated
  USING (
    application_id IN (
      SELECT id FROM account_applications WHERE email = auth.jwt()->>'email'
    )
  );

-- RLS Policies for kyc_documents

CREATE POLICY "Service role can manage KYC documents"
  ON kyc_documents FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can view own KYC documents"
  ON kyc_documents FOR SELECT
  TO authenticated
  USING (
    application_id IN (
      SELECT id FROM account_applications WHERE email = auth.jwt()->>'email'
    )
  );

CREATE POLICY "Users can upload own KYC documents"
  ON kyc_documents FOR INSERT
  TO authenticated
  WITH CHECK (
    application_id IN (
      SELECT id FROM account_applications WHERE email = auth.jwt()->>'email'
    )
  );

-- RLS Policies for application_signatures

CREATE POLICY "Service role can manage signatures"
  ON application_signatures FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can view own signatures"
  ON application_signatures FOR SELECT
  TO authenticated
  USING (
    application_id IN (
      SELECT id FROM account_applications WHERE email = auth.jwt()->>'email'
    )
  );

-- Update existing RLS policies for account_applications to be less restrictive for new signups

DROP POLICY IF EXISTS "Anyone can submit an account application" ON account_applications;

CREATE POLICY "Anyone can create account application"
  ON account_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Service role can manage all applications"
  ON account_applications FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can view own applications"
  ON account_applications FOR SELECT
  TO authenticated
  USING (email = auth.jwt()->>'email');

CREATE POLICY "Users can update own applications"
  ON account_applications FOR UPDATE
  TO authenticated
  USING (email = auth.jwt()->>'email')
  WITH CHECK (email = auth.jwt()->>'email');