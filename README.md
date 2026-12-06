# riot-toh-demo

Zenn の書籍「[Riot.js で Tour of Heroes を試す](https://zenn.dev/kkeeth/books/riotjs-tour-of-heroes)」の完成版のソースコードです．

Angular の公式チュートリアル「[Tour of Heroes](https://v17.angular.io/tutorial/tour-of-heroes)」を [Riot.js](https://riot.js.org/) でなぞっています．

## 動作環境

- Node.js v22.12 以上
- riot v10
- Vite v8
- json-server v0.17.4

## セットアップ

```bash
pnpm install
```

## 起動

API サーバー（[json-server](https://github.com/typicode/json-server)）とアプリケーションを，それぞれ別のターミナルで起動してください．

```bash
# API サーバー（http://localhost:3000）
pnpm run server

# アプリケーション（http://localhost:5173）
pnpm start
```

> [!NOTE]
> `json-server` は `POST` / `PUT` / `DELETE` のリクエストを受けると `db.json` を直接書き換えます．初期データに戻したいときは `git checkout db.json` を実行してください．

## ビルド

```bash
pnpm run build
```

## ブランチ

- `main`: 書籍の最新版（Chapter7 まで，Vite 版）
- `with-vite`: 記事「[Riot.js with Vitest でコンポーネントのユニットテスト](https://zenn.dev/kkeeth/articles/riotjs-unittest-with-vitest)」のコード（Chapter6 時点＋ユニットテスト）
