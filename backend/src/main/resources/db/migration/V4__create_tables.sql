ALTER TABLE idol
DROP COLUMN group_id;

CREATE TABLE idol_group_membership (
    membership_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    idol_id UUID NOT NULL REFERENCES idol(idol_id),
    group_id UUID NOT NULL REFERENCES groups(group_id),
    joined_at DATE,
    left_at DATE
);