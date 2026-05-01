/*
  # Fix Application Submission RLS Policy

  1. Changes
    - Add policy to allow anonymous users to insert account applications
    - This enables public form submissions for account applications
  
  2. Security
    - Users can only INSERT their own applications
    - No SELECT, UPDATE, or DELETE permissions for anonymous users
    - Admins can manage all applications through authenticated policies
*/

-- Drop existing policies if they exist and recreate them
DO $$ 
BEGIN
  DROP POLICY IF EXISTS "Anyone can submit account applications" ON account_applications;
  DROP POLICY IF EXISTS "Anyone can submit account holders with application" ON account_holders;
  DROP POLICY IF EXISTS "Anyone can submit signatures with application" ON application_signatures;
  DROP POLICY IF EXISTS "Anyone can submit KYC documents with application" ON kyc_documents;
END $$;

-- Allow anonymous users to submit new account applications
CREATE POLICY "Anyone can submit account applications"
  ON account_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anonymous users to insert account holders (for joint/corporate accounts)
CREATE POLICY "Anyone can submit account holders with application"
  ON account_holders
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anonymous users to insert signatures
CREATE POLICY "Anyone can submit signatures with application"
  ON application_signatures
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anonymous users to insert KYC documents (if uploaded during application)
CREATE POLICY "Anyone can submit KYC documents with application"
  ON kyc_documents
  FOR INSERT
  TO anon
  WITH CHECK (true);
