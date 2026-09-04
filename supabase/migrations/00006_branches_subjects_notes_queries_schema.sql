-- Migration 00006: Global Branches, Subjects, Multi-College Notes, Doubt Queries & Email Verification Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. BRANCHES (Global Master List — CSE, ECE, ME, etc.)
CREATE TABLE IF NOT EXISTS public.branches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. SUBJECTS (Tied to branch + year, cross-college)
CREATE TABLE IF NOT EXISTS public.subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    branch_id UUID NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
    year INT NOT NULL CHECK (year BETWEEN 1 AND 4),
    semester INT CHECK (semester BETWEEN 1 AND 8),
    name TEXT NOT NULL,
    code TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    CONSTRAINT uq_branch_year_name UNIQUE (branch_id, year, name)
);

-- 3. EXTEND USERS TABLE (Branch & Current Year Profile Defaults)
ALTER TABLE public.users
    ADD COLUMN IF NOT EXISTS branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS current_year INT CHECK (current_year BETWEEN 1 AND 4);

-- 4. NOTES TABLE (Multi-College Academic PDF Notes & Study Materials)
CREATE TABLE IF NOT EXISTS public.notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    uploader_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    college_id UUID REFERENCES public.colleges(id) ON DELETE SET NULL, -- source attribution
    branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
    year INT NOT NULL CHECK (year BETWEEN 1 AND 4),
    subject_id UUID REFERENCES public.subjects(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    description TEXT,
    file_url TEXT NOT NULL,
    file_type TEXT DEFAULT 'pdf',
    tags TEXT[] DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'rejected')),
    downloads_count INT NOT NULL DEFAULT 0,
    likes_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('english', 
            coalesce(title, '') || ' ' || 
            coalesce(description, '') || ' ' || 
            coalesce(array_to_string(tags, ' '), '')
        )
    ) STORED
);

-- Indexes for Notes
CREATE INDEX IF NOT EXISTS idx_notes_branch_year ON public.notes(branch_id, year);
CREATE INDEX IF NOT EXISTS idx_notes_college_id ON public.notes(college_id);
CREATE INDEX IF NOT EXISTS idx_notes_subject_id ON public.notes(subject_id);
CREATE INDEX IF NOT EXISTS idx_notes_search_vector ON public.notes USING gin(search_vector);
CREATE INDEX IF NOT EXISTS idx_notes_status ON public.notes(status);

-- 5. QUERIES (Doubt & Senior Guidance Posting)
CREATE TABLE IF NOT EXISTS public.queries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE, -- asker
    branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
    year INT NOT NULL CHECK (year BETWEEN 1 AND 4),
    subject_id UUID REFERENCES public.subjects(id) ON DELETE SET NULL,
    note_id UUID REFERENCES public.notes(id) ON DELETE SET NULL, -- optional link to note
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved')),
    upvotes_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_queries_branch_year ON public.queries(branch_id, year);
CREATE INDEX IF NOT EXISTS idx_queries_user_id ON public.queries(user_id);
CREATE INDEX IF NOT EXISTS idx_queries_subject_id ON public.queries(subject_id);

-- 6. QUERY REPLIES (Answers & Explanations from Verified Seniors / Students)
CREATE TABLE IF NOT EXISTS public.query_replies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    query_id UUID NOT NULL REFERENCES public.queries(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE, -- replier
    content TEXT NOT NULL,
    is_accepted BOOLEAN NOT NULL DEFAULT false,
    upvotes_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_query_replies_query_id ON public.query_replies(query_id);
CREATE INDEX IF NOT EXISTS idx_query_replies_user_id ON public.query_replies(user_id);

-- 7. STORAGE BUCKET FOR NOTES (PDFs up to 50MB)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'notes', 
    'notes', 
    true, -- public URLs for approved notes viewing
    52428800, -- 50MB limit
    ARRAY['application/pdf', 'application/x-pdf', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/zip']
)
ON CONFLICT (id) DO UPDATE SET 
    public = true,
    file_size_limit = 52428800,
    allowed_mime_types = ARRAY['application/pdf', 'application/x-pdf', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/zip'];


-- 8. ROW LEVEL SECURITY (RLS) POLICIES

ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.queries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.query_replies ENABLE ROW LEVEL SECURITY;

-- Branches & Subjects: Anyone authenticated or anonymous can view
DROP POLICY IF EXISTS "Anyone can view branches" ON public.branches;
CREATE POLICY "Anyone can view branches" ON public.branches FOR SELECT USING (true);

DROP POLICY IF EXISTS "Anyone can view subjects" ON public.subjects;
CREATE POLICY "Anyone can view subjects" ON public.subjects FOR SELECT USING (true);

-- Helper function to check if current user is approved
CREATE OR REPLACE FUNCTION public.is_user_approved()
RETURNS BOOLEAN AS $$
DECLARE
    v_status TEXT;
BEGIN
    IF auth.uid() IS NULL THEN
        RETURN false;
    END IF;
    SELECT verification_status INTO v_status FROM public.users WHERE id = auth.uid();
    RETURN (v_status = 'approved');
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- Helper function to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_user_admin()
RETURNS BOOLEAN AS $$
DECLARE
    v_role TEXT;
BEGIN
    IF auth.uid() IS NULL THEN
        RETURN false;
    END IF;
    SELECT role INTO v_role FROM public.users WHERE id = auth.uid();
    RETURN (v_role = 'admin');
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

-- NOTES POLICIES (Cross-college for all approved users)
DROP POLICY IF EXISTS "Approved users can SELECT notes" ON public.notes;
CREATE POLICY "Approved users can SELECT notes" ON public.notes
    FOR SELECT 
    USING (
        public.is_user_approved() 
        OR uploader_id = auth.uid() 
        OR public.is_user_admin()
    );

DROP POLICY IF EXISTS "Approved users can INSERT notes" ON public.notes;
CREATE POLICY "Approved users can INSERT notes" ON public.notes
    FOR INSERT 
    WITH CHECK (
        auth.uid() = uploader_id 
        AND (public.is_user_approved() OR public.is_user_admin())
    );

DROP POLICY IF EXISTS "Owner or Admin can UPDATE notes" ON public.notes;
CREATE POLICY "Owner or Admin can UPDATE notes" ON public.notes
    FOR UPDATE 
    USING (auth.uid() = uploader_id OR public.is_user_admin())
    WITH CHECK (auth.uid() = uploader_id OR public.is_user_admin());

DROP POLICY IF EXISTS "Owner or Admin can DELETE notes" ON public.notes;
CREATE POLICY "Owner or Admin can DELETE notes" ON public.notes
    FOR DELETE 
    USING (auth.uid() = uploader_id OR public.is_user_admin());


-- QUERIES POLICIES (Cross-college doubt sharing)
DROP POLICY IF EXISTS "Approved users can SELECT queries" ON public.queries;
CREATE POLICY "Approved users can SELECT queries" ON public.queries
    FOR SELECT 
    USING (
        public.is_user_approved() 
        OR user_id = auth.uid() 
        OR public.is_user_admin()
    );

DROP POLICY IF EXISTS "Approved users can INSERT queries" ON public.queries;
CREATE POLICY "Approved users can INSERT queries" ON public.queries
    FOR INSERT 
    WITH CHECK (
        auth.uid() = user_id 
        AND (public.is_user_approved() OR public.is_user_admin())
    );

DROP POLICY IF EXISTS "Owner or Admin can UPDATE queries" ON public.queries;
CREATE POLICY "Owner or Admin can UPDATE queries" ON public.queries
    FOR UPDATE 
    USING (auth.uid() = user_id OR public.is_user_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_user_admin());

DROP POLICY IF EXISTS "Owner or Admin can DELETE queries" ON public.queries;
CREATE POLICY "Owner or Admin can DELETE queries" ON public.queries
    FOR DELETE 
    USING (auth.uid() = user_id OR public.is_user_admin());


-- QUERY REPLIES POLICIES
DROP POLICY IF EXISTS "Approved users can SELECT query replies" ON public.query_replies;
CREATE POLICY "Approved users can SELECT query replies" ON public.query_replies
    FOR SELECT 
    USING (
        public.is_user_approved() 
        OR user_id = auth.uid() 
        OR public.is_user_admin()
    );

DROP POLICY IF EXISTS "Approved users can INSERT query replies" ON public.query_replies;
CREATE POLICY "Approved users can INSERT query replies" ON public.query_replies
    FOR INSERT 
    WITH CHECK (
        auth.uid() = user_id 
        AND (public.is_user_approved() OR public.is_user_admin())
    );

DROP POLICY IF EXISTS "Owner or Admin can UPDATE query replies" ON public.query_replies;
CREATE POLICY "Owner or Admin can UPDATE query replies" ON public.query_replies
    FOR UPDATE 
    USING (auth.uid() = user_id OR public.is_user_admin())
    WITH CHECK (auth.uid() = user_id OR public.is_user_admin());

DROP POLICY IF EXISTS "Owner or Admin can DELETE query replies" ON public.query_replies;
CREATE POLICY "Owner or Admin can DELETE query replies" ON public.query_replies
    FOR DELETE 
    USING (auth.uid() = user_id OR public.is_user_admin());


-- STORAGE RLS POLICIES FOR 'notes' BUCKET
DROP POLICY IF EXISTS "Approved users can upload notes PDF" ON storage.objects;
CREATE POLICY "Approved users can upload notes PDF" ON storage.objects
    FOR INSERT 
    WITH CHECK (
        bucket_id = 'notes' 
        AND auth.role() = 'authenticated'
        AND (public.is_user_approved() OR public.is_user_admin())
    );

DROP POLICY IF EXISTS "Approved users can read notes PDF" ON storage.objects;
CREATE POLICY "Approved users can read notes PDF" ON storage.objects
    FOR SELECT 
    USING (
        bucket_id = 'notes'
    );


-- 9. SEED MASTER DATA: BRANCHES & POPULAR SUBJECTS
INSERT INTO public.branches (id, name, code)
VALUES
    ('b1000000-0000-0000-0000-000000000001', 'Computer Science & Engineering', 'CSE'),
    ('b1000000-0000-0000-0000-000000000002', 'Electronics & Communication Engineering', 'ECE'),
    ('b1000000-0000-0000-0000-000000000003', 'Mechanical Engineering', 'ME'),
    ('b1000000-0000-0000-0000-000000000004', 'Electrical Engineering', 'EE'),
    ('b1000000-0000-0000-0000-000000000005', 'Information Technology', 'IT'),
    ('b1000000-0000-0000-0000-000000000006', 'Artificial Intelligence & Machine Learning', 'AIML'),
    ('b1000000-0000-0000-0000-000000000007', 'Civil Engineering', 'CIVIL'),
    ('b1000000-0000-0000-0000-000000000008', 'Data Science & Analytics', 'DS')
ON CONFLICT (code) DO NOTHING;

-- Seed Standard Subjects across Years
-- Year 1 (Common Foundation for Engineering)
INSERT INTO public.subjects (branch_id, year, semester, name, code)
VALUES
    ('b1000000-0000-0000-0000-000000000001', 1, 1, 'Engineering Mathematics I', 'MATH101'),
    ('b1000000-0000-0000-0000-000000000001', 1, 1, 'Engineering Physics', 'PHY101'),
    ('b1000000-0000-0000-0000-000000000001', 1, 1, 'Basic Electrical & Electronics', 'BEE101'),
    ('b1000000-0000-0000-0000-000000000001', 1, 2, 'Engineering Mathematics II', 'MATH102'),
    ('b1000000-0000-0000-0000-000000000001', 1, 2, 'Programming for Problem Solving (C)', 'CS102'),

    -- CSE Year 2
    ('b1000000-0000-0000-0000-000000000001', 2, 3, 'Data Structures & Algorithms', 'CS201'),
    ('b1000000-0000-0000-0000-000000000001', 2, 3, 'Discrete Mathematics', 'CS202'),
    ('b1000000-0000-0000-0000-000000000001', 2, 3, 'Digital Logic & Computer Design', 'CS203'),
    ('b1000000-0000-0000-0000-000000000001', 2, 4, 'Operating Systems', 'CS204'),
    ('b1000000-0000-0000-0000-000000000001', 2, 4, 'Object-Oriented Programming (Java/C++)', 'CS205'),
    ('b1000000-0000-0000-0000-000000000001', 2, 4, 'Database Management Systems (DBMS)', 'CS206'),

    -- CSE Year 3
    ('b1000000-0000-0000-0000-000000000001', 3, 5, 'Computer Networks', 'CS301'),
    ('b1000000-0000-0000-0000-000000000001', 3, 5, 'Theory of Computation (Automata)', 'CS302'),
    ('b1000000-0000-0000-0000-000000000001', 3, 5, 'Software Engineering', 'CS303'),
    ('b1000000-0000-0000-0000-000000000001', 3, 6, 'Compiler Design', 'CS304'),
    ('b1000000-0000-0000-0000-000000000001', 3, 6, 'Artificial Intelligence', 'CS305'),
    ('b1000000-0000-0000-0000-000000000001', 3, 6, 'Web Technologies & Cloud Basics', 'CS306'),

    -- CSE Year 4
    ('b1000000-0000-0000-0000-000000000001', 4, 7, 'Cryptography & Network Security', 'CS401'),
    ('b1000000-0000-0000-0000-000000000001', 4, 7, 'Distributed Systems & Cloud Computing', 'CS402'),
    ('b1000000-0000-0000-0000-000000000001', 4, 8, 'Major Project & Capstone', 'CS403'),

    -- ECE Core Subjects
    ('b1000000-0000-0000-0000-000000000002', 2, 3, 'Signals & Systems', 'EC201'),
    ('b1000000-0000-0000-0000-000000000002', 2, 3, 'Electronic Circuits & Devices', 'EC202'),
    ('b1000000-0000-0000-0000-000000000002', 2, 4, 'Analog Communication', 'EC203'),
    ('b1000000-0000-0000-0000-000000000002', 3, 5, 'Digital Signal Processing (DSP)', 'EC301'),
    ('b1000000-0000-0000-0000-000000000002', 3, 6, 'VLSI Design & Embedded Systems', 'EC302'),

    -- ME Core Subjects
    ('b1000000-0000-0000-0000-000000000003', 2, 3, 'Engineering Thermodynamics', 'ME201'),
    ('b1000000-0000-0000-0000-000000000003', 2, 3, 'Strength of Materials', 'ME202'),
    ('b1000000-0000-0000-0000-000000000003', 2, 4, 'Fluid Mechanics & Machinery', 'ME203'),
    ('b1000000-0000-0000-0000-000000000003', 3, 5, 'Heat & Mass Transfer', 'ME301'),
    ('b1000000-0000-0000-0000-000000000003', 3, 6, 'Design of Machine Elements', 'ME302')
ON CONFLICT (branch_id, year, name) DO NOTHING;
