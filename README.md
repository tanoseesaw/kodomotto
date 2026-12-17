# こどもっと / KODOMOTTO

親子で一緒に楽しむ体験検索サービス。東京からスタート。

## プレビュー環境（GitHub Actions / Pages）
初回のみ Settings → Pages → Build and deployment → Source を **GitHub Actions** に変更する。
既存の公開 URL: https://tanoseesaw.github.io/kodomotto/
PR プレビュー: https://tanoseesaw.github.io/kodomotto/previews/pr-<PR番号>/
同一リポジトリの main 向け PR の作成・更新・再開・終了時、および main 更新時に再公開する。成功後は PR の bot コメントに確認 URL と対象コミットを記載し、更新時は同じコメントを更新する。閉じた PR は次回の公開時に除去する。
Actions の「Publish site and PR previews」から手動実行も可能。公開成功前は URL が有効とは限らない。
公開するのは index.html、style.css、app.js、icon.svg のみ。追加の静的ファイルは公開リストに追加する。PR のコードを runner 上で実行せず、fork のプレビューは対象外。本番・プレビューは同一オリジンの公開ページなので、認証や秘密情報を取り扱う段階では別オリジンの環境へ移行する。

静的 HTML/CSS/JS のためビルド不要。ローカルでは index.html を開くか python3 -m http.server 8000 を実行。

## テスト
Node.js 18 以降: node --test tests/search.test.cjs

初期版の検索はキーワード一致とフィルター。全6件は架空サンプル。本番データ、予約、通知、AI検索は未実装。GitHub Pages は試作確認用とし、商用運営は別途ホスティングを検討する。


## 公式体験情報の巡回エージェント

[運営・設定ガイド](docs/experience-monitor.md)：公式ページを毎日確認し、変更と予約条件の候補を Actions のレポートとして保存する。公開サイトは自動更新しない。AI抽出はオプション。
