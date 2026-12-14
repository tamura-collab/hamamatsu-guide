import type { APIRoute } from 'astro';
import { sortedArticles } from '@/data/articles';
import { categories, getCategoryHref, sections } from '@/data/categories';
import { siteConfig } from '@/config/site.config';
import { url } from '@/lib/url';

/**
 * AI 検索・LLM 向けのサイト概要（https://llmstxt.org/ の形式）。
 * 記事・比較ページの一覧は articles.ts / categories.ts から毎回生成するので、手で更新する必要はない。
 */
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? '').replace(/\/$/, '');
  const abs = (path: string) => `${origin}${url(path)}`;

  const lines: string[] = [
    `# ${siteConfig.siteName}`,
    '',
    `> ${siteConfig.description}`,
    '',
    '- 料金・営業時間などは公式情報で確認した内容で、各記事・比較ページに確認日と確認元を記載しています。',
    '- 一部のページにはアフィリエイト広告（PR）が含まれます。広告の有無は各ページに表示しています。',
    '',
  ];

  for (const section of Object.values(sections)) {
    lines.push(`## 比較ページ：${section.label}（${section.labelEn}）`, '');
    for (const c of categories.filter((c) => c.section === section.key)) {
      lines.push(`- [${siteConfig.city.name}の${c.title}](${abs(getCategoryHref(c))}): ${c.summary}`);
    }
    lines.push('');
  }

  lines.push('## 記事', '');
  for (const a of sortedArticles) {
    lines.push(`- [${a.title}](${abs(`/articles/${a.slug}`)}): ${a.excerpt}${a.isPr ? '（PRを含む）' : ''}`);
  }
  lines.push('', '## サイトについて', '');
  lines.push(`- [運営者情報](${abs('/about')})`, `- [編集方針・情報の確認について](${abs('/editorial-policy')})`, `- [広告について](${abs('/affiliate')})`, `- [免責事項](${abs('/disclaimer')})`, '');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
