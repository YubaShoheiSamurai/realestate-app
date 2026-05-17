# CLAUDE.md — realestate-app

## プロジェクト概要

不動産物件の検索・管理を行うWebアプリケーション。

---

## Git 運用ルール

### 基本方針
- **コードを変更するたびに、必ずコミットしてGitHubにプッシュすること。**
- 作業単位ごとに小さくコミットし、変更の意図が明確になるメッセージを書く。
- `main` ブランチへの直接プッシュは禁止。変更はfeatureブランチで行い、Pull Requestを経由してマージする。

### ブランチ命名規則
```
feature/<機能名>     # 新機能
fix/<バグ内容>       # バグ修正
refactor/<対象>      # リファクタリング
docs/<対象>          # ドキュメント
```

### コミットメッセージ規則
```
<type>: <変更内容の要約（日本語可）>

例:
feat: 物件一覧ページを追加
fix: 検索フィルターが空のときエラーになる問題を修正
refactor: 物件カードコンポーネントを分割
```

### プッシュフロー
1. コードを変更する
2. `git add <変更ファイル>` でステージング（`git add .` は使わない）
3. `git commit -m "<メッセージ>"` でコミット
4. `git push origin <ブランチ名>` でGitHubにプッシュ

---

## コーディング規則

- コメントは「なぜそうしたか」が非自明な場合のみ記述する。コードの動作説明は書かない。
- 不要な抽象化・早期の汎化はしない。3箇所以上で繰り返された時点で初めてまとめる。
- セキュリティ: ユーザー入力は必ずバリデーションする。SQLインジェクション・XSSに注意する。
- エラーハンドリングは外部API・ユーザー入力の境界にのみ設ける。内部コードには不要。

---

## 技術スタック

| カテゴリ | 採用技術 |
|---|---|
| フロントエンド | React 18 + Vite 6 |
| 認証・DB | Supabase |
| ルーティング | React Router v6 |

---

## 開発コマンド

```bash
npm run dev      # 開発サーバー起動（http://localhost:5173）
npm run build    # プロダクションビルド
npm run preview  # ビルド結果をローカルでプレビュー
```

---

## 環境変数

`.env` ファイルを作成し、以下の変数を設定する（`.env.example` を参照）。

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

`.env` は `.gitignore` に含まれているためコミットしないこと。

---

## ディレクトリ構成

```
realestate-app/
├── src/
│   ├── components/
│   │   ├── PrivateRoute.jsx   # 認証ガード
│   │   └── PropertyCard.jsx   # 物件カード
│   ├── pages/
│   │   ├── LoginPage.jsx      # ログイン画面
│   │   ├── RegisterPage.jsx   # 会員登録画面
│   │   └── PropertiesPage.jsx # 物件一覧画面
│   ├── App.jsx                # ルーティング定義
│   ├── main.jsx               # エントリーポイント
│   ├── supabaseClient.js      # Supabaseクライアント初期化
│   └── index.css              # グローバルスタイル
├── .env                       # 環境変数（gitignore済み）
├── .env.example               # 環境変数のテンプレート
└── index.html
```
