/*
  # Fix Account Applications Required Fields

  1. Changes
    - Make `country` field nullable (not always applicable for corporate accounts)
    - Make `investment_amount` field nullable (can be added later, investment_range is preferred)
  
  2. Rationale
    - Corporate accounts may not have a specific country for the primary holder
    - Investment range is collected instead of exact amount
    - These fields can be updated later through the portal
*/

-- Make country nullable (not always required for corporate accounts)
ALTER TABLE account_applications 
ALTER COLUMN country DROP NOT NULL;

-- Make investment_amount nullable (investment_range is used instead)
ALTER TABLE account_applications 
ALTER COLUMN investment_amount DROP NOT NULL;

-- Set a default value for investment_amount
ALTER TABLE account_applications 
ALTER COLUMN investment_amount SET DEFAULT 0;
