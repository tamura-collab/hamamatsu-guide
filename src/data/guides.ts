import type { IconName } from '@/components/ui/icons';

/**
 * テーマ別のまとめページ（ハブ）。/guides/<slug> に出力する。
 * 記事は slug で指定し、存在しない slug はビルド時にエラーにする（src/pages/guides/[slug].astro）。
 * 紹介文には記事に書いてある内容だけを使い、新しい事実は足さない。
 */
export interface GuideSection {
  heading: string;
  text: string;
  articles: string[];
  /** 比較ページなどへの案内（任意） */
  links?: { label: string; href: string }[];
}

export interface Guide {
  slug: string;
  title: string;
  /** 一覧・カードに出す短い名前 */
  shortTitle: string;
  description: string;
  lead: string;
  icon: IconName;
  sections: GuideSection[];
}

export const guides: Guide[] = [
  {
    slug: 'living',
    title: '浜松移住・暮らしガイド｜住む場所選びから引越し・ごみ出し・防災まで',
    shortTitle: '移住・暮らし',
    description:
      '浜松への移住・転勤を考えている人と、引越してきたばかりの人のためのまとめページ。新3区の住みやすさ、移住支援、引越し、ごみの出し方、防災、車社会の暮らし、浜松の文化まで、関連記事を目的別に整理しました。',
    lead: '浜松に住むと決めたら、まず知っておきたいことを順番にまとめました。気になるところから読んでみてください。',
    icon: 'home',
    sections: [
      {
        heading: 'まずは浜松を知る',
        text: '面積や人口、気候、産業、2024年に再編された新3区など、浜松の基本と、住む場所を選ぶときのエリアの違いです。',
        articles: ['hamamatsu-basic-info', 'hamamatsu-living-areas', 'hamamatsu-relocation-guide'],
      },
      {
        heading: '引越しの準備と手続き',
        text: '引越し費用を抑えるコツ、大型ごみ（連絡ごみ）の出し方、引越してきてから毎日かかわるごみの分け方です。',
        articles: ['kurasu-moving-hamamatsu', 'hamamatsu-moving-guide', 'hamamatsu-gomi-guide'],
        links: [{ label: '引越し・不用品回収を比較する', href: '/living/moving' }],
      },
      {
        heading: '暮らしのインフラを整える',
        text: '新居のネット回線選び、車社会の浜松での移動手段、新幹線通勤の選択肢、浜松駅周辺で仕事ができる場所です。',
        articles: ['hamamatsu-internet-guide', 'hamamatsu-car-lifestyle', 'hamamatsu-shinkansen-commute', 'hamamatsu-station-coworking'],
        links: [
          { label: '光回線を比較する', href: '/living/internet' },
          { label: '電気・ガスを比較する', href: '/living/energy' },
        ],
      },
      {
        heading: '安心して暮らすために',
        text: '南海トラフ地震・津波・台風への備え、ハザードマップの見方、冬の「遠州のからっ風」との付き合い方です。',
        articles: ['hamamatsu-bousai-guide', 'hamamatsu-karakaze-lifestyle'],
      },
      {
        heading: '浜松の日常と文化',
        text: '地元のスーパー事情や食文化、浜松まつり、「やらまいか」の精神、ものづくりの歴史など、住むと身近になる浜松の文化です。',
        articles: ['hamamatsu-local-supermarket-culture', 'hamamatsu-bbq-food-culture', 'hamamatsu-matsuri-guide', 'hamamatsu-yaramaika', 'hamamatsu-textile-craft-culture'],
      },
    ],
  },
  {
    slug: 'kids',
    title: '浜松の子育てガイド｜遊び場・習い事・教育・イベントのまとめ',
    shortTitle: '子育て',
    description:
      '浜松で子育てをする家族のためのまとめページ。雨の日の室内遊び場、晴れの日の公園、習い事、高校受験や大学などの教育事情、子どもと楽しめるイベントの記事を整理しました。',
    lead: '雨の日も晴れの日も、子どもと過ごす浜松の毎日に役立つ記事をまとめました。',
    icon: 'graduation',
    sections: [
      {
        heading: '週末の遊び場',
        text: '天気に合わせて選べる、屋内の遊び場と屋外の公園・外遊びスポットです。',
        articles: ['hamamatsu-indoor-playgrounds', 'hamamatsu-parks-outdoor'],
        links: [{ label: '雨の日スポットを比較する', href: '/travel/rainy-day' }],
      },
      {
        heading: '習い事と教育',
        text: '英会話やプログラミングなどの習い事の選び方と、高校受験の仕組みや進学先など浜松の教育事情です。',
        articles: ['hamamatsu-kids-school', 'hamamatsu-education-guide'],
        links: [{ label: 'キッズスクール・習い事を比較する', href: '/living/kids-school' }],
      },
      {
        heading: '家族で楽しむイベント',
        text: '子どもの誕生を祝う初凧の風習がある浜松まつりや、季節ごとのイベントです。',
        articles: ['hamamatsu-matsuri-guide', 'hamamatsu-event-calendar', 'hamamatsu-music-city'],
      },
      {
        heading: '子育て世帯の住まい選び',
        text: '子育てしやすいエリアや移住支援、いざというときの防災の備えです。',
        articles: ['hamamatsu-relocation-guide', 'hamamatsu-living-areas', 'hamamatsu-bousai-guide'],
      },
    ],
  },
  {
    slug: 'sightseeing',
    title: '浜松観光ガイド｜定番スポット・浜名湖・北部・グルメ・イベントのまとめ',
    shortTitle: '観光・おでかけ',
    description:
      '浜松を観光で訪れる人のためのまとめページ。浜松城や楽器博物館などの定番スポット、浜名湖・舘山寺、北部の天竜・三ヶ日、浜松餃子やうなぎのグルメ、浜松まつりなどのイベント、モデルコースの記事を整理しました。',
    lead: '初めての浜松でも、何度目かの浜松でも。行き先選びとプランづくりに役立つ記事をまとめました。',
    icon: 'compass',
    sections: [
      {
        heading: '定番の観光スポット',
        text: '浜松城、楽器博物館、エアーパークなどの人気スポットと、家康ゆかりの史跡、音楽のまちの見どころです。',
        articles: ['hamamatsu-sightseeing-top5', 'hamamatsu-ieyasu-shusse', 'hamamatsu-music-city'],
        links: [{ label: '雨の日スポットを比較する', href: '/travel/rainy-day' }],
      },
      {
        heading: '1日の回り方（モデルコース）',
        text: '車なしで公共交通を使う回り方と、浜松駅でレンタカーを借りて回る回り方です。',
        articles: ['hamamatsu-no-car-trip', 'hamamatsu-rentacar-model-course'],
      },
      {
        heading: '浜名湖と北部へ足をのばす',
        text: '浜名湖一周のサイクリング・ドライブ、舘山寺への行き方、天竜浜名湖鉄道で巡る天竜・三ヶ日です。',
        articles: ['hamamatsu-hamaichi-guide', 'hamamatsu-kanzanji-access', 'hamamatsu-tenryu-mikkabi'],
      },
      {
        heading: 'グルメとカフェ',
        text: '浜松餃子・うなぎ・さわやかなど駅から歩いて回れる名物グルメと、駅周辺でひと休みできるカフェです。',
        articles: ['hamamatsu-gourmet-map', 'hamamatsu-station-cafes'],
        links: [{ label: 'ご当地グルメを比較する', href: '/travel/gourmet' }],
      },
      {
        heading: 'イベントに合わせて訪れる',
        text: '5月の浜松まつり、夏の浜名湖の花火大会など、季節ごとのイベントです。',
        articles: ['hamamatsu-event-calendar', 'hamamatsu-matsuri-guide'],
        links: [{ label: 'ホテル・宿泊を比較する', href: '/travel/hotel' }],
      },
    ],
  },
  {
    slug: 'access',
    title: '浜松の交通・移動ガイド｜新幹線・高速バス・レンタカー・駐車場のまとめ',
    shortTitle: '交通・移動',
    description:
      '浜松への行き方と浜松での移動手段をまとめたページ。東京・京都・大阪・名古屋への新幹線と高速バスの使い分け、浜松駅でのレンタカー、駅周辺の駐車場、車なしでの移動の記事を整理しました。',
    lead: '浜松へ来るとき、浜松から出かけるとき、浜松の中で移動するときに役立つ記事をまとめました。',
    icon: 'train',
    sections: [
      {
        heading: '浜松から遠くへ（新幹線・高速バス）',
        text: '東京方面、京都・大阪・名古屋方面への新幹線と高速バス・夜行バスの使い分けと、新幹線通勤の選択肢です。',
        articles: ['hamamatsu-tokyo-access', 'hamamatsu-highway-bus-guide', 'hamamatsu-shinkansen-commute'],
        links: [{ label: '夜行バス・高速バスを比較する', href: '/travel/express-bus' }],
      },
      {
        heading: 'レンタカーで動く',
        text: '浜松駅周辺でのレンタカーの借り方、乗り捨ての注意点、レンタカーで回る観光コースです。',
        articles: ['hamamatsu-rentacar-guide', 'hamamatsu-rentacar-model-course', 'hamamatsu-kanzanji-access'],
        links: [{ label: 'レンタカーを比較する', href: '/travel/car-rental' }],
      },
      {
        heading: '浜松駅周辺の駐車場',
        text: '長時間・送迎・買い物の目的別に選ぶ駐車場と、浜松まちなかPクーポンの使い方です。',
        articles: ['hamamatsu-parking-pcoupon'],
        links: [{ label: '駐車場を比較する', href: '/travel/parking' }],
      },
      {
        heading: '車なしで動く・車を持つか考える',
        text: '遠鉄電車やバスを使った回り方と、浜松で車を持つかどうかを考えるときの交通事情・維持費です。',
        articles: ['hamamatsu-no-car-trip', 'hamamatsu-car-lifestyle'],
      },
    ],
  },
  {
    slug: 'fitness',
    title: '浜松の健康・フィットネスガイド｜ジム・ピラティス・ヨガ・外で体を動かす',
    shortTitle: '健康・フィットネス',
    description:
      '浜松で運動を始めたい人・続けたい人のためのまとめページ。24時間ジムや総合クラブ、市営のトレーニング室の比較、マシンピラティスやホットヨガのスタジオ、ピラティスの基本、湖畔のジョギングや浜名湖のサイクリングまで、関連記事を整理しました。',
    lead: 'ジムに通う、スタジオでレッスンを受ける、外で体を動かす。自分に合う運動の始め方を探してみてください。',
    icon: 'dumbbell',
    sections: [
      {
        heading: 'ジムに通う',
        text: '24時間ジム、プールやサウナのある総合クラブ、女性専用、パーソナル、料金を抑えられる市営のトレーニング室まで、タイプ別に比べられます。',
        articles: ['hamamatsu-gym-guide'],
        links: [{ label: 'ジム・フィットネスを比較する', href: '/living/gym' }],
      },
      {
        heading: 'ピラティス・ヨガを始める',
        text: 'ピラティスとは何か、期待できること・できないこと、自宅でできる基本の動きと、浜松で通えるマシンピラティス・ホットヨガ・オンラインヨガのスタジオです。',
        articles: ['pilates-beginners-guide', 'hamamatsu-yoga-pilates'],
        links: [{ label: 'ピラティス・ヨガを比較する', href: '/living/yoga-pilates' }],
      },
      {
        heading: '外で体を動かす',
        text: '一周約6kmのコースがある佐鳴湖公園など、散歩やジョギングに向いた公園と、浜名湖のまわりを自転車で走るサイクリングです。',
        articles: ['hamamatsu-parks-outdoor', 'hamamatsu-hamaichi-guide'],
      },
    ],
  },
  {
    slug: 'car',
    title: '浜松の車ガイド｜車を持つか・買い替え・売却・カーリース・レンタカー・駐車場',
    shortTitle: '車の持ち方・使い方',
    description:
      '車社会の浜松で、車とどう付き合うかを考えるためのまとめページ。車なしで暮らせるかと維持費、車の売却や買い替え、古い車・多走行車の売り方、カーリース、必要なときだけ借りるレンタカー、浜松駅周辺の駐車場まで、関連記事を整理しました。',
    lead: '持つ・手放す・借りる・停める。浜松での車との付き合い方を、場面ごとにまとめました。',
    icon: 'car',
    sections: [
      {
        heading: '車を持つか考える',
        text: 'どのエリアなら車なしで暮らせるか、車を持つと毎月いくらかかるかなど、浜松の交通事情と維持費です。',
        articles: ['hamamatsu-car-lifestyle'],
      },
      {
        heading: '車を売る・買い替える',
        text: '一括査定・出張査定・廃車買取の違いと選び方、年式の古い車や走行距離の多い車の売り方です。',
        articles: ['car-buying-guide', 'kurasu-car-kaitori-carnext'],
        links: [{ label: '車買取・売却を比較する', href: '/living/car-sell' }],
      },
      {
        heading: 'カーリースで新車に乗る',
        text: '頭金なし・月々定額で新車に乗れるカーリースと購入の違い、全国展開のサービスと浜松の地元店です。',
        articles: ['hamamatsu-car-lease'],
        links: [{ label: 'カーリースを比較する', href: '/living/car-lease' }],
      },
      {
        heading: '必要なときだけ借りる',
        text: '浜松駅周辺のレンタカーの借り方、乗り捨ての注意点、レンタカーで回る観光コースです。',
        articles: ['hamamatsu-rentacar-guide', 'hamamatsu-rentacar-model-course'],
        links: [{ label: 'レンタカーを比較する', href: '/travel/car-rental' }],
      },
      {
        heading: '浜松駅周辺に停める',
        text: '長時間・送迎・買い物の目的別に選ぶ駐車場と、浜松まちなかPクーポンの使い方です。',
        articles: ['hamamatsu-parking-pcoupon'],
        links: [{ label: '駐車場を比較する', href: '/travel/parking' }],
      },
    ],
  },
];

/** 記事が含まれるまとめページ */
export const getGuidesForArticle = (slug: string) => guides.filter((g) => g.sections.some((s) => s.articles.includes(slug)));
