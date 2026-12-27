/**
 * 期限付き情報の見直しチェック
 *
 * src/data/articles.ts の各記事の `reviewBy`（見直す日と内容）を読み、
 *   - 見直す日を過ぎたもの（今日を含む） … エラー（終了コード 1）。npm run verify が通らなくなる
 *   - 14日以内に来るもの                 … 予告として表示（エラーにはしない）
 * を出力する。日付は日本時間で判定する。
 *
 * 見直しが済んだら、記事を直したうえで、その項目を消すか日付を次の見直し時期に進める。
 *
 *   node --experimental-strip-types scripts/check-review-dates.mjs
 *   REVIEW_TODAY=2027-03-01 … その日として判定する（動作確認用）
 *   REVIEW_REPORT=report.md … 期限切れの一覧を Markdown でこのファイルに書き出す（GitHub Actions 用）
 */
import { writeFileSync } from 'node:fs';
import { articles } from '../src/data/articles.ts';

const SOON_DAYS = 14;
// 日本時間の YYYY-MM-DD（REVIEW_TODAY=2027-03-01 のように指定すると、その日として判定する。動作確認用）
const today = process.env.REVIEW_TODAY ?? new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const addDays = (ymd, n) => new Date(Date.parse(`${ymd}T00:00:00Z`) + n * 86400e3).toISOString().slice(0, 10);
const soonLimit = addDays(today, SOON_DAYS);

const overdue = [];
const soon = [];
const problems = [];

for (const a of articles) {
  for (const r of a.reviewBy ?? []) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date) || Number.isNaN(Date.parse(r.date))) {
      problems.push(`${a.slug}: reviewBy の日付 "${r.date}" が YYYY-MM-DD の形ではありません`);
      continue;
    }
    if (!r.what?.trim()) problems.push(`${a.slug}: reviewBy（${r.date}）に見直す内容（what）がありません`);
    const item = { slug: a.slug, title: a.title, ...r };
    if (r.date <= today) overdue.push(item);
    else if (r.date <= soonLimit) soon.push(item);
  }
  // トップに固定している記事は、外す日を必ず登録しておく
  if (a.pinned && !(a.reviewBy ?? []).length) {
    problems.push(`${a.slug}: pinned: true の記事には、固定を外す日を reviewBy に登録してください`);
  }
}

const byDate = (x, y) => x.date.localeCompare(y.date) || x.slug.localeCompare(y.slug);
overdue.sort(byDate);
soon.sort(byDate);
const total = articles.reduce((n, a) => n + (a.reviewBy?.length ?? 0), 0);

for (const p of problems) console.error(`  ✖ ${p}`);
if (overdue.length) {
  console.error(`✖ 見直す日を過ぎた期限付き情報が ${overdue.length} 件あります（今日 ${today}）:`);
  for (const r of overdue) console.error(`    ${r.date}  ${r.slug}：${r.what}`);
  console.error('  記事を最新の公式情報で直してから、src/data/articles.ts の reviewBy の項目を消すか、日付を次の見直し時期に進めてください。');
}
if (soon.length) {
  console.log(`⏰ ${SOON_DAYS}日以内に見直す期限付き情報（${soon.length}件）:`);
  for (const r of soon) console.log(`    ${r.date}  ${r.slug}：${r.what}`);
}
console.log(
  `${overdue.length || problems.length ? '✖' : '✔'} 期限付き情報: 登録 ${total}件 / 期限切れ ${overdue.length}件 / ${SOON_DAYS}日以内 ${soon.length}件（今日 ${today}）`,
);

if (process.env.REVIEW_REPORT) {
  const lines = [
    `見直す日を過ぎた期限付き情報があります（${today} 時点、日本時間）。`,
    '',
    '| 見直す日 | 記事 | 見直す内容 |',
    '|---|---|---|',
    ...overdue.map((r) => `| ${r.date} | [${r.slug}](https://myapp-media-site.vercel.app/articles/${r.slug}) | ${r.what} |`),
    ...problems.map((p) => `| - | - | ${p} |`),
    '',
    '記事を最新の公式情報で直したら、`src/data/articles.ts` の `reviewBy` の項目を消すか、日付を次の見直し時期に進めてください。すべて片付くと、次回のチェックでこの issue は自動で閉じます。',
  ];
  writeFileSync(process.env.REVIEW_REPORT, `${lines.join('\n')}\n`);
}

if (overdue.length || problems.length) process.exit(1);
