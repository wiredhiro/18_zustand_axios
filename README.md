# Zustand + Axios データ表示アプリ

React + TypeScript で構築された、Zustand による状態管理と Axios による API 通信のサンプルアプリケーションです。

## 技術スタック

- **React** 18.3.1
- **TypeScript** 4.9.5
- **Zustand** 5.0.1 - 軽量な状態管理ライブラリ
- **Axios** 1.7.7 - HTTP クライアント

## 機能

- JSONPlaceholder API からデータを取得して表示
- Zustand によるグローバルな状態管理（データ、ローディング状態、エラー）
- Axios インスタンスによる API 通信の共通設定

## プロジェクト構成

```
src/
├── App.tsx            # メインアプリコンポーネント
├── DataComponent.tsx  # データ表示コンポーネント
├── useStore.ts        # Zustand ストア定義
└── axiosInstance.ts   # Axios インスタンス設定
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm start
```

ブラウザで http://localhost:3000 を開いてアプリを確認できます。

## 利用可能なスクリプト

| コマンド | 説明 |
|---------|------|
| `npm start` | 開発サーバーを起動 |
| `npm test` | テストを実行 |
| `npm run build` | 本番用ビルドを作成 |

## 使用 API

[JSONPlaceholder](https://jsonplaceholder.typicode.com) の `/posts` エンドポイントを使用しています。
