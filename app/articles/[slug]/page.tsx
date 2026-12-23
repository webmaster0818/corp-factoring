import Link from "next/link";
import { FEE_COMPANY_COUNT } from "@/data/feeIndex";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PickupPr, PICKUP_ARTICLE_SLUGS } from "@/components/PickupPr";
import { getAllArticleSlugs, getArticleBySlug, getAllArticles } from "@/lib/articles";
import { factoringCompanies, feeRange } from "@/data/companies";
import { getTopicForArticle, getRelatedSlugs } from "@/data/topics";
import { DEFAULT_OG_IMAGES } from "@/lib/og";
import { toJaDate } from "@/lib/pageDates";
import { ConditionTable } from "@/components/ConditionTable";
import { SUBPAGE_SLUGS } from "@/data/subPages";
import { HOURS_LINK_SLUGS } from "@/data/hoursPages";

export async function generateStaticParams() {
  const slugs = getAllArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "記事が見つかりません",
      description: "お探しの記事は見つかりませんでした。",
    };
  }

  return {
    // サイト名はルートlayoutの title.template（%s｜ファクタリング比較ナビ）で付与されるため、ここでは付けない（二重付与の解消）
    title: article.title,
    description: article.description ?? `${article.title}について、公式情報や公的資料をもとに解説しています。`,
    alternates: {
      canonical: `/articles/${slug}`,
    },
    openGraph: {
      title: `${article.title}｜ファクタリング比較ナビ`,
      description: article.description ?? `${article.title}について、公式情報や公的資料をもとに解説しています。`,
      type: "article",
      url: `https://corp-factoring.com/articles/${slug}/`,
      images: DEFAULT_OG_IMAGES,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  // Get related articles from the same topic cluster (deterministic)
  const topic = getTopicForArticle(slug);
  const allArticles = getAllArticles();
  const articleBySlug = new Map(allArticles.map((a) => [a.slug, a]));
  const relatedArticles = getRelatedSlugs(slug, 6)
    .map((s) => articleBySlug.get(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  // Rotate company links deterministically per article so all 16 companies
  // receive internal links (previously only the top 3 were ever linked)
  const slugHash = [...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0);
  const start = slugHash % factoringCompanies.length;
  const topCompanies = Array.from(
    { length: 3 },
    (_, i) => factoringCompanies[(start + i) % factoringCompanies.length]
  );

  // 本文に登場する会社の個別ページ（口コミ・評判・公式確認値）への内部リンク。
  // 社名の誤検出を避けるため、会社ごとの検出語を明示する（例: 「No.1」は「株式会社No.1」のみ）。
  const MENTION_ALIASES: { [slug: string]: string[] } = {
    no1: ["株式会社No.1"],
    try: ["ファクタリングのTRY"],
    ebank: ["いーばんく", "アクシアプラス"],
    pmg: ["PMG", "ピーエムジー"],
    "mf-earlypayment": ["Money Forward 早期入金", "マネーフォワード早期入金", "マネーフォワード 早期入金"],
    "yen-today": ["¥Today", "エントゥデイ"],
    // 2026年10月31日 新規掲載12社
    msfj: ["MSFJ"],
    levanta: ["レバンタ"],
    "trust-gateway": ["トラストゲートウェイ"],
    bion: ["バイオン"],
    rfd: ["RFD株式会社", "RFD"],
    "owl-keizai": ["アウル経済"],
    "invoice-pay": ["インボイスPay", "インボイスペイ", "InvoicePay"],
    "kaipoke-early": ["カイポケ早期入金", "カイポケ"],
    urikakedo: ["うりかけ堂", "売掛堂"],
    kaisoku: ["買速"],
    olta: ["OLTA", "オルタ"],
    "gmo-btob-hayabarai": ["GMO BtoB早払い", "BtoB早払い"],
    // 2026年11月1日 新規掲載7社
    goodplus: ["GoodPlus", "グッドプラス"],
    "next-one": ["ネクストワン", "Next One"],
    kkt: ["KKT株式会社", "KKT（ケーケーティー）", "ケーケーティー"],
    coolpay: ["CoolPay", "クールペイ"],
    "factoring-zero": ["ファクタリングZERO"],
    "nishinihon-factor": ["西日本ファクター"],
    "jigyoshikin-agent": ["事業資金エージェント"],
    // 2026年11月3日 新規掲載4社（「ウィット」は運営会社名としても出るが、同じ会社のため検出してよい）
    escom: ["エスコム"],
    wit: ["ウィット"],
    kensetsukun: ["けんせつくん"],
    factors: ["ファクターズ"],
    // 2026年11月6日 新規掲載6社
    "kensetsu-pay": ["建設Pay"],
    bizpay: ["ビジペイ"],
    "chatwork-sakibarai": ["Chatwork 先払い", "Chatwork先払い"],
    "mufg-factor": ["三菱ＵＦＪファクター", "三菱UFJファクター"],
    "ricoh-lease": ["リコーリース"],
    medley: ["メドレー早期資金サポート"],
    // 2026年11月10日 新規掲載6社
    "three-s": ["スリーエス"],
    sokuderu: ["ソクデル"],
    jps: ["JPS"],
    "fps-medical": ["FPSメディカル", "アクリーティブ"],
    progress: ["プログレス", "株式会社Progress"],
    jbl: ["JBL", "売掛金PAY"],
  };
  const articleText = article ? article.content.replace(/<[^>]+>/g, " ") : "";
  // 「59社」は2026年11月10日時点の集計の母数。リンク文言だけに出る記事には時点の注記を出さない
  const usesSurvey59 = article ? article.content.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, " ").replace(/<[^>]+>/g, " ").includes("59社") : false;
  const mentionedCompanies = article
    ? factoringCompanies.filter((c) => {
        const words = MENTION_ALIASES[c.slug] ?? [c.name];
        return words.some((w) => articleText.includes(w));
      })
    : [];

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="text-2xl font-bold text-gray-900">記事が見つかりません</h1>
          <p className="mt-4 text-gray-600">お探しの記事は存在しないか、削除された可能性があります。</p>
          <Link href="/articles" className="mt-6 inline-block text-blue-600 hover:underline">
            → 記事一覧に戻る
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* ページ見出し（写真なし・文字で構成） */}
      <header className="page-head">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-9 sm:pb-11">
          <nav className="crumbs mb-7">
            <Link href="/">
              ホーム
            </Link>
            {" > "}
            <Link href="/articles">
              コラム
            </Link>
            {topic && (
              <>
                {" > "}
                <Link href={`/topics/${topic.slug}`}>
                  {topic.name}
                </Link>
              </>
            )}
            {" > "}
            <span className="text-gray-600">{article.title.slice(0, 30)}...</span>
          </nav>
          <p className="page-label mb-3">{topic ? topic.name : "コラム"}</p>
          <h1 className="text-[23px] sm:text-[30px] font-bold text-ink leading-[1.5] tracking-[0.01em] mb-5">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500">
            {article.dateModified && <span className="num">更新日: {toJaDate(article.dateModified)}</span>}
            {article.keyword && (
              <span className="bg-white border border-line text-ink/80 text-xs font-medium px-2.5 py-0.5 rounded-sm">
                {article.keyword}
              </span>
            )}
          </div>
          {usesSurvey59 && (
            <p className="mt-4 text-xs leading-relaxed text-gray-600">
              本文の「59社」の集計は、2026年11月10日時点の掲載会社を数えたものです。2026年12月14日に掲載した5社（日本資金支援センター・三共サービス・FIKS・共栄サポート・SoKuMo）は、59社の集計に入れていません。現在の掲載{FEE_COMPANY_COUNT}社の公式表示は<Link href="/fees/" className="text-blue-600 underline">手数料の比較</Link>で確認できます。
            </p>
          )}
        </div>
      </header>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10">
        <article>
          {PICKUP_ARTICLE_SLUGS.includes(slug) && <PickupPr className="mb-8" />}
          <ConditionTable articleSlug={slug} />

          <div
            className="prose prose-gray max-w-none
              prose-headings:text-gray-900 prose-headings:font-bold
              prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-gray-200
              prose-h3:text-lg prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
              prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-gray-900
              prose-ul:my-4 prose-li:text-gray-700
              prose-table:border-collapse prose-th:bg-gray-100 prose-th:p-3 prose-td:p-3 prose-td:border prose-td:border-gray-200
              prose-blockquote:border-l-4 prose-blockquote:border-blue-400 prose-blockquote:bg-blue-50 prose-blockquote:p-4 prose-blockquote:rounded-r-lg
              prose-hr:my-8"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>

        {/* この記事に登場する会社の個別ページ */}
        {mentionedCompanies.length > 0 && (
          <section className="mt-12 bg-white border border-gray-200 rounded-md p-6">
            <h2 className="section-title section-title-sm mb-4">この記事に登場する会社の口コミ・評判</h2>
            <p className="text-xs text-gray-500 mb-4">各社のページでは、公式サイトで確認した手数料・入金スピード・会社概要と、口コミの出典を掲載しています。掲載情報には確認日を記載しています。</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {mentionedCompanies.map((c) => (
                <li key={c.slug}>
                  <Link href={`/companies/${c.slug}/`} className="text-blue-600 hover:underline">{c.name}の口コミ・評判・手数料 →</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* おすすめファクタリング会社 */}
        <section className="mt-12">
          <h2 className="section-title section-title-sm mb-5">
            おすすめファクタリング会社
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topCompanies.map((company) => (
              <Link
                key={company.slug}
                href={`/companies/${company.slug}`}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm hover:border-[#1B3A5C]/30 transition group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#1B3A5C] transition">
                    {company.name}
                  </h3>
                  {/* ★は companies.ts の rating（3月モックアップの値・出典なし）だったため非表示（2026-10-14） */}
                </div>
                <p className="text-xs text-gray-500 mb-2">
                  手数料 {company.fees.max > 0 ? `${feeRange(company.fees)}` : company.fees.min > 0 ? `${company.fees.min}%〜（上限は要問い合わせ）` : "要見積もり"} ／ {company.speed}
                </p>
                <span className="text-xs text-[#1B3A5C] font-medium group-hover:underline">
                  詳細を見る →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mt-12 bg-[#1B3A5C] rounded-md p-8 text-white text-center">
          <h2 className="text-xl font-bold mb-3">
            条件に合うファクタリング会社を診断できます
          </h2>
          <p className="text-blue-200 mb-6 text-sm">
            いくつかの質問に回答すると、条件に合うファクタリング会社を表示します
          </p>
          <Link
            href="/#diagnosis"
            className="inline-block bg-cta text-white px-8 py-3 rounded-md font-bold text-sm hover:bg-cta-hover transition"
          >
            無料診断を始める →
          </Link>
        </div>

        {/* 手数料記事 → /fees/ データ資産への導線（手数料クラスタの相互リンク） */}
        {slug.includes("tesuryo") && (
          <section className="mt-12 bg-soft border border-line rounded-md p-6">
            <h2 className="section-title section-title-sm mb-4">{FEE_COMPANY_COUNT}社の手数料を公式サイトの確認データで比較できます</h2>
            <p className="text-sm text-gray-700 mb-4">
              各社の手数料（2社間・3社間の公表値）は、当サイトが各社の公式サイトを1件ずつ確認して掲載しています。会社ごとの手数料は、以下の比較表でご確認いただけます。
            </p>
            <Link href="/fees/" className="inline-block bg-[#1B3A5C] text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:opacity-90 transition">
              {FEE_COMPANY_COUNT}社の手数料比較表を見る →
            </Link>
          </section>
        )}

        {/* 会社別ページへの導線（審査落ち→各社の審査ページ／土日→各社の営業時間ページ） */}
        {(slug === "article-factoring-shinsa-ochita" || slug === "article-factoring-donichi") && (() => {
          const isShinsa = slug === "article-factoring-shinsa-ochita";
          const sub = isShinsa ? "shinsa" : "eigyo-jikan";
          const allowed = isShinsa ? SUBPAGE_SLUGS : HOURS_LINK_SLUGS;
          const list = factoringCompanies.filter((c) => allowed.includes(c.slug));
          return (
            <section className="mt-12">
              <h2 className="section-title section-title-sm mb-4">
                {isShinsa ? "会社別の審査（審査時間・必要書類・審査落ちの理由）" : "会社別の営業時間・土日祝の対応"}
              </h2>
              <p className="text-sm text-gray-700 mb-3">
                {isShinsa
                  ? `各社の公式サイトで確認した審査時間・必要書類と、公式の記載から分かる対象外になる条件を、会社ごとのページにまとめています（${list.length}社）。`
                  : `各社の公式サイトで確認した営業時間・受付時間と、土日祝の扱いを、会社ごとのページにまとめています（${list.length}社）。`}
              </p>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1 text-sm">
                {list.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/companies/${c.slug}/${sub}/`} className="text-blue-600 underline">
                      {c.name}の{isShinsa ? "審査" : "営業時間"}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })()}

        {/* 関連記事 */}
        {relatedArticles.length > 0 && (
          <section className="mt-12">
            <h2 className="section-title section-title-sm mb-4">
              関連記事
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/articles/${related.slug}`}
                  className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm hover:border-[#1B3A5C]/30 transition group"
                >
                  {related.keyword && (
                    <span className="inline-block bg-[#1B3A5C]/10 text-[#1B3A5C] text-xs font-medium px-2.5 py-1 rounded-sm mb-3">
                      {related.keyword}
                    </span>
                  )}
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#1B3A5C] transition leading-snug mb-2">
                    {related.title}
                  </h3>
                  <span className="text-xs text-[#1B3A5C] font-medium group-hover:underline">
                    記事を読む →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back to articles */}
        <div className="mt-8 text-center space-x-6">
          {topic && (
            <Link
              href={`/topics/${topic.slug}`}
              className="text-[#1B3A5C] hover:underline text-sm font-medium transition"
            >
              {topic.name}の記事一覧を見る →
            </Link>
          )}
          <Link
            href="/articles"
            className="text-gray-500 hover:text-gray-700 text-sm transition"
          >
            ← コラム一覧に戻る
          </Link>
        </div>
      </main>

      <Footer />

      {/* パンくずリスト構造化データ（JSON-LD） */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": topic
              ? [
                  { "@type": "ListItem", "position": 1, "name": "ホーム", "item": "https://corp-factoring.com/" },
                  { "@type": "ListItem", "position": 2, "name": "コラム", "item": "https://corp-factoring.com/articles/" },
                  { "@type": "ListItem", "position": 3, "name": topic.name, "item": `https://corp-factoring.com/topics/${topic.slug}/` },
                  { "@type": "ListItem", "position": 4, "name": article.title, "item": `https://corp-factoring.com/articles/${slug}/` },
                ]
              : [
                  { "@type": "ListItem", "position": 1, "name": "ホーム", "item": "https://corp-factoring.com/" },
                  { "@type": "ListItem", "position": 2, "name": "コラム", "item": "https://corp-factoring.com/articles/" },
                  { "@type": "ListItem", "position": 3, "name": article.title, "item": `https://corp-factoring.com/articles/${slug}/` },
                ],
          }),
        }}
      />

      {/* 記事構造化データ（JSON-LD） */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": article.title,
            "description": `${article.title}について、公式情報や公的資料をもとに解説しています。`,
            ...(article.datePublished ? { "datePublished": article.datePublished } : {}),
            ...(article.dateModified ? { "dateModified": article.dateModified } : {}),
            "author": {
              "@type": "Organization",
              "name": "ファクタリング比較ナビ",
              "url": "https://corp-factoring.com/about",
            },
            "publisher": {
              "@type": "Organization",
              "name": "ファクタリング比較ナビ",
              "logo": {
                "@type": "ImageObject",
                "url": "https://corp-factoring.com/images/logo.png",
              },
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://corp-factoring.com/articles/${slug}`,
            },
          }),
        }}
      />

      {/* FAQ構造化データ（JSON-LD） */}
      {article.faqs && article.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": article.faqs.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer,
                },
              })),
            }),
          }}
        />
      )}
    </div>
  );
}
