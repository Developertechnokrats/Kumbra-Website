/*
  # Fix Security and Performance Issues

  ## Overview
  This migration addresses critical security and performance issues identified by Supabase analyzer.

  ## Changes

  ### 1. Add Missing Foreign Key Index
  - Add index on `preipo_investments.user_id` to optimize foreign key lookups

  ### 2. Optimize RLS Policies (Auth Function Caching)
  Replace direct `auth.uid()` and `auth.jwt()` calls with subselect pattern to prevent
  re-evaluation for each row, significantly improving query performance at scale.
  
  Affected policies:
  - `account_applications`: "Users can view own application"
  - `client_profiles`: "Users can view own profile", "Users can update own profile"
  - `preipo_investments`: All user-scoped policies

  ### 3. Remove Unused Indexes
  Remove indexes that are not being used by queries to reduce storage and maintenance overhead:
  - `idx_account_applications_email`
  - `idx_account_applications_status`
  - `idx_account_applications_created_at`
  - `idx_client_profiles_account_status`

  ### 4. Fix Function Search Path
  Update `update_updated_at_column` function to use a secure search path

  ## Security Impact
  - Improved RLS policy performance (prevents N+1 auth function calls)
  - Reduced attack surface by removing unused indexes
  - Secured function search path against potential exploits
  - Better foreign key query performance

  ## Performance Impact
  - Foreign key lookups will be significantly faster
  - RLS policies will evaluate auth functions once per query instead of once per row
  - Reduced index maintenance overhead
*/

-- =====================================================
-- 1. ADD MISSING FOREIGN KEY INDEX
-- =====================================================

-- Index for preipo_investments.user_id foreign key
CREATE INDEX IF NOT EXISTS idx_preipo_investments_user_id 
  ON preipo_investments(user_id);

-- =====================================================
-- 2. OPTIMIZE RLS POLICIES WITH SUBSELECT PATTERN
-- =====================================================

-- Drop and recreate account_applications policies
DROP POLICY IF EXISTS "Users can view own application" ON account_applications;
CREATE POLICY "Users can view own application"
  ON account_applications FOR SELECT
  TO authenticated
  USING ((select auth.jwt()->>'email') = email);

-- Drop and recreate client_profiles policies
DROP POLICY IF EXISTS "Users can view own profile" ON client_profiles;
CREATE POLICY "Users can view own profile"
  ON client_profiles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id);

DROP POLICY IF EXISTS "Users can update own profile" ON client_profiles;
CREATE POLICY "Users can update own profile"
  ON client_profiles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

-- Drop and recreate preipo_investments policies
DROP POLICY IF EXISTS "Users can view own investments" ON preipo_investments;
CREATE POLICY "Users can view own investments"
  ON preipo_investments FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can insert own investments" ON preipo_investments;
CREATE POLICY "Users can insert own investments"
  ON preipo_investments FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can update own investments" ON preipo_investments;
CREATE POLICY "Users can update own investments"
  ON preipo_investments FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- =====================================================
-- 3. REMOVE UNUSED INDEXES
-- =====================================================

-- These indexes were created but are not being used by any queries
DROP INDEX IF EXISTS idx_account_applications_email;
DROP INDEX IF EXISTS idx_account_applications_status;
DROP INDEX IF EXISTS idx_account_applications_created_at;
DROP INDEX IF EXISTS idx_client_profiles_account_status;

-- =====================================================
-- 4. FIX FUNCTION SEARCH PATH (SECURITY)
-- =====================================================

-- Recreate the function with SECURITY DEFINER and explicit search_path
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;