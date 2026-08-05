CREATE TYPE activity_type AS ENUM (
    'LIVE',
    'EVENT',
    'GOODS',
    'MEDIA',
    'OTHER'
);

CREATE TYPE goal_type AS ENUM(
    'RESEARCH',
    'JOB_HUNTING',
    'LIFE',
    'HOBBY',
    'OTHER'
);

CREATE TYPE project_period AS ENUM(
    'LONG',
    'MIDDLE',
    'SHORT'
);

CREATE TYPE audit_action AS ENUM(
    'INSERT',
    'UPDATE',
    'DELETE'
);

CREATE TYPE task_status AS ENUM(
    'TODO',
    'IN_PROGRESS',
    'DONE'
);

CREATE TYPE project_status AS ENUM(
    'PLANNING',
    'IN_PROGRESS',
    'BLOCKED',
    'DONE',
    'CANCELLED'
);

CREATE TYPE goal_status AS ENUM(
    'TODO',
    'IN_PROGRESS',
    'BLOCKED',
    'DONE',
    'CANCELLED'
);

