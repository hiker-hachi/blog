// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = '一山一会：50代の山支度';
export const SITE_DESCRIPTION = '信頼できるギアをひとつ選んで山へ行く';

// 「はじめに」（first-post）は 2026-12-16 から /about/ で見せる。記事一覧・RSS・関連記事には出さない
export const PROFILE_POST_ID = 'first-post';

// 記事のカテゴリ（タグ）と、そのページ /blog/category/<slug>/（2026-12-16）
export const CATEGORIES = [
	{
		tag: '山行記',
		slug: 'trip',
		heading: '山行記',
		intro: '九州の山を中心に、富士山・屋久島・立山・宮島など、これまでに歩いた山の記録です。コースの様子や景色を、写真と一緒に残しています。',
	},
	{
		tag: 'ギアレビュー',
		slug: 'gear-review',
		heading: 'ギアレビュー',
		intro: '山で使ってきた服や道具のレビューです。身長162.5cmでのサイズ感や、暑がりの私が季節ごとにどう使っているかを書いています。',
	},
] as const;

export const categoryUrl = (tag: string) => {
	const c = CATEGORIES.find((x) => x.tag === tag);
	return c ? `/blog/category/${c.slug}/` : '/blog/';
};

// 登った山の数。トップ・プロフィール・著者の枠・はじめにの本文がここを読む（ハチさんに聞いて更新。2026-12-16 時点で72座）
export const MOUNTAIN_COUNT = 72;

// 記事一覧（/blog/）の一番上に出す記事。2番目からは新しい順。空（''）にすると全部新しい順
export const FEATURED_POST_ID = 'winter-layering';

// 記事一覧（/blog/ とカテゴリページ）での位置だけを動かす記事。ここの日付で並べる（画面に出る公開日は変わらない）
export const LIST_SORT_DATES: Record<string, string> = {
	'finetrack-cool-fit-bra-review': '2026-12-01', // 宮島・弥山とジオラインのタイツの間（2026-12-30 本人）
};
export const listSortDate = (post: { id: string; data: { pubDate: Date } }) =>
	new Date(LIST_SORT_DATES[post.id] ?? post.data.pubDate).valueOf();
