import fs from 'node:fs';
import path from 'node:path';
import type { Article } from '@/data/articles';
import { url } from '@/lib/url';

const UNSPLASH_UTM = 'utm_source=hamamatsu_guide&utm_medium=referral';
const withUtm = (link: string) => `${link}${link.includes('?') ? '&' : '?'}${UNSPLASH_UTM}`;

export interface ArticleImage {
  src: string;
  alt: string;
  credit?: Article['imageCredit'];
  /** Unsplash の写真のクレジット（撮影者と Unsplash へのリンク。UTM は規約で求められる形式） */
  unsplash?: { photographer: string; profileUrl: string; unsplashUrl: string };
}

/**
 * 記事の画像を返す（ビルド時に判定）。
 *   - public/ の画像：ファイルが実在する場合だけ返す。未配置ならカードはカテゴリアイコン表示のまま
 *   - Unsplash の写真（images.unsplash.com）：API の規約どおり、その URL を直接使う
 */
export function articleImage(article: Article): ArticleImage | null {
  if (!article.imageUrl) return null;
  if (article.imageUrl.startsWith('https://images.unsplash.com/')) {
    return {
      src: article.imageUrl,
      alt: article.imageAlt ?? '',
      unsplash: article.unsplash && {
        photographer: article.unsplash.photographer,
        profileUrl: withUtm(article.unsplash.profileUrl),
        unsplashUrl: withUtm('https://unsplash.com/'),
      },
    };
  }
  const file = path.join(process.cwd(), 'public', article.imageUrl);
  if (!fs.existsSync(file)) return null;
  return { src: article.imageUrl, alt: article.imageAlt ?? '', credit: article.imageCredit };
}

/** img の src に使う値（外部の画像 URL はそのまま、サイト内の画像は BASE_PATH を付ける）。width を渡すと Unsplash の画像はその幅で配信する */
export function imageSrc(src: string, width?: number): string {
  if (!src.startsWith('http')) return url(src);
  if (!width) return src;
  // 幅に合わせて高さも 16:9 にする（h がある URL のみ）
  return src.replace(/([?&])w=\d+/, `$1w=${width}`).replace(/([?&])h=\d+/, `$1h=${Math.round((width * 9) / 16)}`);
}
