# こどもっと / KODOMOTTO

親子で一緒に楽しむ体験検索サービス。東京からスタート。

## プレビュー
GitHub Pages の Settings → Pages → Deploy from a branch で main または feat/initial-site の / (root) を指定。
公開先: https://tanoseesaw.github.io/kodomotto/ （設定・デプロイ完了後）。
静的 HTML/CSS/JS のためビルド不要。ローカルでは index.html を開くか python3 -m http.server 8000 を実行。

## テスト
Node.js 18 以降: node --test tests/search.test.cjs

初期版の検索はキーワード一致とフィルター。全6件は架空サンプル。本番データ、予約、通知、AI検索は未実装。GitHub Pages は試作確認用とし、商用運営は別途ホスティングを検討する。
