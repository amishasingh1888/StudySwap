import { createClient } from '@supabase/supabase-js';

// Safe environment fallback
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://xyzcompany.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_key';

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && 
  import.meta.env.VITE_SUPABASE_ANON_KEY &&
  !import.meta.env.VITE_SUPABASE_URL.includes('xyzcompany')
);

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

/**
 * Upload a PDF or academic document to Supabase Storage 'notes' bucket
 */
export async function uploadNoteFile(file: File, userId: string): Promise<{ publicUrl: string; filePath: string }> {
  if (!isSupabaseConfigured) {
    // Return a mock working URL if Supabase credentials are in development/local demo mode
    const fakePath = `notes/${userId}/${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
    return {
      publicUrl: `https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf`,
      filePath: fakePath,
    };
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${userId}/${Date.now()}_${cleanName}`;

  const { error: uploadError } = await supabase.storage
    .from('notes')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || 'application/pdf',
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data: urlData } = supabase.storage.from('notes').getPublicUrl(filePath);
  return {
    publicUrl: urlData.publicUrl,
    filePath,
  };
}

/**
 * Send an OTP code to user's college email
 */
export async function sendEmailVerificationOtp(email: string) {
  if (!isSupabaseConfigured) {
    // In local demo mode, simulate sending OTP instantly
    console.log(`[Demo Mode] OTP sent to ${email}. Use OTP: 123456`);
    return { success: true, demoOtp: '123456' };
  }

  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: true,
    },
  });

  if (error) throw error;
  return { success: true, data };
}

/**
 * Verify 6-digit OTP code for college email
 */
export async function verifyEmailVerificationOtp(email: string, token: string) {
  if (!isSupabaseConfigured) {
    // In local demo mode, verify if code is 123456 or 6 digits
    if (token === '123456' || token.length === 6) {
      return { success: true, verified: true };
    }
    throw new Error('Invalid verification code. Use demo OTP: 123456');
  }

  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email',
  });

  if (error) throw error;
  return { success: true, session: data.session, user: data.user };
}
