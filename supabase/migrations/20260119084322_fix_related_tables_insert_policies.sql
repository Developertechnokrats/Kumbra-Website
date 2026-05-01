/*
  # Fix Related Tables INSERT Policies

  1. Changes
    - Ensure account_holders and application_signatures have public INSERT policies
    - This matches the account_applications policy
  
  2. Security
    - Allows public form submissions with all related data
*/

-- Fix account_holders policy
DROP POLICY IF EXISTS "Anyone can submit account holders with application" ON account_holders;

CREATE POLICY "Public can insert account holders"
  ON account_holders
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Fix application_signatures policy  
DROP POLICY IF EXISTS "Anyone can submit signatures with application" ON application_signatures;

CREATE POLICY "Public can insert signatures"
  ON application_signatures
  FOR INSERT
  TO public
  WITH CHECK (true);
