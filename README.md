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

```

## 5. 実装上の工夫

### 目標・プロジェクト・タスクの階層管理

目標を起点として、関連するプロジェクトやタスクを紐づけて管理できる構造を実装しました。大きな目標を具体的な作業単位に分解し、進捗を追跡できるようにしています。

### フロントエンドとバックエンドの分離

Next.jsによる画面表示とSpring BootによるAPI・業務処理を分離し、REST APIを通じてデータを連携する構成にしました。

### データベース設計とマイグレーション

Spring Data JPA / Hibernateを用いたデータアクセスと、Flywayによるデータベースマイグレーションを導入しています。データ構造の変更を管理しやすい構成を目指しました。

### 複数機能を横断した情報管理

目標・プロジェクト・タスク・スケジュール・活動記録をそれぞれ独立した機能として実装しながら、カレンダーなどで横断的に確認できるようにしています。

## 6. ディレクトリ構成

```text
Aion/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── build.gradle
│
├── frontend/
│   ├── src/
│   │   └── app/
│   ├── public/
│   └── package.json
│
├── docker-compose.yml
├── .env.example
└── README.md
```

- `backend/`：Spring Bootによるバックエンド
- `frontend/`：Next.jsによるフロントエンド
- `docker-compose.yml`：データベースなどのコンテナ設定
- `.env.example`：環境変数の設定例

## 7. ローカルでの起動方法

### 必要な環境

- Java 21
- Node.js、npm
- Docker Desktop
- Git

### 1. リポジトリの取得

```bash
git clone https://github.com/canariaSleep/Aion-portfolio-public.git
cd Aion-portfolio-public
```

### 2. 環境変数の設定

プロジェクト直下に `.env` ファイルを作成し、以下を設定します。

```env
POSTGRES_DB=aion
POSTGRES_USER=aion
POSTGRES_PASSWORD=change_me
POSTGRES_PORT=5433
```

実際の利用時には、安全なパスワードを設定してください。

### 3. データベースの起動

```bash
docker compose up -d
```

### 4. バックエンドの起動

```powershell
cd backend
.\gradlew.bat bootRun
```

### 5. フロントエンドの起動

別のターミナルを開き、以下を実行します。

```powershell
cd frontend
npm install
```

`frontend/.env.local` を作成し、APIの接続先を設定します。

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

その後、フロントエンドを起動します。

```powershell
npm run dev
```

## 8. 現在の実装状況と課題

本プロジェクトは現在も開発を継続しています。

今後の改善課題として、以下を想定しています。

- ユーザー認証・認可機能の実装
- ユーザーごとのデータ管理のさらなる整理
- グループ情報の編集・削除APIの追加
- 自動テストの拡充
- 新規データベース環境でのマイグレーションとEntityの整合性確認
- 進捗計算・可視化機能の改善

現状では一部の画面でユーザーIDを固定値として扱っており、複数ユーザーでの本格的な運用には対応していません。

## 9. 今後の展望

今後は、データの整合性やセキュリティ、操作性、保守性をさらに改善し、日常生活に関する情報をより包括的に管理できるアプリケーションへと発展させていく予定です。
