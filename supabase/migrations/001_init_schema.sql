-- =====================================================
-- Pool Villa Trip Planner — Full Database Migration
-- Supabase PostgreSQL
-- Version: 1.0.0
-- =====================================================

-- =====================================================
-- SECTION 1: Enable extensions
-- =====================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- SECTION 2: Helper function — Generate invite code
-- =====================================================
CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS text AS $$
DECLARE
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code  text := '';
  i     int;
BEGIN
  FOR i IN 1..8 LOOP
    code := code || substr(chars, floor(random() * length(chars) + 1)::int, 1);
  END LOOP;
  RETURN code;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- SECTION 3: TABLES
-- =====================================================

-- 3.1 trips
CREATE TABLE IF NOT EXISTS trips (
  id           uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  title        text        NOT NULL,
  date         text,
  location     text,
  target_date  timestamptz,
  stay_nights  int         NOT NULL DEFAULT 1,
  invite_code  text        UNIQUE NOT NULL DEFAULT generate_invite_code(),
  host_id      uuid        REFERENCES auth.users ON DELETE SET NULL,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

COMMENT ON COLUMN trips.invite_code  IS 'Unique 8-char code for inviting friends, e.g. VILLA26X';
COMMENT ON COLUMN trips.host_id      IS 'User who created this trip (admin)';

-- 3.2 members (RSVP + profile per trip)
CREATE TABLE IF NOT EXISTS members (
  id               uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id          uuid        NOT NULL REFERENCES trips ON DELETE CASCADE,
  user_id          uuid        NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  display_name     text        NOT NULL,
  avatar_url       text,
  status           text        NOT NULL DEFAULT 'deciding'
                                CONSTRAINT valid_status CHECK (status IN ('confirmed','deciding','declined')),
  is_host          boolean     NOT NULL DEFAULT false,
  joined_via_code  text,
  paid_amount      int         NOT NULL DEFAULT 0,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE (trip_id, user_id)
);

COMMENT ON COLUMN members.joined_via_code IS 'invite_code used when joining';
COMMENT ON COLUMN members.is_host         IS 'true = trip creator / admin';

-- 3.3 villas
CREATE TABLE IF NOT EXISTS villas (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id         uuid        NOT NULL REFERENCES trips ON DELETE CASCADE,
  name            text        NOT NULL,
  location        text,
  price_per_night int         NOT NULL DEFAULT 0,
  max_guests      int,
  bedrooms        int,
  bathrooms       int,
  image           text,
  images          text[]      DEFAULT '{}',
  amenities       text[]      DEFAULT '{}',
  description     text,
  booking_url     text,
  proposed_by     uuid        REFERENCES auth.users ON DELETE SET NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

COMMENT ON COLUMN villas.proposed_by IS 'member who submitted this villa';

-- 3.4 votes (1 user = 1 vote per villa)
CREATE TABLE IF NOT EXISTS votes (
  id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  villa_id   uuid        NOT NULL REFERENCES villas ON DELETE CASCADE,
  user_id    uuid        NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (villa_id, user_id)
);

COMMENT ON TABLE votes IS 'UNIQUE(villa_id, user_id) enforces 1 vote per person per villa';

-- =====================================================
-- SECTION 4: updated_at auto-trigger
-- =====================================================
CREATE OR REPLACE FUNCTION touch_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_trips_updated_at
  BEFORE UPDATE ON trips
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TRIGGER trg_members_updated_at
  BEFORE UPDATE ON members
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TRIGGER trg_villas_updated_at
  BEFORE UPDATE ON villas
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- =====================================================
-- SECTION 5: INDEXES
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_trips_invite_code   ON trips   (invite_code);
CREATE INDEX IF NOT EXISTS idx_members_trip_id     ON members (trip_id);
CREATE INDEX IF NOT EXISTS idx_members_user_id     ON members (user_id);
CREATE INDEX IF NOT EXISTS idx_villas_trip_id      ON villas  (trip_id);
CREATE INDEX IF NOT EXISTS idx_votes_villa_id      ON votes   (villa_id);
CREATE INDEX IF NOT EXISTS idx_votes_user_id       ON votes   (user_id);

-- =====================================================
-- SECTION 6: ROW LEVEL SECURITY (RLS)
-- =====================================================
ALTER TABLE trips   ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE villas  ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes   ENABLE ROW LEVEL SECURITY;

-- ── trips ──────────────────────────────────────────

-- ทุกคนดู preview ทริปจาก invite_code ได้ (ก่อน login)
CREATE POLICY "trips: public preview via invite_code"
  ON trips FOR SELECT
  USING (true);

-- เฉพาะ authenticated สร้างทริปได้
CREATE POLICY "trips: authenticated can create"
  ON trips FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL AND auth.uid() = host_id);

-- เฉพาะ host แก้ไขทริปได้
CREATE POLICY "trips: host can update"
  ON trips FOR UPDATE
  USING (auth.uid() = host_id);

-- เฉพาะ host ลบทริปได้
CREATE POLICY "trips: host can delete"
  ON trips FOR DELETE
  USING (auth.uid() = host_id);

-- ── members ────────────────────────────────────────

-- member ของ trip เท่านั้นอ่านรายชื่อสมาชิกได้
CREATE POLICY "members: trip members can read"
  ON members FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.trip_id = members.trip_id
        AND m.user_id = auth.uid()
    )
  );

-- เข้าร่วมทริปได้ถ้ามี invite_code ถูกต้อง (ตรวจผ่าน API)
CREATE POLICY "members: authenticated can join"
  ON members FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- แก้ไขข้อมูลตัวเองได้
CREATE POLICY "members: update own record"
  ON members FOR UPDATE
  USING (auth.uid() = user_id);

-- ── villas ─────────────────────────────────────────

-- member ของ trip อ่านรายการวิลล่าได้
CREATE POLICY "villas: trip members can read"
  ON villas FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.trip_id = villas.trip_id
        AND m.user_id = auth.uid()
    )
  );

-- member เพิ่มวิลล่าได้
CREATE POLICY "villas: members can propose"
  ON villas FOR INSERT
  WITH CHECK (
    auth.uid() IS NOT NULL AND
    auth.uid() = proposed_by AND
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.trip_id = villas.trip_id
        AND m.user_id = auth.uid()
    )
  );

-- ── votes ──────────────────────────────────────────

-- member ของ trip อ่านโหวตได้
CREATE POLICY "votes: trip members can read"
  ON votes FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM villas v
      JOIN members m ON m.trip_id = v.trip_id
      WHERE v.id = votes.villa_id
        AND m.user_id = auth.uid()
    )
  );

-- member โหวตได้ (UNIQUE constraint ป้องกันซ้ำ)
CREATE POLICY "votes: members can vote"
  ON votes FOR INSERT
  WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (
      SELECT 1 FROM villas v
      JOIN members m ON m.trip_id = v.trip_id
      WHERE v.id = votes.villa_id
        AND m.user_id = auth.uid()
    )
  );

-- ยกเลิกโหวตได้เฉพาะของตัวเอง
CREATE POLICY "votes: members can unvote own"
  ON votes FOR DELETE
  USING (auth.uid() = user_id);

-- =====================================================
-- SECTION 7: CONVENIENCE VIEW
-- =====================================================

-- รวม vote count เข้ากับ villa (สะดวก query ฝั่ง client)
CREATE OR REPLACE VIEW villas_with_votes AS
SELECT
  v.*,
  COALESCE(
    json_agg(
      json_build_object('user_id', vo.user_id)
    ) FILTER (WHERE vo.id IS NOT NULL),
    '[]'
  ) AS votes
FROM villas v
LEFT JOIN votes vo ON vo.villa_id = v.id
GROUP BY v.id;

-- =====================================================
-- SECTION 8: SEED DATA (ทริปตัวอย่าง สำหรับ dev)
-- =====================================================
-- หมายเหตุ: รันหลังจาก Login ด้วย Supabase Auth แล้ว
-- แทน <YOUR_USER_ID> ด้วย uuid จาก auth.users

-- INSERT INTO trips (title, date, location, target_date, stay_nights, invite_code, host_id)
-- VALUES (
--   '🎉 ทริปพูลวิลล่า ชิลๆ กับแก๊งเพื่อน',
--   '12 - 13 กันยายน 2026',
--   'นครนายก ⛰️',
--   '2026-09-12T14:00:00+07:00',
--   1,
--   'VILLA26X',  -- หรือปล่อยให้ generate_invite_code() สร้างเอง
--   '<YOUR_USER_ID>'
-- );
