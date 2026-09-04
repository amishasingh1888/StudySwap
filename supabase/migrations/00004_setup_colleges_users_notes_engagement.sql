-- Migration 00004: Create colleges, users, notes, and engagement tables with RLS and Indexes

-- Enable uuid-ossp extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. COLLEGES TABLE
CREATE TABLE IF NOT EXISTS colleges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    domain TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. USERS TABLE (references auth.users)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    college_id UUID REFERENCES colleges(id) ON DELETE SET NULL,
    full_name TEXT,
    role TEXT DEFAULT 'student',
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Trigger Function on auth.users insert to auto-create matching user row
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, full_name, college_id, role)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'full_name', new.email),
        (new.raw_user_meta_data->>'college_id')::uuid,
        COALESCE(new.raw_user_meta_data->>'role', 'student')
    )
    ON CONFLICT (id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        college_id = COALESCE(public.users.college_id, EXCLUDED.college_id),
        role = COALESCE(public.users.role, EXCLUDED.role);
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach trigger to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. NOTES TABLE
CREATE TABLE IF NOT EXISTS notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    uploader_id UUID REFERENCES users(id) ON DELETE CASCADE,
    college_id UUID REFERENCES colleges(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    title TEXT NOT NULL,
    file_url TEXT NOT NULL,
    upvotes INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. ENGAGEMENT TABLE
CREATE TABLE IF NOT EXISTS engagement (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    note_id UUID REFERENCES notes(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    college_id UUID REFERENCES colleges(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('upvote', 'comment', 'save')),
    content TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE engagement ENABLE ROW LEVEL SECURITY;

-- Helper function to extract user's college_id from auth/JWT context or public.users
CREATE OR REPLACE FUNCTION public.get_auth_college_id()
RETURNS UUID AS $$
DECLARE
    v_college_id UUID;
BEGIN
    -- 1. Try pulling college_id directly from JWT context claims
    v_college_id := (NULLIF(current_setting('request.jwt.claims', true), '')::jsonb ->> 'college_id')::uuid;
    IF v_college_id IS NULL THEN
        v_college_id := (NULLIF(current_setting('request.jwt.claims', true), '')::jsonb -> 'user_metadata' ->> 'college_id')::uuid;
    END IF;
    
    -- 2. Fallback: Lookup in public.users table for current auth.uid()
    IF v_college_id IS NULL AND auth.uid() IS NOT NULL THEN
        SELECT college_id INTO v_college_id FROM public.users WHERE id = auth.uid();
    END IF;
    
    RETURN v_college_id;
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- SELECT Policies: Allow users to SELECT rows matching their own college_id
DROP POLICY IF EXISTS "Users can SELECT rows where college_id matches" ON users;
CREATE POLICY "Users can SELECT rows where college_id matches" ON users
    FOR SELECT USING (
        id = auth.uid() OR college_id = public.get_auth_college_id()
    );

DROP POLICY IF EXISTS "Users can SELECT notes where college_id matches" ON notes;
CREATE POLICY "Users can SELECT notes where college_id matches" ON notes
    FOR SELECT USING (
        college_id = public.get_auth_college_id()
    );

DROP POLICY IF EXISTS "Users can SELECT engagement where college_id matches" ON engagement;
CREATE POLICY "Users can SELECT engagement where college_id matches" ON engagement
    FOR SELECT USING (
        college_id = public.get_auth_college_id()
        OR note_id IN (SELECT id FROM notes WHERE college_id = public.get_auth_college_id())
    );

-- 6. INDEXES
-- GIN Index on notes for full-text search across title and subject
CREATE INDEX IF NOT EXISTS idx_notes_fts ON notes USING gin (to_tsvector('english', title || ' ' || subject));

-- Regular (B-tree) indexes on college_id for users, notes, and engagement tables
CREATE INDEX IF NOT EXISTS idx_users_college_id ON users(college_id);
CREATE INDEX IF NOT EXISTS idx_notes_college_id ON notes(college_id);
CREATE INDEX IF NOT EXISTS idx_engagement_college_id ON engagement(college_id);
