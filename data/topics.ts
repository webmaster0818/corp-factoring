export interface TopicGroup {
  heading: string;
  description: string;
  slugs: string[];
}

export interface Topic {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string[];
  summary?: {
    heading: string;
    head: string[];
    rows: { cells: string[]; href: string }[]; // 1列目を href の記事へリンクする
    points: string[];
    sources: { label: string; url: string }[];
    note: string;
  }; // 記事一覧の前に出す早見表
  groups: TopicGroup[];
}

export const topics: Topic[] = [
  {
    slug: "gyoushu",
    name: "業種別ファクタリング",
    title: "業種別ファクタリング活用ガイド｜建設・運送・医療・IT・飲食など25業種",
    description:
      "建設業・運送業・医療介護・IT・飲食店など業種ごとのファクタリング活用法を解説。業種特有の入金サイト、債権の特徴、審査で確認されるポイントと、業種に適したサービスの選び方を掲載しています。",
    intro: [
      "ファクタリングの利用方法は、業種によって大きく異なります。建設業のように工事代金の入金サイトが長い業種、診療報酬・介護報酬のように公的機関への債権を持つ業種、フリーランスのように少額の債権が中心の業種では、適したサービスも手数料の相場も異なります。",
      "このページでは、当サイトの業種別の記事を一覧で掲載しています。自社の業種に近い記事から順にご覧ください。",
    ],
    groups: [
      {
        heading: "建設・製造・物流",
        description: "入金サイトが長く、ファクタリングの利用が最も多い業種です。",
        slugs: [
          "article-factoring-hitori-oyakata",
          "article-factoring-kensetsu",
          "article-factoring-seizou",
          "article-factoring-unsou",
          "article-factoring-butsuryuu",
        ],
      },
      {
        heading: "医療・介護",
        description: "診療報酬・介護報酬債権を入金前に資金化する方法と、選び方を解説しています。",
        slugs: [
          "article-factoring-shougai-fukushi",
          "article-factoring-houmon-kango",
          "article-factoring-iryou",
          "article-factoring-kaigo",
          "article-factoring-clinic-kaigyou",
        ],
      },
      {
        heading: "IT・Web・広告",
        description: "請求書1枚から利用できるオンライン型のサービスに適した業種です。",
        slugs: [
          "article-factoring-it",
          "article-factoring-sysdev",
          "article-factoring-saas",
          "article-factoring-ec",
          "article-factoring-koukoku",
          "article-factoring-influencer",
        ],
      },
      {
        heading: "店舗・サービス業",
        description: "売上があるにもかかわらず手元資金が不足する場合の活用方法を解説します。",
        slugs: [
          "article-factoring-insyoku",
          "article-factoring-kouri",
          "article-factoring-biyoushitsu",
          "article-factoring-juku",
          "article-factoring-delivery",
        ],
      },
      {
        heading: "その他の業種・法人形態",
        description: "人材派遣・農業・不動産・NPO・士業など、個別の事情がある業種です。",
        slugs: [
          "article-factoring-jinzai",
          "article-factoring-nougyou",
          "article-factoring-fudousan",
          "article-yachin-factoring",
          "article-factoring-npo",
          "article-factoring-shigyou",
          "article-factoring-ootedaikigyou",
        ],
      },
      {
        heading: "業種別の総合ガイド",
        description: "ファクタリングに適した業種を全体的に把握したい方向けの記事です。",
        slugs: ["article-factoring-gyoushu-guide"],
      },
    ],
  },
  {
    slug: "hikaku",
    name: "比較・おすすめ",
    title: "ファクタリングと融資・手形割引・でんさいの違い｜資金調達の手段と会社の選び方",
    description:
      "ファクタリングと手形割引・でんさい割引・ABL・融資の違いを、資金にするもの・取引先が払えないときの負担・費用で比べた早見表です。手形割引は年8.85%（貸金業者・金融庁の集計）で買い戻し義務あり、ファクタリングは売買で原則なし。会社の選び方の記事も掲載しています。",
    intro: [
      "「どのファクタリング会社を選ぶか」と「ファクタリングが適した手段か」は、分けて検討する必要があります。手数料のみで選ぶと入金スピードや必要書類の条件が合わない場合があり、ファクタリングの利用を前提にすると、融資のほうが費用を抑えられるケースを見落とすおそれがあります。",
      "このページでは、サービスを比較する記事と、他の資金調達手段との違いを解説した記事を掲載しています。比較表で全体像を把握したうえで、個別の記事をご覧いただくことをおすすめします。",
    ],
    summary: {
      heading: "ファクタリング・手形割引・でんさい割引・ABL・融資の違い（早見表）",
      head: ["手段", "資金にするもの", "取引先が払えないとき", "費用"],
      rows: [
        { cells: ["ファクタリング", "売掛金（請求書）を売る", "買い戻しの義務がない契約が一般的", "手数料。売掛金の額に対する割合で表す"], href: "/articles/article-factoring-toha/" },
        { cells: ["手形割引", "受け取った手形を期日前に換金する", "利用者が買い戻す", "割引料。期日までの日数に応じた年率で表す（貸金業者は年8.85%）"], href: "/articles/article-factoring-vs-tegata/" },
        { cells: ["でんさい割引", "電子記録債権（でんさい）を期日前に換金する", "利用者が買い戻す", "割引料。率は金融機関と利用者の信用力で異なる"], href: "/articles/article-factoring-vs-densai/" },
        { cells: ["ABL", "売掛金や在庫を担保に借りる", "利用者が返済する", "利息（利息制限法の上限は元本100万円以上で年15%）"], href: "/articles/article-factoring-vs-abl/" },
        { cells: ["銀行融資", "資産を売らずに借りる", "利用者が返済する", "利息。率は金融機関の審査で決まる"], href: "/articles/article-factoring-vs-ginkou/" },
      ],
      points: [
        "手数料と年率は、そのまま比べられません。年8.85%の手形割引を90日使うと、費用は額面の約2.2%です。同じ90日で手数料10%のファクタリングは、年率にすると約41%になります。",
        "費用を抑えたい場合は、手形割引・でんさい割引・融資が候補です。取引先の倒産による損失を避けたい場合や、入金を急ぐ場合は、ファクタリングが候補になります。",
        "契約書の名前がファクタリングでも、買い戻しの義務がある取引は貸付けとみなされることがあります。契約前に条項を確かめてください。",
      ],
      sources: [
        { label: "金融庁「ファクタリングの利用に関する注意喚起」", url: "https://www.fsa.go.jp/user/factoring.html" },
        { label: "金融庁「貸金業関係資料集」貸付種別貸付金利（PDF）", url: "https://www.fsa.go.jp/status/kasikin/20261126/01.pdf" },
        { label: "利息制限法（e-Gov法令検索）", url: "https://laws.e-gov.go.jp/law/329AC0000000100" },
      ],
      note: "年8.85%は、貸金業者の手形割引の平均貸付金利（2026年3月末）です。90日分の費用と年率は当サイトの計算です（2026年12月17日確認）。",
    },
    groups: [
      {
        heading: "おすすめ・ランキング・口コミ",
        description: "目的別にサービスを絞り込みたい方向けの記事です。",
        slugs: [
          "article-factoring-hikaku",
          "article-factoring-sokujitsu-osusume",
          "article-online-factoring",
          "article-seikyusho-kaitori",
          "article-factoring-kuchikomi",
        ],
      },
      {
        heading: "他の資金調達手段との違い",
        description: "融資・手形・でんさい等との費用や条件の違いを比較しています。",
        slugs: [
          "article-factoring-vs-shinyou-hoken",
          "article-urikake-hosho-hikaku",
          "article-factoring-vs-ginkou",
          "article-shinyou-hoshou-kyoukai",
          "article-factoring-vs-business-loan",
          "article-factoring-vs-abl",
          "article-zaiko-factoring",
          "article-factoring-vs-densai",
          "article-factoring-vs-tegata",
          "article-factoring-vs-genkinka",
          "article-factoring-vs-card-barai",
          "article-factoring-vs-rbf",
          "article-factoring-hojokin-chigai",
          "article-factoring-kyuuryo-chigai",
          "article-factoring-maebarai",
        ],
      },
      {
        heading: "契約方式の違い",
        description: "2社間・3社間、一括・個別、クラウド型の選び方を解説します。",
        slugs: [
          "article-factoring-2sha-3sha",
          "article-factoring-ikkatsu-kobetsu",
          "article-factoring-cloud",
        ],
      },
      {
        heading: "乗り換え",
        description: "現在の契約の手数料を見直したい方向けの記事です。",
        slugs: ["article-factoring-norikae"],
      },
    ],
  },
  {
    slug: "kojin",
    name: "個人事業主・フリーランス",
    title: "個人事業主・フリーランスの資金調達ガイド｜ファクタリング・融資・補助金",
    description:
      "個人事業主・フリーランス向けの資金調達方法を解説しています。少額に対応したファクタリング、日本政策金融公庫・制度融資・ビジネスローン、補助金、資金繰り表の作り方まで、事業規模に応じた方法を掲載しています。",
    intro: [
      "個人事業主の資金調達は、法人とは条件が異なります。銀行のプロパー融資は審査に通りにくい一方で、日本政策金融公庫・制度融資・少額のファクタリングなど、個人事業主が利用しやすい選択肢もあります。",
      "このページでは、資金が必要な時期と金額の観点から記事を整理しています。当日・翌日に資金が必要な場合はファクタリング、1か月以上先の資金であれば融資・補助金というように、使い分けるのが基本です。",
    ],
    groups: [
      {
        heading: "個人事業主×ファクタリング",
        description: "少額・即日入金など、個人事業主に多い利用方法を解説します。",
        slugs: [
          "article-factoring-kojin-jigyonushi",
          "article-factoring-kojin-kakutei",
          "article-factoring-shougaku",
          "article-seikyusho-genkinkan",
        ],
      },
      {
        heading: "融資・公庫・ビジネスローン",
        description: "金利を重視して検討する、中期の資金調達方法です。",
        slugs: [
          "article-kojin-shikin-chotatsu",
          "article-sogyo-yushi",
          "article-sogyo-shikin-chotatsu",
          "article-jigyo-shokei-yushi",
          "article-kariire-risoku-keisan",
          "article-proper-yushi",
          "article-touza-kashikoshi",
          "article-unten-shikin-yushi",
          "article-ginkou-yushi-shinsa",
          "article-ginkou-kakuzuke",
          "article-kariire-gendogaku",
          "article-ginkou-karikae",
          "article-ginkou-tanpo",
          "article-kariire-izondo",
          "article-nonbank-toha",
          "article-tanki-choki-kariirekin",
          "article-risuke-ginkou",
          "article-saimu-chouka-yushi",
          "article-setsubi-toushi-shikin",
          "article-shouyo-shikin",
        ],
      },
      {
        heading: "資金繰り改善",
        description: "資金不足を防ぐための管理方法と、足りなくなりそうなときの対策を解説します。",
        slugs: [
          "article-shikinguri-toha",
          "article-freelance-shikin",
          "article-shikin-short-taisaku",
        ],
      },
    ],
  },
  {
    slug: "kiso",
    name: "基礎知識・審査・法律",
    title: "ファクタリングの基礎知識｜仕組み・手数料・審査・法律・税務の解説",
    description:
      "ファクタリングの仕組み・手数料相場・審査基準から、違法業者の見分け方・債権譲渡登記・取適法（旧下請法）などの法律、仕訳・消費税などの税務会計まで、契約前に確認しておくべき事項を解説しています。",
    intro: [
      "ファクタリングは利便性の高いサービスですが、手数料の相場や違法業者の見分け方を把握せずに契約すると、不利な条件で契約してしまうおそれがあります。特に、給与ファクタリングを装った貸付や、相場を大きく超える手数料には注意が必要です。",
      "このページでは、基礎、利用の流れ、手数料・審査、法律・安全性、税務会計の順に記事を掲載しています。初めて利用する方は上から順に、契約を控えている方は法律・安全性の項目からご覧ください。",
    ],
    groups: [
      {
        heading: "はじめての方へ",
        description: "ファクタリングの仕組みと、メリット・デメリットを解説します。",
        slugs: [
          "article-factoring-toha",
          "article-factoring-merit-demerit",
          "article-factoring-hajimete",
          "article-factoring-faq",
          "article-factoring-urikakekin",
        ],
      },
      {
        heading: "利用の流れ・書類・スピード",
        description: "申込から入金までの実務を解説します。",
        slugs: [
          "article-factoring-24jikan-yakan",
          "article-factoring-line-kanketsu",
          "article-factoring-aimitsumori",
          "article-factoring-nenmatsu-nenshi",
          "article-factoring-kaigyoutodoke-nashi",
          "article-factoring-seikyusho-kakikata",
          "article-factoring-kessansho-fuyou",
          "article-factoring-tsucho-nashi",
          "article-factoring-site-120nichi",
          "article-factoring-kakutei-shinkokusho-nashi",
          "article-factoring-mooshikomi-nagare",
          "article-factoring-hitsuyou-shorui",
          "article-factoring-seikyusho-nomi",
          "article-factoring-keiyaku",
          "article-factoring-kaiyaku",
          "article-factoring-nyuukin-jikan",
          "article-factoring-sokujitsu",
          "article-factoring-donichi",
          "article-factoring-fukusu",
          "article-factoring-keizoku-riyou",
          "article-factoring-ooguchi",
        ],
      },
      {
        heading: "手数料",
        description: "手数料の相場の把握と交渉により、総費用は大きく変わります。",
        slugs: [
          "article-factoring-kakeme-nenritsu",
          "article-factoring-tesuryo-koushou",
          "article-factoring-koushiki-data",
        ],
      },
      {
        heading: "審査",
        description: "審査で確認されるポイントと、審査に通らなかった場合の対処法を解説します。",
        slugs: [
          "article-factoring-urikakesaki-kojin",
          "article-factoring-shoki-torihiki",
          "article-factoring-blacklist-saimuchouka",
          "article-factoring-shinsetsu-houjin",
          "article-factoring-urikakesaki-shinsa",
          "article-factoring-shinsa-nashi",
          "article-factoring-shinsa",
          "article-factoring-shinsa-amai",
          "article-factoring-shinsa-ochita",
          "article-factoring-ai-shinsa",
          "article-factoring-shinyou-jouhou",
          "article-factoring-akaji",
          "article-factoring-bareru",
        ],
      },
      {
        heading: "ファクタリングの種類・仕組み",
        description: "注文書・将来債権・リバースなど、応用的な類型を解説します。",
        slugs: [
          "article-factoring-shurui",
          "article-po-finance-hikaku",
          "article-factoring-kenshu-mae",
          "article-factoring-chuumonsho",
          "article-factoring-shourai-saiken",
          "article-factoring-non-recourse",
          "article-factoring-shoufuri",
          "article-factoring-reverse",
          "article-factoring-kokusai",
          "article-factoring-eigo",
        ],
      },
      {
        heading: "法律・安全性・トラブル対策",
        description: "違法業者を避け、契約上のトラブルを防ぐための知識を解説します。",
        slugs: [
          "article-factoring-kaisha-shurui",
          "article-factoring-yatte-ikenai",
          "article-factoring-jiko-hasan",
          "article-factoring-shiharai-okure",
          "article-factoring-tasha-riyouchu",
          "article-factoring-sashiosae",
          "article-factoring-ginkou-yuushi-eikyou",
          "article-factoring-ihou",
          "article-factoring-sagi",
          "article-factoring-trouble",
          "article-factoring-yametai",
          "article-factoring-soshou",
          "article-factoring-bengoshi",
          "article-factoring-minpou",
          "article-factoring-kashikingyou",
          "article-factoring-risoku-seigen",
          "article-factoring-kinyuuchou",
          "article-factoring-shitaukehou",
          "article-factoring-hansha",
          "article-factoring-kyuuryo-gisou",
          "article-factoring-nijuujouto",
          "article-factoring-saiken-touki",
          "article-factoring-rentai-hoshou",
          "article-factoring-keiei-hoshou",
          "article-factoring-tanpo",
          "article-factoring-kojinjouhou",
          "article-factoring-mynumber",
          "article-factoring-urikakesaki-tousan",
          "article-urikakekin-kaishu-funou",
          "article-tegata-fuwatari",
          "article-yuzu-tegata",
          "article-tokubetsu-seisan",
          "article-heizonteki-saimu-hikiuke",
          "article-shiteki-seiri",
          "article-keiei-safety-kyosai",
          "article-saiken-kaishu-gyousha",
          "article-saiken-kaishu-bengoshi-hiyou",
          "article-furyou-saiken",
          "article-yoshin-shinsa",
          "article-urikakekin-nenreihyo",
          "article-factoring-gaisha-tousan",
        ],
      },
      {
        heading: "資金が足りないとき",
        description: "給料・外注費・税金などの支払いに間に合わない場合に、今日・今週できることを整理しています。",
        slugs: [
          "article-factoring-kyuryo-haraenai",
          "article-shiharai-maniawanai",
          "article-shikin-short-taisaku",
          "article-kanka-no-yuyo",
          "article-souki-keiei-kaizen-keikaku",
          "article-nintei-shien-kikan",
          "article-gaichuhi-haraenai",
        ],
      },
      {
        heading: "税務・会計・資金繰り",
        description: "仕訳・消費税の扱いから資金繰りの改善までを解説します。",
        slugs: [
          "article-factoring-invoice-mitouroku",
          "article-factoring-kanjokamoku",
          "article-factoring-kessansho",
          "article-keijo-rieki-minus",
          "article-nouzei-shikin",
          "article-factoring-houjinzei",
          "article-factoring-shouhizei",
          "article-factoring-inshizei",
          "article-factoring-zeikin",
          "article-factoring-cash-flow",
          "article-factoring-shikinguri",
          "article-factoring-tousan-boushi",
          "article-yakusoku-tegata-haishi",
          "article-uketori-tegata",
          "article-kashidaore-hikiatekin",
          "article-kaikakekin",
          "article-unten-shikin-keisan",
          "article-tegata-site",
          "article-tegata-toritate",
          "article-assyuku-kicho-hojokin",
          "article-akaji-keiei",
        ],
      },
    ],
  },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getTopicForArticle(articleSlug: string): Topic | undefined {
  return topics.find((t) =>
    t.groups.some((g) => g.slugs.includes(articleSlug))
  );
}

export function getRelatedSlugs(articleSlug: string, count = 4): string[] {
  const topic = getTopicForArticle(articleSlug);
  if (!topic) return [];
  const group = topic.groups.find((g) => g.slugs.includes(articleSlug));
  if (!group) return [];
  // Same group first (deterministic order), then fill from the rest of the topic
  const sameGroup = group.slugs.filter((s) => s !== articleSlug);
  const restOfTopic = topic.groups
    .filter((g) => g !== group)
    .flatMap((g) => g.slugs)
    .filter((s) => s !== articleSlug);
  return [...sameGroup, ...restOfTopic].slice(0, count);
}
