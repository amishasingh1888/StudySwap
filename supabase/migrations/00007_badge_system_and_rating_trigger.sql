-- Migration 00007: Replace voucher/reward system with automated badge system & ratings trigger

-- ============================================================================
-- 1. DROP OBSOLETE VOUCHER & REWARD ARTIFACTS
-- ============================================================================
DROP TABLE IF EXISTS public.user_vouchers CASCADE;
DROP TABLE IF EXISTS public.voucher_codes CASCADE;
DROP TABLE IF EXISTS public.vouchers CASCADE;
DROP TABLE IF EXISTS public.reward_tiers CASCADE;
DROP TABLE IF EXISTS public.reward_redemptions CASCADE;
DROP TABLE IF EXISTS public.rewards CASCADE;

ALTER TABLE public.users 
    DROP COLUMN IF EXISTS reward_points CASCADE;

-- Drop previous user_badges if it existed from earlier schema to ensure clean structure
DROP TABLE IF EXISTS public.user_badges CASCADE;
DROP TABLE IF EXISTS public.badges CASCADE;


-- ============================================================================
-- 2. ENSURE STATS COLUMNS EXIST ON NOTES & USERS
-- ============================================================================
ALTER TABLE public.notes
    ADD COLUMN IF NOT EXISTS avg_rating NUMERIC(3,2) DEFAULT 0.0,
    ADD COLUMN IF NOT EXISTS review_count INT DEFAULT 0,
    ADD COLUMN IF NOT EXISTS downloads_count INT DEFAULT 0;

ALTER TABLE public.users
    ADD COLUMN IF NOT EXISTS avg_rating NUMERIC(3,2) DEFAULT 0.0,
    ADD COLUMN IF NOT EXISTS total_downloads INT DEFAULT 0;


-- ============================================================================
-- 3. CREATE NOTE_REVIEWS TABLE (If not already present)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.note_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    note_id UUID NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    rating NUMERIC(2,1) NOT NULL CHECK (rating >= 1.0 AND rating <= 5.0),
    review_text TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    CONSTRAINT uq_note_user_review UNIQUE (note_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_note_reviews_note_id ON public.note_reviews(note_id);
CREATE INDEX IF NOT EXISTS idx_note_reviews_user_id ON public.note_reviews(user_id);


-- ============================================================================
-- 4. CREATE BADGES TABLE & SEED INITIAL BADGES
-- ============================================================================
CREATE TABLE public.badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    icon_url TEXT,
    min_avg_rating NUMERIC(2,1),
    min_review_count INT,
    min_downloads INT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Seed Required Badges
INSERT INTO public.badges (name, description, icon_url, min_avg_rating, min_review_count, min_downloads)
VALUES
    (
        'Rising Star',
        'Achieved an average rating of 4.0 or higher across at least 5 reviews.',
        'https://api.iconify.design/lucide:sparkles.svg',
        4.0,
        5,
        NULL
    ),
    (
        'Top Contributor',
        'Demonstrated consistent academic excellence with a 4.5+ average rating across 15+ reviews.',
        'https://api.iconify.design/lucide:award.svg',
        4.5,
        15,
        NULL
    ),
    (
        'Most Downloaded',
        'Created widely popular study resources reaching 100+ total downloads across all uploaded notes.',
        'https://api.iconify.design/lucide:download-cloud.svg',
        NULL,
        NULL,
        100
    )
ON CONFLICT (name) DO UPDATE SET
    description = EXCLUDED.description,
    min_avg_rating = EXCLUDED.min_avg_rating,
    min_review_count = EXCLUDED.min_review_count,
    min_downloads = EXCLUDED.min_downloads;


-- ============================================================================
-- 5. CREATE USER_BADGES TABLE
-- ============================================================================
CREATE TABLE public.user_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    badge_id UUID NOT NULL REFERENCES public.badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMPTZ DEFAULT now(),
    CONSTRAINT uq_user_badge UNIQUE (user_id, badge_id)
);

CREATE INDEX IF NOT EXISTS idx_user_badges_user_id ON public.user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_badge_id ON public.user_badges(badge_id);


-- ============================================================================
-- 6. RECALCULATION & BADGE AWARDING TRIGGER FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION public.recalc_note_and_user_ratings()
RETURNS TRIGGER AS $$
DECLARE
    v_affected_note_id UUID;
    v_uploader_id UUID;
    v_note_avg_rating NUMERIC(3,2);
    v_note_review_count INT;
    v_uploader_avg_rating NUMERIC(3,2);
    v_uploader_total_reviews INT;
    v_uploader_total_downloads INT;
    v_badge RECORD;
    v_qualifies BOOLEAN;
BEGIN
    -- Determine the affected note_id (NEW for INSERT/UPDATE, OLD for DELETE)
    IF (TG_OP = 'DELETE') THEN
        v_affected_note_id := OLD.note_id;
    ELSE
        v_affected_note_id := NEW.note_id;
    END IF;

    -- 1. Recalculate the affected note's avg_rating and review_count from note_reviews
    SELECT 
        COALESCE(ROUND(AVG(rating)::numeric, 2), 0.0),
        COUNT(id)
    INTO 
        v_note_avg_rating,
        v_note_review_count
    FROM public.note_reviews
    WHERE note_id = v_affected_note_id;

    UPDATE public.notes
    SET 
        avg_rating = v_note_avg_rating,
        review_count = v_note_review_count
    WHERE id = v_affected_note_id
    RETURNING uploader_id INTO v_uploader_id;

    -- If uploader is found, recalculate uploader's overall stats across all their uploaded notes
    IF v_uploader_id IS NOT NULL THEN
        -- Calculate weighted average rating across all reviews of uploader's notes
        SELECT 
            COALESCE(ROUND(AVG(nr.rating)::numeric, 2), 0.0),
            COUNT(nr.id)
        INTO 
            v_uploader_avg_rating,
            v_uploader_total_reviews
        FROM public.notes n
        JOIN public.note_reviews nr ON nr.note_id = n.id
        WHERE n.uploader_id = v_uploader_id;

        -- Sum of downloads across all uploader's notes
        SELECT 
            COALESCE(SUM(downloads_count), 0)
        INTO 
            v_uploader_total_downloads
        FROM public.notes
        WHERE uploader_id = v_uploader_id;

        -- 2. Update the uploader's user profile stats
        UPDATE public.users
        SET 
            avg_rating = v_uploader_avg_rating,
            total_downloads = v_uploader_total_downloads
        WHERE id = v_uploader_id;

        -- 3. Loop through all badges and award any qualifying badges not yet earned
        FOR v_badge IN SELECT * FROM public.badges LOOP
            v_qualifies := true;

            -- Check min_avg_rating criteria
            IF v_badge.min_avg_rating IS NOT NULL THEN
                IF v_uploader_avg_rating < v_badge.min_avg_rating THEN
                    v_qualifies := false;
                END IF;
            END IF;

            -- Check min_review_count criteria
            IF v_badge.min_review_count IS NOT NULL THEN
                IF v_uploader_total_reviews < v_badge.min_review_count THEN
                    v_qualifies := false;
                END IF;
            END IF;

            -- Check min_downloads criteria
            IF v_badge.min_downloads IS NOT NULL THEN
                IF v_uploader_total_downloads < v_badge.min_downloads THEN
                    v_qualifies := false;
                END IF;
            END IF;

            -- If all defined criteria are satisfied, insert badge if not already earned
            IF v_qualifies THEN
                INSERT INTO public.user_badges (user_id, badge_id, earned_at)
                VALUES (v_uploader_id, v_badge.id, now())
                ON CONFLICT (user_id, badge_id) DO NOTHING;
            END IF;
        END LOOP;
    END IF;

    IF (TG_OP = 'DELETE') THEN
        RETURN OLD;
    ELSE
        RETURN NEW;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach trigger to note_reviews table
DROP TRIGGER IF EXISTS trg_recalc_note_and_user_ratings ON public.note_reviews;
CREATE TRIGGER trg_recalc_note_and_user_ratings
    AFTER INSERT OR UPDATE OR DELETE ON public.note_reviews
    FOR EACH ROW
    EXECUTE FUNCTION public.recalc_note_and_user_ratings();


-- ============================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.note_reviews ENABLE ROW LEVEL SECURITY;

-- BADGES POLICIES:
-- SELECT: any authenticated user
DROP POLICY IF EXISTS "Authenticated users can view badges" ON public.badges;
CREATE POLICY "Authenticated users can view badges" ON public.badges
    FOR SELECT
    USING (auth.role() = 'authenticated' OR auth.role() = 'anon');

-- INSERT / UPDATE / DELETE: Admins only
DROP POLICY IF EXISTS "Admins can manage badges" ON public.badges;
CREATE POLICY "Admins can manage badges" ON public.badges
    FOR ALL
    USING (
        EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
    )
    WITH CHECK (
        EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
    );

-- USER_BADGES POLICIES:
-- SELECT: any authenticated user (so badges show on profiles)
DROP POLICY IF EXISTS "Anyone can view user badges" ON public.user_badges;
CREATE POLICY "Anyone can view user badges" ON public.user_badges
    FOR SELECT
    USING (true);

-- No INSERT/UPDATE/DELETE policy for regular users on user_badges;
-- the trigger runs with SECURITY DEFINER and manages badge awards safely.
DROP POLICY IF EXISTS "Admins can manage user badges" ON public.user_badges;
CREATE POLICY "Admins can manage user badges" ON public.user_badges
    FOR ALL
    USING (
        EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
    );

-- NOTE_REVIEWS POLICIES:
DROP POLICY IF EXISTS "Anyone can view note reviews" ON public.note_reviews;
CREATE POLICY "Anyone can view note reviews" ON public.note_reviews
    FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Approved users can write note reviews" ON public.note_reviews;
CREATE POLICY "Approved users can write note reviews" ON public.note_reviews
    FOR INSERT
    WITH CHECK (
        auth.uid() = user_id
        AND (
            EXISTS (
                SELECT 1 FROM public.users 
                WHERE id = auth.uid() AND (verification_status = 'approved' OR role = 'admin')
            )
        )
    );

DROP POLICY IF EXISTS "Users can update own note review" ON public.note_reviews;
CREATE POLICY "Users can update own note review" ON public.note_reviews
    FOR UPDATE
    USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'))
    WITH CHECK (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'));

DROP POLICY IF EXISTS "Users can delete own note review" ON public.note_reviews;
CREATE POLICY "Users can delete own note review" ON public.note_reviews
    FOR DELETE
    USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'));
