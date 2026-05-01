/*
  # Add Joint Account Actioning Rights and Corporate Account Details

  ## Overview
  This migration adds fields for joint account actioning rights and corporate account information.

  ## 1. Updates to account_applications table
    Adds new fields for:
    - Joint account actioning rights (investment decisions, money dispersement)
    - Corporate account details (company name, domicile, nature of business)

  ## 2. Updates to account_holders table
    Adds corporate director specific fields:
    - Director position/title
    - Director ownership percentage
    - Additional director documentation fields

  ## 3. Important Notes
    - Joint accounts can require single or dual signatures for different actions
    - Corporate accounts must include company registration details
    - Directors' information is stored in account_holders table with holder_type='corporate_director'
*/

-- Add joint account actioning rights fields
DO $$
BEGIN
  -- Investment decision actioning rights
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'joint_investment_decision_rights'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN joint_investment_decision_rights text
      CHECK (joint_investment_decision_rights IN ('single_signature', 'both_signatures'));
  END IF;

  -- Money dispersement actioning rights
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'joint_dispersement_rights'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN joint_dispersement_rights text
      CHECK (joint_dispersement_rights IN ('single_signature', 'both_signatures'));
  END IF;

  -- Corporate company name
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'corporate_company_name'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN corporate_company_name text;
  END IF;

  -- Corporate domicile (where company is registered)
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'corporate_domicile'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN corporate_domicile text;
  END IF;

  -- Nature of business
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'corporate_nature_of_business'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN corporate_nature_of_business text;
  END IF;

  -- Company registration number
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_applications' AND column_name = 'corporate_registration_number'
  ) THEN
    ALTER TABLE account_applications ADD COLUMN corporate_registration_number text;
  END IF;
END $$;

-- Add corporate director specific fields to account_holders
DO $$
BEGIN
  -- Director title/position
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_holders' AND column_name = 'director_title'
  ) THEN
    ALTER TABLE account_holders ADD COLUMN director_title text;
  END IF;

  -- Is beneficial owner
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_holders' AND column_name = 'is_beneficial_owner'
  ) THEN
    ALTER TABLE account_holders ADD COLUMN is_beneficial_owner boolean DEFAULT false;
  END IF;

  -- Shareholding percentage
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'account_holders' AND column_name = 'shareholding_percentage'
  ) THEN
    ALTER TABLE account_holders ADD COLUMN shareholding_percentage numeric;
  END IF;
END $$;

-- Create index for corporate applications
CREATE INDEX IF NOT EXISTS idx_account_applications_account_type ON account_applications(account_type);

-- Add comment for clarity
COMMENT ON COLUMN account_applications.joint_investment_decision_rights IS 'For joint accounts: whether single or both signatures required for investment decisions';
COMMENT ON COLUMN account_applications.joint_dispersement_rights IS 'For joint accounts: whether single or both signatures required for money dispersement';
COMMENT ON COLUMN account_applications.corporate_company_name IS 'Legal name of the corporate entity';
COMMENT ON COLUMN account_applications.corporate_domicile IS 'Country/jurisdiction where company is registered';
COMMENT ON COLUMN account_applications.corporate_nature_of_business IS 'Description of the company business activities';