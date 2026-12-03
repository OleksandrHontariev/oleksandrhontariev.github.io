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
		name: 'HTML',
		description: 'Розмітка сторінок: семантичні теги, форми і все, з чого починається будь-який сайт.',
	},
	{
		id: 'css',
		icon: 'CSS',
		name: 'CSS',
		description: 'Стилі й розкладка: Flexbox, Grid, адаптивна верстка і корисні прийоми.',
	},
	{
		id: 'git',
		icon: 'Git',
		name: 'Git',
		description: 'Робота з репозиторіями: перші команди, гілки і вирішення конфліктів.',
	},
].map((cat) => ({
	...cat,
	// Адреса сторінки категорії: "Усі статті" → /blog, інші → /blog/category/html
	url: cat.id === 'all' ? '/blog' : `/blog/category/${cat.id}`,
	count: cat.id === 'all' ? posts.length : posts.filter((post) => post.category === cat.id).length,
}));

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
