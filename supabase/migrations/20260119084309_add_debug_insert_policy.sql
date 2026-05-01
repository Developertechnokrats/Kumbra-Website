/*
  # Temporary Debug Policy for Account Applications

  1. Changes
    - Add a very permissive policy for debugging
    - This will help identify if RLS is the actual issue
  
  2. Note
    - This is for debugging purposes
*/

-- Drop the existing policy and recreate with explicit permissions
DROP POLICY IF EXISTS "Allow public account application submission" ON account_applications;

-- Create an extremely permissive policy for both anon and authenticated
CREATE POLICY "Public can insert applications"
  ON account_applications
  FOR INSERT
  TO public
  WITH CHECK (true);
