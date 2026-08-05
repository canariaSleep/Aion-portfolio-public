erDiagram
	Goal ||--o{ Project : breakup
	Project ||--o{ Task: breakup
	Project ||--o{ Research: kind
	Idol ||--o{ FavoriteActivity: records
    Group ||--o{ Idol: belong
	User ||--o{ Task: have
	User ||--o{ Goal: have
	User ||--o{ Project: have
    User ||--o{ FavoriteActivity: act

	
	User{
		UUID user_id PK
		string user_name
        timestamp deleted_at
	}
	
	FavoriteActivity{
		UUID favorite_activity_id PK
		string name
		enum ActivityType
		UUID idol_id FK
		date act_date
		string location
        int cost
        string memo
        UUID user_id FK
        TIMESTAMP created_at
		TIMESTAMP updated_at
        timestamp deleted_at
	}
	Idol{
		UUID idol_id PK
		string idol_name
        UUID group_id FK
        timestamp deleted_at
	}
    Group{
        UUID group_id PK
        string group_name
        timestamp deleted_at
    }
	Goal{
		UUID goal_id PK
		string goal_name
		date goal_deadline
        enum goal_type
		bool completed
		UUID  user_id FK
		TIMESTAMP created_at
		TIMESTAMP updated_at
        timestamp deleted_at
	}
	
Project{
	UUID project_id PK
	string project_name
	date project_deadline
	bool completed
	enum ProjectPeriod
	UUID goal_id FK
	TIMESTAMP created_at
	TIMESTAMP updated_at
    timestamp deleted_at
}

Task{
	UUID task_id PK
	string task_name
	date task_deadline
	bool completed
	UUID project_id FK
	string description
	int priority
	TIMESTAMP created_at
	TIMESTAMP updated_at
	UUID user_id FK
    timestamp deleted_at
}

Research{
	UUID research_id PK
	string research_name
	date start_date
	date deadline_date
	string hypothesis
	UUID project_id FK
    TIMESTAMP created_at
	TIMESTAMP updated_at
    timestamp deleted_at
}

AuditLog{
    UUID auditlog_id PK
    string table_name
    UUID record_id
    enum action
    jsonb old_date
    jsonb new_date
    timestamp created_at
}

