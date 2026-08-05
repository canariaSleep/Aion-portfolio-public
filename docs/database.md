
| Column | Type | PK | FK | NULL | Default | Description |
|--------|------|----|----|------|---------|-------------|

# User

| user_id | UUID | ○ | | × |gen_random_uuid()  | ユーザID |
| user_name | TEXT | | | × | | ユーザ名 |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |

# Group
| group_id | UUID | ○ | | × |gen_random_uuid()  | グループID |
| group_name | TEXT | | | × | | グループ名 |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |

# Idol
| idol_id | UUID | ○ | | × | gen_random_uuid() | アイドルID |
| idol_name | TEXT | | | × | | アイドル名 |
| group_id | UUID | | ○ | × |  | グループID |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |

# Goal
| goal_id | UUID | ○ | | × | gen_random_uuid() | ゴールID |
| goal_name | TEXT | | | × | | ゴール名 |
| goal_type | ENUM | | | ○ | | ゴールタイプ |
| goal_deadline | DATE | | | ○ | | 締切 |
| completed | BOOLEAN | | | × | FALSE | 完了フラグ |
| user_id | UUID |  | ○ | × || ユーザID |
| created_at | TIMESTAMP | | | × | NOW() | 作成日時 |
| updated_at | TIMESTAMP | | | × | NOW() | 更新日時 |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |


# FavoriteActivity

| favorite_activity_id | UUID | ○ | | × | gen_random_uuid()| 推し活ID |
| name | TEXT | | | × | | 推し活名 |
| activity_type | ENUM | | | × | | 種類 |
| idol_id | UUID | | ○ | × | | アイドルID |
| act_date | DATE | | | × | | 活動日 |
| location | TEXT | | | ○ | | 場所 |
| cost | INTEGER | | | × | 0 | コスト |
| memo | TEXT | | | ○|  | メモ |
| user_id | UUID |  | ○ | × | | ユーザID |
| created_at | TIMESTAMP | | | × | NOW() | 作成日時 |
| updated_at | TIMESTAMP | | | × | NOW() | 更新日時 |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |

# Task
| task_id | UUID | ○ | | × |gen_random_uuid()  | タスクID |
| task_name | TEXT | | | × | | タスク名 |
| description | TEXT | | | ○ | | 詳細 |
| priority | INTEGER | | | × | 0 | 優先度 |
| task_deadline | DATE | | | ○ | | 締切 |
| completed | BOOLEAN | | | × | FALSE | 完了フラグ |
| project_id | UUID | | ○ | × | | プロジェクトID |
| user_id | UUID | | ○ | × | | 所有者 |
| created_at | TIMESTAMP | | | × | NOW() | 作成日時 |
| updated_at | TIMESTAMP | | | × | NOW() | 更新日時 |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |

# Project
| project_id | UUID | ○ | | × |gen_random_uuid()  | プロジェクトID |
| project_name | TEXT | | | × | | プロジェクト名 |
| project_deadline | DATE | | | ○ | | 締切 |
| completed | BOOLEAN | | | × | FALSE | 完了フラグ |
| project_period | ENUM | | | ○ | | プロジェクトタイプ |
| goal_id | UUID | | ○ | × | | ゴールID |
| created_at | TIMESTAMP | | | × | NOW() | 作成日時 |
| updated_at | TIMESTAMP | | | × | NOW() | 更新日時 |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |

# Research
| research_id | UUID | ○ | | × | gen_random_uuid() | 研究ID |
| research_name | TEXT | | | × | | 研究名 |
| start_date | DATE | | | × |  | 開始日 |
| deadline_date | DATE | | | × | | 締切日 |
| hypothesis | TEXT | | | ○ | | 仮説 |
| project_id | UUID | | ○ | × || プロジェクトID |
| created_at | TIMESTAMP | | | × | NOW() | 作成日時 |
| updated_at | TIMESTAMP | | | × | NOW() | 更新日時 |
| deleted_at | TIMESTAMP | | | ○ | | 削除日時 |

## AuditLog
| auditlog_id | UUID | ○ | | × | gen_random_uuid() | 監査ID |
| table_name | TEXT | | | × | | 対象テーブル |
| record_id | UUID |  | | × |  | 記録ID |
| action | ENUM | | | × | | 操作種類 |
| old_data | JSONB | | |○ |  | 変更前データ |
| new_data | JSONB | | | ○ |  | 変更後データ |
| auditlog_at | TIMESTAMP | | | × | NOW() | 記録日時 |


## ActivityType

| Value | Description |
|-|-|
| LIVE | ライブ |
| EVENT | イベント |
| GOODS | グッズ購入 |
| MEDIA | メディア視聴 |
| OTHER | その他 |

## GoalType

| Value | Description |
|-|-|
| RESEARCH | 研究 |
| JOB_HUNTING | 就活 |
| LIFE | 人生 |
| HOBBY | 趣味 |
| OTHER | その他 |

## ProjectPeriod

| Value | Description |
|-|-|
| LONG | 長期 |
| MIDDLE | 中期 |
| SHORT | 短期 |

## AuditAction

| Value | Description |
|-|-|
| INSERT | 新規作成 |
| UPDATE | 更新 |
| DELETE | 論理削除 |

# Relationship

| Parent | Child | Cardinality |
|-|-|-|
| User | Goal | 1:N |
| Goal | Project | 1:N |
| Project | Task | 1:N |
| Project | Research | 1:N |
| Group | Idol | 1:N |
| Idol | FavoriteActivity | 1:N |
| User | FavoriteActivity | 1:N |

# Constraints

| Table | Constraint |
|--------|------------|
| FavoriteActivity | cost >= 0 |
| Task | priority BETWEEN 0 AND 5 |
| User | user_name <> '' |
| Goal | goal_deadline >= created_at |
| Project | project_deadline >= created_at |
| Research | deadline_date >= start_date |
	









