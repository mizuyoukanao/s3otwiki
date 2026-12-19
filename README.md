# S3OT Wiki

[スプラトゥーン3のオフライン大会を開くには？](https://mizuyoukanao.github.io/s3otwiki/)

日本国内で個人が開く4対4の大会を想定した非公式ガイド。大会の企画から当日の運営までを6ステップに分け、機材計算、チェックリスト、FAQを用意しています。

## 編集と公開

GitHub Pages の公開元は `main` ブランチの `/docs` です。ビルドは不要です。リポジトリのルートで `python -m http.server 8000 --bind 127.0.0.1 --directory docs` を実行し、[ローカルプレビュー](http://127.0.0.1:8000/)で確認できます。

- `docs/guide.js` に記事とチェック項目があります。保存済みのチェック状態は各記事のIDと項目の順番に対応します。
- `docs/app.js` で画面切り替え、検索、FAQ、機材計算、チェックリストを管理します。チェック状態はブラウザの localStorage に保存します。
- `docs/index.html` と `docs/style.css` でページ構成と見た目を変更できます。
- `docs/assets/type.woff2` は [Noto Sans JP](https://github.com/google/fonts/tree/main/ofl/notosansjp) を掲載文字に合わせてサブセット化したフォントです。[SIL Open Font License 1.1](docs/assets/OFL.txt) に従います。未収録の文字には端末のフォントが使われます。

## 参照先

大会の条件や仕様に変更があった場合は、各記事とFAQを合わせて更新してください。

- [任天堂の大会ガイドライン](https://www.nintendo.co.jp/tournament_guideline/index.html)
- [スプラトゥーン3の商品情報](https://www.nintendo.com/jp/switch/av5ja/products/soft.html)
- [LANプレイの設定手順（米国任天堂）](https://en-americas-support.nintendo.com/app/answers/detail/a_id/59460/)
