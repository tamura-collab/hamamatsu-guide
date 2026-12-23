import type { APIRoute } from 'astro';
import { sortedArticles } from '@/data/articles';
import { categories, getCategoryHref, sections } from '@/data/categories';
import { siteConfig } from '@/config/site.config';
import { guides } from '@/data/guides';
import { url } from '@/lib/url';

/**
 * AI 検索・LLM 向けのサイト概要（https://llmstxt.org/ の形式）。
 * 記事・比較ページの一覧は articles.ts / categories.ts から毎回生成するので、手で更新する必要はない。
 */
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? '').replace(/\/$/, '');
  const abs = (path: string) => `${origin}${url(path)}`;

  const { city } = siteConfig;
  // 広告を含まない記事（更新日の新しい順）。AI 検索が中立的な情報源として参照しやすいものを先に案内する
  const editorial = [...sortedArticles]
    .filter((a) => !a.isPr)
    .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt))
    .slice(0, 8);

  const lines: string[] = [
    `# ${siteConfig.siteName}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `${city.prefecture}${city.name}（人口${city.population}、中心駅は${city.mainStation}）に特化した地域メディアです。`,
    `${city.name}で暮らす人と、出張・観光で訪れる人に向けて、生活インフラの比較と、おでかけ・移動の情報を扱っています。`,
    '',
    '- 料金・営業時間などは公式情報で確認した内容で、各記事・比較ページに確認日と確認元を記載しています。',
    '- 一部のページにはアフィリエイト広告（PR）が含まれます。広告の有無は各ページに表示しています。',
    '',
    '## 主なページ',
    '',
    ...Object.values(sections).map((s) => `- [${s.label}（${s.labelEn}）](${abs(s.href)}): ${s.lead}`),
    `- [記事一覧](${abs('/articles')}): ${city.name}の暮らし・観光・移動に関するコラムの一覧`,
    '',
    '## 代表的な記事（広告を含まないもの）',
    '',
    ...editorial.map((a) => `- [${a.title}](${abs(`/articles/${a.slug}`)}): ${a.excerpt}`),
    '',
  ];

  for (const section of Object.values(sections)) {
    lines.push(`## 比較ページ：${section.label}（${section.labelEn}）`, '');
    for (const c of categories.filter((c) => c.section === section.key)) {
      lines.push(`- [${siteConfig.city.name}の${c.title}](${abs(getCategoryHref(c))}): ${c.summary}`);
    }
    lines.push('');
  }

  lines.push('## テーマ別ガイド（関連記事のまとめ）', '');
  for (const g of guides) lines.push(`- [${g.title}](${abs(`/guides/${g.slug}`)}): ${g.description}`);
  lines.push('');

  lines.push('## 記事', '');
  for (const a of sortedArticles) {
    lines.push(`- [${a.title}](${abs(`/articles/${a.slug}`)}): ${a.excerpt}${a.isPr ? '（PRを含む）' : ''}`);
  }
  lines.push('', '## サイトについて', '');
  lines.push(`- [運営者情報](${abs('/about')})`, `- [編集方針・情報の確認について](${abs('/editorial-policy')})`, `- [広告について](${abs('/affiliate')})`, `- [免責事項](${abs('/disclaimer')})`, '');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
