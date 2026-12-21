// Тут збираються всі статті з папки src/posts.
// Кожен .md файл = одна стаття. Назва файлу стає адресою: semantic-tags.md → /blog/semantic-tags

const modules = import.meta.glob('../posts/*.md', { eager: true });

export const posts = Object.entries(modules)
	.map(([path, mod]) => ({
		slug: path.split('/').pop().replace('.md', ''),
		...mod.frontmatter,
		Content: mod.Content,
		// Приблизний час читання: ~200 слів за хвилину
		readingTime: Math.max(1, Math.round(mod.rawContent().split(/\s+/).length / 200)),
	}))
	// Нові статті першими (дата у форматі РРРР-ММ-ДД)
	.sort((a, b) => b.date.localeCompare(a.date));

// Скільки статей на одній сторінці (і в блозі, і в категоріях)
export const PAGE_SIZE = 4;

// Категорії блогу.
// id має збігатися з полем category у .md файлах статей.
export const categories = [
	{
		id: 'all',
		icon: 'Усі',
		name: 'Усі статті',
	},
	{
		id: 'html',
		icon: 'HTML',
		name: 'Міні курс по HTML5',
		shortName: 'HTML5',
		order: 'asc',
		description: 'Цей курс призначений для тих, хто вже знайомий з HTML5, але хоче краще зрозуміти принципи семантичної розмітки та навчитися правильно використовувати семантичні теги для покращення SEO, доступності та взаємодії вебсторінок з пошуковими системами й іншими програмними засобами. <br> Усі виконані практичні завдання доступні в <a href="https://github.com/OleksandrHontariev/html-css-course-exercises">репозиторії GitHub</a>.',
	},
].map((cat) => ({
	...cat,
	// Адреса сторінки категорії: "Усі статті" → /blog, інші → /blog/category/html
	url: cat.id === 'all' ? '/blog' : `/blog/category/${cat.id}`,
	count: cat.id === 'all' ? posts.length : posts.filter((post) => post.category === cat.id).length,
}));

export function getCategoryPosts (categoryId) {
	const category = categories.find((cat) => cat.id === categoryId);
	const categoryPosts = posts.filter((post) => post.category == categoryId);

	return category?.order === 'asc' ? categoryPosts.reverse() : categoryPosts;
}

// ---------- Теги ----------

// Перетворює тег на латиницю для адреси сторінки:
// "для-початківців" → "dlia-pochatkivtsiv", "термінал" → "terminal"
const translit = {
	а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ie', ж: 'zh', з: 'z',
	и: 'y', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p',
	р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch',
	ь: '', ю: 'iu', я: 'ia', "'": '', '’': '',
};

export function tagSlug(tag) {
	return tag
		.toLowerCase()
		.split('')
		.map((char) => translit[char] ?? char)
		.join('')
		.replace(/[^a-z0-9]+/g, '-')   // усе, крім латиниці й цифр, → дефіс
		.replace(/^-|-$/g, '');        // прибрати дефіси на початку й у кінці
}

// Адреса сторінки тегу: /blog/tag/terminal
export function tagUrl(tag) {
	return `/blog/tag/${tagSlug(tag)}`;
}

// Список усіх тегів з кількістю статей.
// Спочатку найпопулярніші, при однаковій кількості — за алфавітом.
export const tags = [...new Set(posts.flatMap((post) => post.tags ?? []))]
	.map((name) => ({
		name,
		slug: tagSlug(name),
		url: tagUrl(name),
		count: posts.filter((post) => (post.tags ?? []).includes(name)).length,
	}))
	.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'uk'));

// 2026-12-01 → 01.12.2026
export function formatDate(date) {
	return date.split('-').reverse().join('.');
}

// Правильне закінчення: 1 стаття, 2 статті, 5 статей
export function articlesWord(n) {
	const last = n % 10;
	const lastTwo = n % 100;
	if (last === 1 && lastTwo !== 11) return 'стаття';
	if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return 'статті';
	return 'статей';
}