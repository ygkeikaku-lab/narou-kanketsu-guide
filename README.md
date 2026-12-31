# なろう完結作品紹介｜まず押したい10作品

小説家になろうの読了ブックマーク87作品を基本に、「チートやなんでもありの能力ではない・努力と苦戦と工夫で勝ち上がる」おすすめ長編10作品＋番外編「好きすぎて更新待ち」4作品を紹介する静的Webサイトです。

## 主な機能・UIの工夫
- **読みやすさ重視の書斎デザイン**：明朝見出し＋読みやすい本文、ライト／ダークモード切替、文字サイズ切替（標準・大きめ・コンパクト）
- **3秒おすすめ診断**：今の気分からぴったりの1〜3作品をすぐ提案
- **検索・絞り込み・並び替え**：完全完結のみ／異世界／現代異能／ダーク／書籍版あり、文字数・話数ソートに対応
- **気になるリスト（ブラウザ保存）**：各カードの「保存」ボタンでキープでき、右上・スマホ下部バーからいつでも開ける
- **集客・SEO・SNSシェア対応**：構造化データ（JSON-LD `ItemList` / `FAQPage`）、OGP画像（`ogp.png`）、Xシェア＆URLコピー、`sitemap.xml` / `robots.txt`
- **GitHub Pages自動公開対応**：`.github/workflows/deploy-pages.yml` 同梱

## GitHub Pages で公開する手順（3ステップ）
1. GitHub で新しい公開（Public）リポジトリを作成（例：`narou-kanketsu-guide`）
2. このフォルダ内のファイルをすべて `main` ブランチにアップロード／プッシュ
3. リポジトリの **Settings → Pages → Build and deployment** で Source を **GitHub Actions** に設定
   - 数十秒で `https://<ユーザー名>.github.io/<リポジトリ名>/` が公開されます。

## 公開後にやると人が来やすくなる設定
1. `index.html` の `og:image` / `twitter:image` と `sitemap.xml` / `robots.txt` のURLを、実際の公開URL（`https://...`）に書き換える
2. **Google Search Console** に公開URLと `sitemap.xml` を登録する
3. X（旧Twitter）などで公開URLをシェアする（`ogp.png` がアイキャッチとして表示されます）

## アフィリエイトリンクの差し替え方法
`app.js` の先頭にある `AFFILIATE_LINKS` の空文字 `""` に、ASPで取得したリンクURLを貼り付けるだけで全ボタンが自動で有効になります。
