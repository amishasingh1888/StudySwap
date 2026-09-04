import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || 'placeholder-service-role-key';

// Standard Anon Client for user operations
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Service Role Client for administrative actions and backend bypasses
export const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Helper to check if live Supabase is configured
export const isSupabaseConfigured = () => {
  return (
    Boolean(process.env.SUPABASE_URL) && 
    process.env.SUPABASE_URL !== 'https://placeholder.supabase.co' &&
    Boolean(process.env.SUPABASE_ANON_KEY) &&
    process.env.SUPABASE_ANON_KEY !== 'placeholder-anon-key'
  );
};

