/**
 * 店舗（暮らす）・スポット（訪れる）データ。
 * JSON は `npm run data:build` で生成される（手で編集しない。補正は data/enrichment.json へ）。
 * 項目定義は scripts/lib/schema.mjs と揃えること。
 */
import storesJson from './stores.json';
import spotsJson from './spots.json';
import type { IconName } from '@/components/ui/icons';
import type { CompareAxis, SectionKey } from './categories';

export type LocalNoteType = 'station' | 'road' | 'car' | 'parking' | 'landmark' | 'tip';

/** 地域文脈メモ（例: 「浜松駅徒歩5分」「浜松バイパス沿い」） */
export interface LocalNote {
  type: LocalNoteType;
  text: string;
  /** auto: アクセス情報から自動抽出 / manual: 編集部が補足 */
  source: 'auto' | 'manual';
}

/** 比較軸の値。price は下限のみの数値、または価格帯 [下限, 上限] */
export type SpecValue = number | [number, number] | boolean | string | null;

export interface Affiliate {
  url: string;
  /** CTAボタン文言の上書き（未設定時はカテゴリの cta.label） */
  label: string | null;
  /** 提携先（ASP名など。社内管理用） */
  program: string | null;
  /** インプレッション計測用の画像URL（ASP提供のビーコン。未設定なら出力しない） */
  impressionUrl?: string | null;
}

export interface Place {
  id: string;
  name: string;
  /** src/data/categories.ts の slug */
  category: string;
  genre: string;
  address: string;
  tel: string | null;
  hours: string | null;
  access: string | null;
  officialUrl: string | null;
  description: string | null;
  localNote: LocalNote[];
  /** 比較軸の値（キーは categories.ts の axes[].key）。不明な値は null */
  specs: Record<string, SpecValue>;
  /** 特徴タグ（例: 「24時間営業」「着替え不要」） */
  features: string[];
  /** 店舗固有の料金注記（例: 「コース制のため月額表示なし」）。共通の料金注記とあわせて表示する */
  priceNote: string | null;
  /** 複数店舗をまとめた掲載か（住所は代表店舗またはエリア表記） */
  chain: boolean;
  /** store: 実店舗 / online: Web完結のサービス（地図ボタン・店舗の構造化データを出さない） */
  serviceType: 'store' | 'online';
  /** アフィリエイト（広告）リンク。提携がある場合のみ設定される */
  affiliate: Affiliate | null;
  /** この施設を紹介している記事の slug（src/data/articles.ts） */
  relatedArticles: string[];
  source: 'mock' | 'scrape' | 'manual';
  /** 情報の確認日（YYYY-MM-DD） */
  updatedAt: string;
}

// JSON の推論型は行ごとに specs の形が異なるため unknown 経由で変換する（内容は data:build で検証済み）
export const stores = storesJson as unknown as Place[];
export const spots = spotsJson as unknown as Place[];

const bySection: Record<SectionKey, Place[]> = { living: stores, travel: spots };

export const getPlaces = (section: SectionKey, category?: string) =>
  category ? bySection[section].filter((p) => p.category === category) : bySection[section];

export const getPlaceCount = (section: SectionKey, category: string) => getPlaces(section, category).length;

export const getPlaceHref = (section: SectionKey, place: Pick<Place, 'category' | 'id'>) =>
  `/${section}/${place.category}/${place.id}`;

export const localNoteMeta: Record<LocalNoteType, { label: string; icon: IconName }> = {
  station: { label: '最寄り駅', icon: 'train' },
  road: { label: '幹線道路', icon: 'road' },
  car: { label: '車でのアクセス', icon: 'car' },
  parking: { label: '駐車場', icon: 'parking' },
  landmark: { label: '目印', icon: 'mapPin' },
  tip: { label: '地元メモ', icon: 'info' },
};

/** 表示順: 移動手段に関わるメモを先に */
const NOTE_ORDER: LocalNoteType[] = ['station', 'road', 'car', 'parking', 'landmark', 'tip'];
export const sortLocalNotes = (notes: LocalNote[]) =>
  [...notes].sort((a, b) => NOTE_ORDER.indexOf(a.type) - NOTE_ORDER.indexOf(b.type));

/** 並び替え・最安判定用の数値（価格帯は下限を使う） */
export function specNumber(value: SpecValue | undefined): number | null {
  if (typeof value === 'number') return value;
  if (Array.isArray(value)) return value[0];
  return null;
}

const yen = (n: number) => n.toLocaleString('ja-JP');

/**
 * 比較軸の値を表示用の文字列にする。
 * 料金は目安として「7,700円〜」（下限のみ）/「6,800〜12,000円」（価格帯）/「無料」に統一する。
 */
export function formatSpec(axis: CompareAxis, value: SpecValue | undefined): string {
  if (value === null || value === undefined) return '—';
  if (axis.type === 'boolean') return value ? 'あり' : 'なし';
  if (axis.type === 'price') {
    if (Array.isArray(value)) return value[0] === 0 ? `無料〜${yen(value[1])}円` : `${yen(value[0])}〜${yen(value[1])}円`;
    if (typeof value === 'number') return value === 0 ? '無料' : `${yen(value)}円〜`;
  }
  if (axis.type === 'number' && typeof value === 'number') return `${value}${axis.unit ?? ''}`;
  return String(value);
}

/** 記事本文との照合に使う施設名のキー（「（」より前、末尾の地域名を除いたもの。最初の語も4文字以上なら使う） */
export function placeNameKeys(name: string): string[] {
  const base = name.split(/[（(]/)[0].trim().replace(/\s*(浜松エリア|浜松駅周辺)$/, '').trim();
  const first = base.split(/\s+/)[0];
  return [base, ...(first !== base && first.length >= 4 && !first.startsWith('浜松市') ? [first] : [])].filter((k) => k.length >= 3);
}

/** 本文（Markdown または HTML）にこの施設の名前が出てくるか */
export function mentionsPlace(text: string, place: Pick<Place, 'name'>): boolean {
  return placeNameKeys(place.name).some((k) => text.includes(k));
}

/**
 * 同じカテゴリの掲載データと比べた特徴を、文章の配列で返す（施設の詳細ページの「ほかと比べると」用）。
 * 値がわかるものだけで順位を数え、2件以上比べられる軸だけを使う。推測や評価の言葉は足さない。
 */
export function comparePlace(place: Place, peers: Place[], axes: CompareAxis[]): string[] {
  const lines: string[] = [];
  for (const axis of axes) {
    const v = place.specs[axis.key];
    if ((axis.type === 'price' || axis.type === 'number') && axis.sort) {
      const n = specNumber(v);
      if (n === null) continue;
      const values = peers.map((p) => specNumber(p.specs[axis.key])).filter((x): x is number => x !== null);
      if (values.length < 2) continue;
      const better = values.filter((x) => (axis.sort === 'asc' ? x < n : x > n)).length;
      const label = axis.sortLabel ?? axis.label;
      lines.push(`${axis.label}：${formatSpec(axis, v)}（値がわかる${values.length}件を「${label}」に並べると${better + 1}番目）`);
    }
  }
  const yes = axes.filter((a) => a.type === 'boolean' && place.specs[a.key] === true);
  for (const axis of yes) {
    const count = peers.filter((p) => p.specs[axis.key] === true).length;
    lines.push(`${axis.label}：あり（掲載中の${peers.length}件のうち${count}件が「あり」）`);
  }
  return lines;
}

/**
 * 記事の本文（HTML）に名前が出てくる施設と、relatedArticles にその記事を挙げている施設を返す。
 * 記事から詳細ページへの内部リンクに使う（広告ボタンは出さない）。
 * 名前は「（」より前を使い、末尾の「浜松エリア」などを除く。最初の語（4文字以上、「浜松市」で始まらないもの）でも照合する。
 */
export function getPlacesInArticle(slug: string, html: string): { place: Place; section: SectionKey }[] {
  const text = html.replace(/<[^>]+>/g, '');
  const keys = placeNameKeys;
  const result: { place: Place; section: SectionKey }[] = [];
  for (const [section, list] of Object.entries(bySection) as [SectionKey, Place[]][]) {
    for (const place of list) {
      if (place.relatedArticles?.includes(slug) || keys(place.name).some((k) => text.includes(k))) result.push({ place, section });
    }
  }
  return result;
}
