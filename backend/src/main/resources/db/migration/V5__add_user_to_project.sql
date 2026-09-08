
ALTER TABLE project ADD COLUMN IF NOT EXISTS user_id UUID;

ALTER TABLE project ADD CONSTRAINT fk_project_user FOREIGN KEY (user_id) REFERENCES users(user_id);