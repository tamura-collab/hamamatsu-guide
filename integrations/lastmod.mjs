// @ts-check
import fs from 'node:fs';

/**
 * サイトマップの lastmod 用に「パス → 最終更新日（YYYY-MM-DD）」の対応表を作る。
 *   - 記事       /articles/<slug>        … articles.ts の updatedAt（なければ publishedAt）
 *   - 詳細ページ /<section>/<cat>/<id>   … stores.json / spots.json の updatedAt
 *   - 比較ページ /<section>/<cat>        … 掲載データと関連記事のうち最も新しい日
 *   - セクション・トップ                 … 配下で最も新しい日
 * astro.config.mjs から TypeScript を直接読めないため、articles.ts は文字列として読み取る。
 * @returns {Map<string, string>}
 */
export function buildLastmodMap() {
  /** @type {Map<string, string>} */
  const map = new Map();
  const newer = (/** @type {string} */ path, /** @type {string | undefined} */ date) => {
    if (!date) return;
    const cur = map.get(path);
    if (!cur || cur < date) map.set(path, date);
  };

  const src = fs.readFileSync(new URL('../src/data/articles.ts', import.meta.url), 'utf8');
  const start = src.indexOf('export const articles');
  for (const block of src.slice(start).split(/\n\s{4}slug: '/).slice(1)) {
    const slug = block.slice(0, block.indexOf("'"));
    const date = block.match(/updatedAt: '(\d{4}-\d{2}-\d{2})'/)?.[1] ?? block.match(/publishedAt: '(\d{4}-\d{2}-\d{2})'/)?.[1];
    const section = block.match(/section: '(living|travel)'/)?.[1];
    const cats = [block.match(/category: '([^']+)'/)?.[1], ...(block.match(/relatedCategories: \[([^\]]*)\]/)?.[1].match(/'([^']+)'/g) ?? []).map((s) => s.replaceAll("'", ''))];
    newer(`/articles/${slug}`, date);
    newer('/articles', date);
    newer('/', date);
    if (section) newer(`/${section}`, date);
    for (const cat of cats) if (cat && section) newer(`/${section}/${cat}`, date);
  }

  for (const [file, section] of [['stores.json', 'living'], ['spots.json', 'travel']]) {
    const places = JSON.parse(fs.readFileSync(new URL(`../src/data/${file}`, import.meta.url), 'utf8'));
    for (const p of places) {
      newer(`/${section}/${p.category}/${p.id}`, p.updatedAt);
      newer(`/${section}/${p.category}`, p.updatedAt);
      newer(`/${section}`, p.updatedAt);
    }
  }
  return map;
}
