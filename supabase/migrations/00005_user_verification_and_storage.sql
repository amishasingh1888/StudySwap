-- Migration 00005: User Verification & Storage Configuration
-- 1. Add verification and role columns to users table

ALTER TABLE public.users 
    ADD COLUMN IF NOT EXISTS id_card_url TEXT,
    ADD COLUMN IF NOT EXISTS verification_status TEXT DEFAULT 'pending',
    ADD COLUMN IF NOT EXISTS rejection_reason TEXT,
    ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'student';

-- Ensure check constraints exist on verification_status and role
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'users_verification_status_check'
    ) THEN
        ALTER TABLE public.users 
            ADD CONSTRAINT users_verification_status_check 
            CHECK (verification_status IN ('pending', 'approved', 'rejected'));
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'users_role_check'
    ) THEN
        ALTER TABLE public.users 
            ADD CONSTRAINT users_role_check 
            CHECK (role IN ('student', 'admin'));
    END IF;
END $$;

-- Update colleges table to support status for new college approvals
ALTER TABLE public.colleges
    ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'rejected'));

-- Update handle_new_user trigger function to populate id_card_url and verification_status
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, full_name, college_id, role, id_card_url, verification_status)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'full_name', new.email),
        (new.raw_user_meta_data->>'college_id')::uuid,
        COALESCE(new.raw_user_meta_data->>'role', 'student'),
        new.raw_user_meta_data->>'id_card_url',
        COALESCE(new.raw_user_meta_data->>'verification_status', 'pending')
    )
    ON CONFLICT (id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        college_id = COALESCE(public.users.college_id, EXCLUDED.college_id),
        role = COALESCE(public.users.role, EXCLUDED.role),
        id_card_url = COALESCE(public.users.id_card_url, EXCLUDED.id_card_url),
        verification_status = COALESCE(public.users.verification_status, EXCLUDED.verification_status);
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 2. CREATE PRIVATE STORAGE BUCKET 'id-cards'
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'id-cards', 
    'id-cards', 
    false, 
    10485760, -- 10MB limit
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET 
    public = false,
    file_size_limit = 10485760;

-- 3. STORAGE RLS POLICIES FOR 'id-cards' BUCKET
-- Authenticated users can insert only objects under a path prefixed with their own user id
DROP POLICY IF EXISTS "Authenticated users can insert own ID card" ON storage.objects;
CREATE POLICY "Authenticated users can insert own ID card" ON storage.objects
    FOR INSERT 
    WITH CHECK (
        bucket_id = 'id-cards' 
        AND auth.role() = 'authenticated'
        AND (
            (storage.foldername(name))[1] = auth.uid()::text
            OR name LIKE (auth.uid()::text || '/%')
        )
    );

-- Authenticated users can select only their own ID card objects
DROP POLICY IF EXISTS "Authenticated users can select own ID card" ON storage.objects;
CREATE POLICY "Authenticated users can select own ID card" ON storage.objects
    FOR SELECT 
    USING (
        bucket_id = 'id-cards' 
        AND auth.role() = 'authenticated'
        AND (
            (storage.foldername(name))[1] = auth.uid()::text
            OR name LIKE (auth.uid()::text || '/%')
        )
    );

-- Users with role='admin' can select all objects in the id-cards bucket
DROP POLICY IF EXISTS "Admins can select all ID cards" ON storage.objects;
CREATE POLICY "Admins can select all ID cards" ON storage.objects
    FOR SELECT 
    USING (
        bucket_id = 'id-cards' 
        AND EXISTS (
            SELECT 1 FROM public.users 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );


-- 4. RLS POLICIES & CONSTRAINTS ON 'users' TABLE
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Select policy: Allow users to view their own profile or admins to view all users
DROP POLICY IF EXISTS "Users can view own profile or admins view all" ON public.users;
CREATE POLICY "Users can view own profile or admins view all" ON public.users
    FOR SELECT 
    USING (
        id = auth.uid() 
        OR EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
        OR college_id = public.get_auth_college_id()
    );

-- Update policy for students: Students can update their own row
DROP POLICY IF EXISTS "Students can update own user record" ON public.users;
CREATE POLICY "Students can update own user record" ON public.users
    FOR UPDATE 
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

-- Update policy for admins: Admins can update any user record
DROP POLICY IF EXISTS "Admins can update any user record" ON public.users;
CREATE POLICY "Admins can update any user record" ON public.users
    FOR UPDATE 
    USING (
        EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
    )
    WITH CHECK (
        EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
    );

-- Trigger to strictly guard sensitive columns:
-- Students can update only id_card_url and college_id.
-- Only admins can update verification_status, role, and rejection_reason.
CREATE OR REPLACE FUNCTION public.check_user_update_privileges()
RETURNS TRIGGER AS $$
DECLARE
    v_is_admin BOOLEAN := false;
BEGIN
    -- Check if the current executing auth user is an admin
    IF auth.uid() IS NOT NULL THEN
        SELECT (role = 'admin') INTO v_is_admin 
        FROM public.users 
        WHERE id = auth.uid();
    END IF;

    -- If not admin, disallow modifying verification_status, role, or rejection_reason
    IF NOT COALESCE(v_is_admin, false) THEN
        IF (NEW.verification_status IS DISTINCT FROM OLD.verification_status) THEN
            RAISE EXCEPTION 'Access denied: Only admins can update verification_status';
        END IF;

        IF (NEW.role IS DISTINCT FROM OLD.role) THEN
            RAISE EXCEPTION 'Access denied: Only admins can update role';
        END IF;

        IF (NEW.rejection_reason IS DISTINCT FROM OLD.rejection_reason) THEN
            RAISE EXCEPTION 'Access denied: Only admins can update rejection_reason';
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_check_user_update_privileges ON public.users;
CREATE TRIGGER trg_check_user_update_privileges
    BEFORE UPDATE ON public.users
    FOR EACH ROW
    EXECUTE FUNCTION public.check_user_update_privileges();

-- Indexes for verification status and role filtering
CREATE INDEX IF NOT EXISTS idx_users_verification_status ON public.users(verification_status);
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);
