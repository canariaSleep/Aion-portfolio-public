# Aion - Personal Life Management System

目標・プロジェクト・タスク・スケジュール・活動記録を一元管理する個人向けライフマネジメントアプリケーションです。

## 主な機能

- **Dashboard**：タスク・目標・進捗の概要表示
- **Calendar**：目標、プロジェクト、タスクの期限や予定の表示
- **Goals**：目標・プロジェクト・タスクの階層管理
- **Projects**：プロジェクトの登録・管理
- **Tasks**：タスクの登録、期限・優先度の管理
- **Idols**：人物・グループ情報の管理
- **Activities**：ライブ・イベントなどの活動記録、費用管理

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | Next.js 16.5.3, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Backend | Java 21, Spring Boot 4.0.7 |
| Database | PostgreSQL 16 |
| ORM | Spring Data JPA / Hibernate |
| Migration | Flyway |
| Build | Gradle, npm |
| Container | Docker Compose |

## Architecture

```text
Browser
  |
Next.js / React / TypeScript
  |
REST API
  |
Spring Boot
  |
Spring Data JPA / Hibernate
  |
PostgreSQL
