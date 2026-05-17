-- =============================================
-- 不動産管理アプリ データベーススキーマ
-- =============================================
-- Supabase の SQL Editor に貼り付けて実行してください

-- ---------------------------------------------
-- 物件テーブルの作成
-- ---------------------------------------------
create table if not exists properties (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references auth.users(id) on delete cascade,
  name        text        not null,
  rent        integer     not null check (rent > 0),
  area        text        not null,
  layout      text        not null,
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------
-- Row Level Security (RLS) の有効化
-- 有効にすると、ポリシーがないかぎり全行が非公開になる
-- ---------------------------------------------
alter table properties enable row level security;

-- ---------------------------------------------
-- RLS ポリシー: 自分の物件のみ操作可能
-- ---------------------------------------------

-- SELECT: 自分が登録した物件のみ閲覧できる
create policy "自分の物件のみ閲覧可能"
  on properties for select
  using (auth.uid() = user_id);

-- INSERT: user_id が自分のUIDと一致する行のみ挿入できる
create policy "自分の物件のみ登録可能"
  on properties for insert
  with check (auth.uid() = user_id);

-- UPDATE: 自分が登録した物件のみ更新できる
create policy "自分の物件のみ更新可能"
  on properties for update
  using (auth.uid() = user_id);

-- DELETE: 自分が登録した物件のみ削除できる
create policy "自分の物件のみ削除可能"
  on properties for delete
  using (auth.uid() = user_id);

-- ---------------------------------------------
-- ロールへの権限付与
-- SQL Editor でテーブルを作成した場合は明示的に grant が必要
-- RLS ポリシーが行レベルの絞り込みを行い、grant はテーブルへのアクセス自体を許可する
-- ---------------------------------------------
grant select, insert, update, delete on table properties to authenticated;
