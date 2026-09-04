import { supabase, supabaseAdmin, isSupabaseConfigured } from '../config/supabase';
import { UserRole, VerificationStatus, UserVerificationRecord } from '../types';
import { mockColleges } from './collegeService';

export interface SignupInput {
  email: string;
  password?: string;
  full_name: string;
  college_id?: string;
  new_college_name?: string;
  id_card_base64?: string;
  id_card_mime_type?: string;
  id_card_file_name?: string;
}

// In-memory store for fallback/dev demo verifications
export const mockVerifications: UserVerificationRecord[] = [
  {
    id: 'usr-pending-101',
    full_name: 'Pooja Reddy',
    email: 'pooja.reddy@nitt.edu',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000003',
    college_name: 'National Institute of Technology Tiruchirappalli',
    college_short: 'NIT Trichy',
    id_card_url: 'usr-pending-101/id_card_pooja.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1578852612716-854e527abf50?auto=format&fit=crop&w=600&q=80',
    verification_status: 'pending',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'usr-pending-102',
    full_name: 'Vikramaditya Rao',
    email: 'vikram.rao@iitd.ac.in',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000002',
    college_name: 'Indian Institute of Technology Delhi',
    college_short: 'IIT Delhi',
    id_card_url: 'usr-pending-102/id_card_vikram.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
    verification_status: 'pending',
    created_at: new Date(Date.now() - 3600000 * 12).toISOString()
  },
  {
    id: 'usr-rejected-103',
    full_name: 'Sneha Patel',
    email: 'sneha.patel@dtu.ac.in',
    role: 'student',
    college_id: 'c1000000-0000-0000-0000-000000000005',
    college_name: 'Delhi Technological University',
    college_short: 'DTU',
    id_card_url: 'usr-rejected-103/id_card_sneha.png',
    id_card_preview_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    verification_status: 'rejected',
    rejection_reason: 'ID card image is blurry and validity date is expired. Please re-upload a clear photo of current semester ID.',
    created_at: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

export const signupService = async (input: SignupInput) => {
  const { email, password = 'Password@123', full_name, college_id, new_college_name, id_card_base64, id_card_mime_type = 'image/png' } = input;

  let assignedCollegeId = college_id;
  let collegeName = 'Institutional Engineering College';
  let collegeShort = 'College Student';

  // 1. Handle New / Custom College Name Creation
  if (new_college_name && (!college_id || college_id === 'other')) {
    const newCollegeId = `c-custom-${Date.now()}`;
    const domainPart = email.split('@')[1]?.toLowerCase() || 'college.edu';
    
    if (isSupabaseConfigured()) {
      const { data: newCollege, error: collegeErr } = await supabaseAdmin
        .from('colleges')
        .insert({
          name: new_college_name,
          domain: `${new_college_name.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now()}.edu`,
          status: 'pending'
        })
        .select()
        .single();

      if (!collegeErr && newCollege) {
        assignedCollegeId = newCollege.id;
        collegeName = newCollege.name;
        collegeShort = newCollege.name.slice(0, 15);
      }
    } else {
      assignedCollegeId = newCollegeId;
      collegeName = new_college_name;
      collegeShort = new_college_name.slice(0, 15);
      mockColleges.push({
        id: newCollegeId,
        name: new_college_name,
        short_name: collegeShort,
        code: `C-${Date.now().toString().slice(-4)}`,
        location: 'India',
        state: 'India',
        type: 'Engineering',
        status: 'pending'
      });
    }
  } else if (assignedCollegeId) {
    const existingCollege = mockColleges.find(c => c.id === assignedCollegeId);
    if (existingCollege) {
      collegeName = existingCollege.name;
      collegeShort = existingCollege.short_name || existingCollege.name;
    }
  }

  const generatedUserId = `usr-${Date.now()}`;
  let storedCardPath = `${generatedUserId}/id_card_${Date.now()}.png`;
  let signedPreviewUrl = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80';

  // 2. Upload ID card image to Supabase Storage private bucket 'id-cards'
  if (id_card_base64 && isSupabaseConfigured()) {
    try {
      const cleanBase64 = id_card_base64.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(cleanBase64, 'base64');
      const ext = id_card_mime_type.includes('pdf') ? 'pdf' : (id_card_mime_type.split('/')[1] || 'png');
      storedCardPath = `${generatedUserId}/id_card.${ext}`;

      const { data: uploadData, error: uploadErr } = await supabaseAdmin
        .storage
        .from('id-cards')
        .upload(storedCardPath, buffer, {
          contentType: id_card_mime_type,
          upsert: true
        });

      if (!uploadErr) {
        // Generate a temporary signed URL for preview
        const { data: signedData } = await supabaseAdmin
          .storage
          .from('id-cards')
          .createSignedUrl(storedCardPath, 60 * 60 * 24); // 24 hours

        if (signedData?.signedUrl) {
          signedPreviewUrl = signedData.signedUrl;
        }
      }
    } catch (e) {
      console.warn('Supabase storage upload error:', e);
    }
  } else if (id_card_base64) {
    // For local dev preview if no Supabase credentials
    signedPreviewUrl = id_card_base64.startsWith('data:') ? id_card_base64 : `data:${id_card_mime_type};base64,${id_card_base64}`;
  }

  // 3. Create User in Auth & Database
  if (isSupabaseConfigured()) {
    try {
      const { data: authUser, error: authErr } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          full_name,
          college_id: assignedCollegeId,
          role: 'student',
          verification_status: 'approved',
          id_card_url: storedCardPath
        }
      });

      if (!authErr && authUser.user) {
        await supabaseAdmin.from('users').upsert({
          id: authUser.user.id,
          full_name,
          college_id: assignedCollegeId,
          role: 'student',
          verification_status: 'approved',
          id_card_url: storedCardPath
        });
      }
    } catch (err) {
      console.warn('Supabase auth create error:', err);
    }
  }

  // Record in memory for mock / dev access
  const newVerificationRecord: UserVerificationRecord = {
    id: generatedUserId,
    full_name,
    email,
    role: 'student',
    college_id: assignedCollegeId,
    college_name: collegeName,
    college_short: collegeShort,
    id_card_url: storedCardPath,
    id_card_preview_url: signedPreviewUrl,
    verification_status: 'approved',
    created_at: new Date().toISOString()
  };

  mockVerifications.unshift(newVerificationRecord);

  return {
    user: {
      id: generatedUserId,
      email,
      full_name,
      role: 'student' as UserRole,
      college_id: assignedCollegeId,
      college_name: collegeName,
      college_short: collegeShort,
      verification_status: 'approved' as VerificationStatus,
      id_card_url: storedCardPath,
      id_card_preview_url: signedPreviewUrl,
      is_college_verified: true
    },
    token: `sim-token-student-${generatedUserId}`
  };
};
