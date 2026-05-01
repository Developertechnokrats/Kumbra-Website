/*
  # Create Pre-IPO Funnel Tables

  1. New Tables
    - `preipo_investments`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `company` (text) - Selected IPO company
      - `shares` (integer) - Number of shares
      - `price_per_share` (decimal) - Price per share
      - `total_amount` (decimal) - Total investment amount
      - `status` (text) - pending, documents_pending, payment_pending, completed
      - `first_name` (text)
      - `last_name` (text)
      - `email` (text)
      - `nationality` (text)
      - `country_of_residence` (text)
      - `date_of_birth` (date)
      - `id_document_url` (text) - URL to uploaded ID
      - `address_proof_url` (text) - URL to uploaded proof of address
      - `documents_approved` (boolean)
      - `terms_accepted` (boolean)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `preipo_companies`
      - `id` (uuid, primary key)
      - `name` (text)
      - `slug` (text, unique)
      - `description` (text)
      - `industry` (text)
      - `founded_year` (integer)
      - `headquarters` (text)
      - `valuation` (decimal)
      - `price_per_share` (decimal)
      - `minimum_shares` (integer)
      - `potential_gains` (text)
      - `key_highlights` (jsonb)
      - `active` (boolean)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own investments
    - Add policies for users to view active companies
*/

-- Create preipo_companies table
CREATE TABLE IF NOT EXISTS preipo_companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  industry text NOT NULL,
  founded_year integer,
  headquarters text,
  valuation decimal,
  price_per_share decimal NOT NULL,
  minimum_shares integer DEFAULT 1,
  potential_gains text,
  key_highlights jsonb DEFAULT '[]'::jsonb,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE preipo_companies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active companies"
  ON preipo_companies FOR SELECT
  TO public
  USING (active = true);

-- Create preipo_investments table
CREATE TABLE IF NOT EXISTS preipo_investments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  company text NOT NULL,
  shares integer NOT NULL,
  price_per_share decimal NOT NULL,
  total_amount decimal NOT NULL,
  status text DEFAULT 'pending',
  first_name text,
  last_name text,
  email text NOT NULL,
  nationality text,
  country_of_residence text,
  date_of_birth date,
  id_document_url text,
  address_proof_url text,
  documents_approved boolean DEFAULT false,
  terms_accepted boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE preipo_investments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own investments"
  ON preipo_investments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own investments"
  ON preipo_investments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own investments"
  ON preipo_investments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Allow anonymous users to create investments (they'll create account later)
CREATE POLICY "Anonymous users can create investments"
  ON preipo_investments FOR INSERT
  TO anon
  WITH CHECK (true);

-- Insert initial company data
INSERT INTO preipo_companies (name, slug, description, industry, founded_year, headquarters, valuation, price_per_share, minimum_shares, potential_gains, key_highlights) VALUES
  (
    'SpaceX',
    'spacex',
    'Space Exploration Technologies Corp. is revolutionizing space technology, with the ultimate goal of enabling people to live on other planets. The company designs, manufactures, and launches advanced rockets and spacecraft.',
    'Aerospace',
    2002,
    'Hawthorne, California',
    180000000000,
    97.00,
    11,
    'Analysts project potential 3-5x returns within 24-36 months post-IPO based on comparable aerospace IPOs and SpaceX''s market dominance in commercial space flight.',
    '["Leading commercial space company", "Starship development program", "Starlink satellite internet service", "NASA contracts worth billions", "Reusable rocket technology"]'::jsonb
  ),
  (
    'Starlink',
    'starlink',
    'Starlink is a satellite internet constellation operated by SpaceX, providing satellite Internet access coverage to most of the Earth. The network is designed to provide high-speed, low-latency broadband internet to locations where access has been unreliable or unavailable.',
    'Telecommunications',
    2015,
    'Hawthorne, California',
    100000000000,
    85.00,
    12,
    'Expected 4-6x returns within 2-3 years post-IPO as global satellite internet market expands rapidly.',
    '["5+ million active subscribers", "Global coverage expanding", "Low Earth orbit satellites", "High-speed internet anywhere", "Partnerships with governments worldwide"]'::jsonb
  ),
  (
    'Databricks',
    'databricks',
    'Databricks is a global data, analytics and AI company. The Databricks Lakehouse Platform integrates data warehouses and data lakes into a unified platform to provide a single source for all analytics and AI workloads.',
    'Data & Analytics',
    2013,
    'San Francisco, California',
    43000000000,
    73.50,
    14,
    'Projected 2-4x returns within 18-24 months based on enterprise AI adoption trends and market expansion.',
    '["10,000+ enterprise customers", "Industry-leading data lakehouse", "AI and machine learning platform", "Partnership with major cloud providers", "Rapid revenue growth"]'::jsonb
  ),
  (
    'Stripe',
    'stripe',
    'Stripe is a financial services and software as a service company that provides payment processing software and application programming interfaces for e-commerce websites and mobile applications.',
    'Financial Technology',
    2010,
    'San Francisco, California',
    95000000000,
    89.00,
    12,
    'Expected 2-3x returns within 18-30 months as digital payments continue exponential growth globally.',
    '["Processes billions in payments annually", "Used by millions of businesses", "Global payment infrastructure", "Expanding into banking services", "Strong recurring revenue model"]'::jsonb
  ),
  (
    'Ramp',
    'ramp',
    'Ramp is a corporate card and spend management platform that helps companies control spending, save time, and automate busywork. It offers intelligent corporate cards, expense management, bill payments, and accounting automation.',
    'Financial Technology',
    2019,
    'New York, New York',
    8100000000,
    67.50,
    15,
    'Potential 5-8x returns within 24-36 months as corporate spend management market rapidly expands.',
    '["Fastest-growing corporate card", "Automated expense management", "Built-in savings features", "25,000+ businesses using platform", "AI-powered insights"]'::jsonb
  ),
  (
    'Canva',
    'canva',
    'Canva is a graphic design platform that allows users to create social media graphics, presentations, posters, documents and other visual content. The platform is free to use and offers paid subscriptions for premium features.',
    'Design & Technology',
    2012,
    'Sydney, Australia',
    40000000000,
    75.00,
    14,
    'Projected 3-5x returns within 24-36 months driven by global design software market growth.',
    '["100+ million users worldwide", "Used in 190 countries", "AI-powered design tools", "Strong enterprise adoption", "Freemium model with premium tiers"]'::jsonb
  )
ON CONFLICT (slug) DO NOTHING;
