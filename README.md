# Next Tasks

[Next.js](https://nextjs.org) で作成している学習用の Web アプリです。[`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) で初期化しました。

## 使用技術

- Next.js 16（App Router / Turbopack）
- React 19
- TypeScript
- [Biome](https://biomejs.dev)（リンター / フォーマッター）
- Tailwind CSS 4
- パッケージマネージャー: [Bun](https://bun.sh)

## はじめ方

依存パッケージをインストールします。

```bash
bun install
```

開発サーバーを起動します。

```bash
bun dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開くと画面が表示されます。ファイルを編集すると自動で反映されます。

## 主なコマンド

| コマンド            | 内容                                                |
| ------------------- | --------------------------------------------------- |
| `bun dev`           | 開発サーバーを起動                                  |
| `bun run build`     | 本番用にビルド                                      |
| `bun start`         | ビルド結果を起動                                    |
| `bun run lint`      | Biome でリントのみ実行                              |
| `bun run check`     | Biome でリントとフォーマットをチェック              |
| `bun run check:fix` | Biome で自動修正（フォーマット・import 整理を含む） |
| `bun run format`    | Biome でフォーマットのみ実行                        |

## エディタ設定（VS Code）

拡張機能 [Biome](https://marketplace.visualstudio.com/items?itemName=biomejs.biome) をインストールすると、保存時に Biome で自動フォーマット・import 整理・安全な修正が行われます（設定は `.vscode/settings.json`）。プロジェクトを開くと拡張機能のインストールが提案されます。

## ディレクトリ構成

```
app/
├── layout.tsx         # 全ページ共通のルートレイアウト
├── globals.css        # 全体のスタイル
└── (main)/            # ルートグループ（URL には含まれない）
    ├── layout.tsx     # サイドメニュー付きのレイアウト
    └── page.tsx       # トップページ（/）
```

## 参考資料

- [Next.js ドキュメント](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)（公式チュートリアル）
