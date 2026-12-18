# こどもっと / KODOMOTTO

親子で一緒に楽しむ体験検索サービス。東京からスタート。交通・公共サービスの体験施設は埼玉・千葉・神奈川にも対応。

## プレビュー環境（GitHub Actions / Pages）
初回のみ Settings → Pages → Build and deployment → Source を **GitHub Actions** に変更する。
既存の公開 URL: https://tanoseesaw.github.io/kodomotto/
PR プレビュー: https://tanoseesaw.github.io/kodomotto/previews/pr-<PR番号>/
同一リポジトリの main 向け PR の作成・更新・再開・終了時、および main 更新時に再公開する。成功後は PR の bot コメントに確認 URL と対象コミットを記載し、更新時は同じコメントを更新する。閉じた PR は次回の公開時に除去する。
Actions の「Publish site and PR previews」から手動実行も可能。公開成功前は URL が有効とは限らない。
公開するのは index.html、style.css、app.js、icon.svg、存在する場合は feed.xml のみ。追加の静的ファイルは公開リストに追加する。PR のコードを runner 上で実行せず、fork のプレビューは対象外。本番・プレビューは同一オリジンの公開ページなので、認証や秘密情報を取り扱う段階では別オリジンの環境へ移行する。

静的 HTML/CSS/JS のためビルド不要。ローカルでは index.html を開くか python3 -m http.server 8000 を実行。

## テスト
Node.js 18 以降: node --test tests/search.test.cjs

検索は公式出典を確認した施設と体験（app.js の facilities / records）を対象とする。開催日と予約開始日を分け、未確認項目・確認期限を明示する。もにょもにょは状況に応じた根拠付きのルールベース提案を行う。予約そのもの、空席のリアルタイム保証、生成AIチャットは未実装。GitHub Pages は試作確認用とし、商用運営は別途ホスティングを検討する。


## 公式体験情報の巡回エージェント

[運営・設定ガイド](docs/experience-monitor.md)：公式ページを毎日確認し、変更と予約条件の候補を Actions のレポートとして保存する。公開サイトは自動更新しない。AI抽出はオプション。

## 無料の予約開始情報・鮮度

- 公式情報確認日を必ず記録。掲載停止・終了・中止・受付終了は通常一覧から除外。期限はイベント・予約開始告知7日、恒常施設30日（確認日の翌日から数える）。期限切れは非表示。公式ページ取得成功だけで更新しない。
- 予約開始予定、予約不要、当日抽選、空き未確認を区別。明示的な受付確認があっても24時間を過ぎれば未確認扱い。オムツ交換台・ベビーカーの不明は絞り込みから除外。
- 承認済み情報を更新したら `node scripts/build-feed.cjs` で無料RSS（feed.xml）を再生成し、PRを作る。RSSは確認時点の予約開始告知であり、履歴や空席保証ではない。
- 候補は毎日の巡回キューで人が照合し、app.js のレコードの確認日・状態・日程・根拠URLを更新する。
