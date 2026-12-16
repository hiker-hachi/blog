# 一山一会 ブログ開発メモ

## サイト概要
- URL: https://ichizanichie.com
- フレームワーク: Astro
- ホスティング: Cloudflare Pages
- GitHubリポジトリ: hiker-hachi/blog

## 記事管理
- 記事ファイルの場所: src/content/blog/
- 画像の場所: src/assets/ または public/
- 投稿ペース: ブログ週1本。インスタは2026-09-08に定期投稿をやめた（ブログへの流入が28日で2人だったため）。上げたいときにハチさんが自分で上げる。クロコからインスタ投稿・告知を提案しない

## 設定済みの機能
- SEO設定済み（BaseHead.astro）
- OGP設定済み（og:title / og:description / og:image / og:type / og:site_name / og:locale）
- OGP画像は getImage() で自動最適化（WebP・1200x630px・138KB程度）
- Google Search Console登録・サイトマップ送信済み
- もしもアフィリエイト連携済み（楽天市場・楽天トラベル・Yahoo!ショッピング・Amazon）。楽天直・ヤフー直・Amazon直の契約はしていない
- Twitter Card設定済み
- 固定ページ（2026-12-16）：/about/（プロフィール。本文は first-post.mdx をそのまま表示。/blog/first-post/ は public/_redirects で301）・/privacy・/contact・/disclaimer（免責事項・広告表記）。BlogPost.astro に isPage を渡すと日付・著者・「他の記事を読む」を出さない
- first-post は consts.ts の PROFILE_POST_ID で記事一覧・RSS・関連記事・/links/ から外している
- カテゴリページ：/blog/category/trip/（山行記）・/blog/category/gear-review/（ギアレビュー、愛用ギア一覧を先頭に固定）。見出しと説明文は consts.ts の CATEGORIES。記事の上にパンくず
- 記事の日付の横に hiker_hachi、本文の最後に著者の枠（About the writer）。著者名は hiker_hachi（本人確定）
- 構造化データ：トップ WebSite＋Person、/about/ ProfilePage、記事 BlogPosting（著者→/about/）
- /links/ はインスタ用。noindex・サイトマップから除外
- 日付は日本語（2026年12月16日）：FormattedDate.astro
- 登った山の数は consts.ts の MOUNTAIN_COUNT（トップ・/about/・著者の枠・はじめに本文が読む）。ハチさんが「〇座になった」と言ったらここだけ直す

## アフィリエイト
- もしものリンクを24記事・46コンポーネントに設置済み（2026-09-07時点）
- Amazon（もしも経由の Amazon.co.jp限定プログラム）は 2026-09-09 承認済み（9/8 再申請→翌日承認。7月の1回目は否認）。プライバシーポリシーにAmazon指定の参加文言あり（消さないこと）。本人NG＝自分のリンクから買わない
- 記事の冒頭に出る広告表記（PR表記）は PrNotice.astro。記事本文に `<Moshimo` があるかで自動判定するので、記事側に書き足す必要はない
- リンクコンポーネント: src/components/Moshimo〇〇.astro 形式（例：MoshimoMantenHotel.astro、MoshimoHotaruika.astroなど）

## 記事を直す・足すときの決まり（毎回守る。ハチさんに何度も言わせない）
- 見せる前に、記事全体と前後3文を読む：文末が続いていないか（〜ています。×3など）／近くに同じ言葉がないか／同じ記事・ほかの記事に同じ言い回しがないか。見つけたら直した形も一緒に出す
- レビュー記事に値段（〇〇円）を書かない。値段を足す案も出さない
- 写真の下の説明は日付が先：「2026年11月　場所」（月まで・全角スペース）。記事内の古い形に合わせて曲げない
- レビューのヒーローは、モルタルの床に置いた商品写真
- 「いちいち」を使わない
- 添削はおかしい所だけ。ハチさんの口ぐせを残し、平らに書き直さない
- ハチさんの質問には、作業より先に答える
- 題（displayTitle）や見出しを作る・直すときは、パソコン（1280px）とスマホ（375px）の両方で折り返しを測ってから見せる。最後の1〜2文字だけ落ちる・言葉の途中で切れるのはだめ。PCだけ改行は `<br class="pc-br">`、スマホだけは `<br class="sp-br">`
- 値段・「いちいち」・写真の説明の順番・題の`<br>`は `npm run check` でも止まる（2026-12-13 追加）

## 注意事項
- 記事frontmatterのtitleに <br> タグを入れないこと（OGPタイトルに表示されてしまう）
- Googleアドセンスは3回不合格（3回目は2026-12-16・コードはコメントで止めてある。どちらもクロコのすすめで、投稿して間もない時期に申し込んだ。2回目は2026-06-07で、理由は「有用性の低いコンテンツ」。1回目の理由は記録なし）。再申請するかはハチさんが決める（クロコからはすすめない）。英語版記事（屋久島・立山）は当面公開しない（まずは日本語のニッチに集中）
- heroImageは必ずBlogPost.astroからBaseHead.astroに渡すこと

## 今後の予定
- （未定）アドセンスの再申請と英語版の公開は、ハチさんが決める
