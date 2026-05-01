/*
  # Clean Up Account Applications RLS Policies

  1. Changes
    - Remove all duplicate INSERT policies
    - Create single, clear INSERT policy for anonymous users
    - Ensure service_role retains full access
  
  2. Security
    - Anonymous users can INSERT account applications (public form)
    - Authenticated users can view/update their own applications
    - Service role has full access
*/

-- Drop all existing INSERT policies
DROP POLICY IF EXISTS "Anyone can create account application" ON account_applications;
DROP POLICY IF EXISTS "Anyone can submit account applications" ON account_applications;
DROP POLICY IF EXISTS "Anyone can submit application" ON account_applications;

-- Create a single, clear INSERT policy for both anonymous and authenticated users
CREATE POLICY "Allow public account application submission"
  ON account_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
