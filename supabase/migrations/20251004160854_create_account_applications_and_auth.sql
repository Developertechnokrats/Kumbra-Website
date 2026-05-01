/*
  # Create Account Applications and Client Authentication System

  ## Overview
  This migration sets up the database infrastructure for client account applications 
  and authentication for the Kumbra Capital investment platform.

  ## New Tables

  ### `account_applications`
  Stores client account application submissions
  - `id` (uuid, primary key) - Unique application identifier
  - `first_name` (text) - Applicant's first name
  - `last_name` (text) - Applicant's last name
  - `email` (text) - Email address (unique per application)
  - `phone` (text) - Contact phone number
  - `country` (text) - Country of residence
  - `investment_amount` (numeric) - Initial investment amount
  - `investment_interests` (text[]) - Array of investment interests
  - `accredited_investor` (boolean) - Whether applicant is accredited
  - `employment_status` (text) - Employment status
  - `source_of_funds` (text) - Source of investment funds
  - `status` (text) - Application status (pending, under_review, approved, rejected)
  - `notes` (text) - Admin notes
  - `created_at` (timestamptz) - Application submission timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `client_profiles`
  Extended profile information for authenticated clients
  - `id` (uuid, primary key) - Links to auth.users.id
  - `first_name` (text) - Client first name
  - `last_name` (text) - Client last name
  - `phone` (text) - Contact phone
  - `country` (text) - Country
  - `account_status` (text) - Account status (active, suspended, closed)
  - `total_invested` (numeric) - Total amount invested
  - `created_at` (timestamptz) - Account creation date
  - `updated_at` (timestamptz) - Last profile update

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Users can only read their own profiles
  - Account applications visible only to the applicant
  - Admin access requires service role key

  ## Important Notes
  1. Applications start with 'pending' status
  2. Only approved applications can be converted to client accounts
  3. All sensitive data is protected with RLS policies
  4. Client portal access requires authenticated user with active account_status
*/

-- Create account_applications table
CREATE TABLE IF NOT EXISTS account_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  country text NOT NULL,
  investment_amount numeric NOT NULL,
  investment_interests text[] DEFAULT '{}',
  accredited_investor boolean DEFAULT false,
  employment_status text,
  source_of_funds text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create client_profiles table
CREATE TABLE IF NOT EXISTS client_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name text NOT NULL,
  last_name text NOT NULL,
  phone text,
  country text,
  account_status text DEFAULT 'active' CHECK (account_status IN ('active', 'suspended', 'closed')),
  total_invested numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE account_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for account_applications
CREATE POLICY "Users can view own application"
  ON account_applications FOR SELECT
  TO authenticated
  USING (auth.jwt()->>'email' = email);

CREATE POLICY "Anyone can submit application"
  ON account_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- RLS Policies for client_profiles
CREATE POLICY "Users can view own profile"
  ON client_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON client_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_account_applications_email ON account_applications(email);
CREATE INDEX IF NOT EXISTS idx_account_applications_status ON account_applications(status);
CREATE INDEX IF NOT EXISTS idx_account_applications_created_at ON account_applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_client_profiles_account_status ON client_profiles(account_status);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
DROP TRIGGER IF EXISTS update_account_applications_updated_at ON account_applications;
CREATE TRIGGER update_account_applications_updated_at
  BEFORE UPDATE ON account_applications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_client_profiles_updated_at ON client_profiles;
CREATE TRIGGER update_client_profiles_updated_at
  BEFORE UPDATE ON client_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
