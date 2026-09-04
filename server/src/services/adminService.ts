import { supabaseAdmin, isSupabaseConfigured } from '../config/supabase';
import { VerificationStatus, UserVerificationRecord } from '../types';
import { mockVerifications } from './authService';

export const getPendingVerificationsService = async (statusFilter?: string): Promise<UserVerificationRecord[]> => {
  const targetStatus = statusFilter || 'pending';

  if (isSupabaseConfigured()) {
    try {
      let query = supabaseAdmin
        .from('users')
        .select(`
          id,
          full_name,
          role,
          verification_status,
          rejection_reason,
          id_card_url,
          created_at,
          college_id,
          colleges (
            id,
            name,
            short_name,
            code,
            domain
          )
        `);

      if (targetStatus !== 'all') {
        query = query.eq('verification_status', targetStatus);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) {
        console.warn('Error fetching verifications from Supabase:', error);
      } else if (data) {
        // Generate signed URLs for each user's ID card in id-cards storage bucket
        const enrichedRecords = await Promise.all(
          data.map(async (u: any) => {
            let previewUrl = '';
            if (u.id_card_url) {
              const { data: signedData } = await supabaseAdmin
                .storage
                .from('id-cards')
                .createSignedUrl(u.id_card_url, 3600); // 1 hour signed URL
              previewUrl = signedData?.signedUrl || '';
            }

            const collegeObj = Array.isArray(u.colleges) ? u.colleges[0] : u.colleges;

            return {
              id: u.id,
              full_name: u.full_name,
              email: u.email || 'student@institution.edu',
              role: u.role || 'student',
              college_id: u.college_id,
              college_name: collegeObj?.name || 'Institutional College',
              college_short: collegeObj?.short_name || collegeObj?.name || 'Campus',
              id_card_url: u.id_card_url,
              id_card_preview_url: previewUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
              verification_status: u.verification_status,
              rejection_reason: u.rejection_reason,
              created_at: u.created_at || new Date().toISOString()
            };
          })
        );

        return enrichedRecords;
      }
    } catch (err) {
      console.warn('Supabase fetch exception:', err);
    }
  }

  // Fallback mock verifications
  if (targetStatus === 'all') {
    return mockVerifications;
  }
  return mockVerifications.filter(v => v.verification_status === targetStatus);
};

export const updateVerificationStatusService = async (
  userId: string,
  verification_status: VerificationStatus,
  rejection_reason?: string
): Promise<UserVerificationRecord | null> => {
  const reasonToSave = verification_status === 'rejected' ? (rejection_reason || 'Verification criteria not met') : null;

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabaseAdmin
        .from('users')
        .update({
          verification_status,
          rejection_reason: reasonToSave
        })
        .eq('id', userId)
        .select(`
          id,
          full_name,
          role,
          verification_status,
          rejection_reason,
          id_card_url,
          created_at,
          college_id,
          colleges (
            id,
            name,
            short_name
          )
        `)
        .single();

      if (!error && data) {
        const collegeObj = Array.isArray(data.colleges) ? data.colleges[0] : data.colleges;
        return {
          id: data.id,
          full_name: data.full_name,
          email: 'student@institution.edu',
          role: data.role,
          college_id: data.college_id,
          college_name: collegeObj?.name || 'Institutional College',
          college_short: collegeObj?.short_name || collegeObj?.name,
          id_card_url: data.id_card_url,
          verification_status: data.verification_status,
          rejection_reason: data.rejection_reason,
          created_at: data.created_at
        };
      }
    } catch (err) {
      console.warn('Supabase update verification error:', err);
    }
  }

  // In-memory fallback update
  const recordIndex = mockVerifications.findIndex(v => v.id === userId);
  if (recordIndex !== -1) {
    mockVerifications[recordIndex] = {
      ...mockVerifications[recordIndex],
      verification_status,
      rejection_reason: reasonToSave || undefined
    };
    return mockVerifications[recordIndex];
  }

  // Create a record if not found
  const newRec: UserVerificationRecord = {
    id: userId,
    full_name: 'Student User',
    email: 'student@institution.edu',
    role: 'student',
    verification_status,
    rejection_reason: reasonToSave || undefined,
    created_at: new Date().toISOString()
  };
  mockVerifications.push(newRec);
  return newRec;
};
