-- Row Level Security (RLS) Policies for StudySwap (Phase 1 & Security Architecture)

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE interaction_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
CREATE POLICY "Public profiles are viewable by registered users" ON profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

-- RESOURCES POLICIES
-- Public resources readable by any authenticated user
CREATE POLICY "Public resources readable by everyone" ON resources
    FOR SELECT USING (
        visibility = 'PUBLIC' OR 
        (visibility = 'COLLEGE_ONLY' AND college_id IN (
            SELECT college_id FROM profiles WHERE id = auth.uid()
        )) OR
        author_id = auth.uid()
    );

CREATE POLICY "Users can insert their own resources" ON resources
    FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update their own resources" ON resources
    FOR UPDATE USING (auth.uid() = author_id);

-- QUESTIONS & SENIOR CONNECT POLICIES
CREATE POLICY "View questions from own college or public" ON questions
    FOR SELECT USING (
        college_id IN (SELECT college_id FROM profiles WHERE id = auth.uid()) OR
        status = 'answered'
    );

CREATE POLICY "Students can post questions for their college" ON questions
    FOR INSERT WITH CHECK (
        auth.uid() = author_id AND
        college_id IN (SELECT college_id FROM profiles WHERE id = auth.uid())
    );

-- BOOKMARKS POLICIES
CREATE POLICY "Users view own bookmarks" ON bookmarks
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own bookmarks" ON bookmarks
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own bookmarks" ON bookmarks
    FOR DELETE USING (auth.uid() = user_id);
