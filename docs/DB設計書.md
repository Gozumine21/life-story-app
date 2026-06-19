# DB設計書

## 1. テーブル一覧
- users
- profiles
- life_events
- story_views
- favorites

## 2. テーブル定義
### 2.1 users
- id: UUID, PK
- email: VARCHAR, UNIQUE
- password_hash: VARCHAR
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

### 2.2 profiles
- id: UUID, PK
- user_id: UUID, FK -> users.id
- display_name: VARCHAR
- birthdate: DATE
- gender: VARCHAR
- occupation: VARCHAR
- interests: TEXT
- bio: TEXT
- is_public: BOOLEAN
- is_anonymous: BOOLEAN
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

### 2.3 life_events
- id: UUID, PK
- profile_id: UUID, FK -> profiles.id
- title: VARCHAR
- description: TEXT
- category: VARCHAR
- start_date: DATE
- end_date: DATE
- emotion_score: INTEGER
- emotion_label: VARCHAR
- location: VARCHAR
- created_at: TIMESTAMP
- updated_at: TIMESTAMP

### 2.4 story_views
- id: UUID, PK
- viewer_id: UUID, FK -> users.id
- profile_id: UUID, FK -> profiles.id
- viewed_at: TIMESTAMP

### 2.5 favorites
- id: UUID, PK
- user_id: UUID, FK -> users.id
- profile_id: UUID, FK -> profiles.id
- created_at: TIMESTAMP

## 3. リレーション
- users 1:N profiles
- profiles 1:N life_events
- users 1:N story_views
- users 1:N favorites

## 4. インデックス
- users.email
- profiles.user_id
- life_events.profile_id
- favorites.user_id

## 5. ER図（テキスト）
users --< profiles --< life_events
users --< story_views >-- profiles
users --< favorites >-- profiles
