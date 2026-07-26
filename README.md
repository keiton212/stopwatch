# シンプルストップウォッチ

HTML / CSS / JavaScript だけで作った、依存パッケージなしのストップウォッチです。

## 機能

- 1/100秒までの計測（`requestAnimationFrame` + `performance.now()`）
- スタート / ストップ / リセット
- ラップ記録（区間タイムと累計タイムを表示）
- キーボード操作
  - `Space` … スタート / ストップ
  - `L` … ラップ
  - `R` … リセット

## 使い方

`public/index.html` をブラウザで開くだけです。ビルド不要。

## ファイル構成

| ファイル | 役割 |
|---|---|
| `public/index.html` | 画面の構造 |
| `public/style.css` | 見た目 |
| `public/script.js` | 計測ロジック |
| `wrangler.toml` | Cloudflare へのデプロイ設定 |

## デプロイ

Cloudflare Workers（静的アセット）で公開しています。

```bash
npx wrangler deploy
```
