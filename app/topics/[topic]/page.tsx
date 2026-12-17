import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getAllArticles } from "@/lib/articles";
import { topics, getTopicBySlug } from "@/data/topics";
import { DEFAULT_OG_IMAGES } from "@/lib/og";

export async function generateStaticParams() {
  return topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic: topicSlug } = await params;
  const topic = getTopicBySlug(topicSlug);

  if (!topic) {
    return { title: "ページが見つかりません" };
  }

  return {
    title: topic.title,
    description: topic.description,
    alternates: {
      canonical: `/topics/${topic.slug}`,
    },
    openGraph: {
      title: `${topic.title}｜ファクタリング比較ナビ`,
      description: topic.description,
      type: "website",
      url: `https://corp-factoring.com/topics/${topic.slug}/`,
      images: DEFAULT_OG_IMAGES,
    },
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic: topicSlug } = await params;
  const topic = getTopicBySlug(topicSlug);
  const allArticles = getAllArticles();
  const titleBySlug = new Map(allArticles.map((a) => [a.slug, a.title]));

  if (!topic) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="text-2xl font-bold text-gray-900">ページが見つかりません</h1>
          <Link href="/articles" className="mt-6 inline-block text-blue-600 hover:underline">
            → 記事一覧に戻る
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const articleCount = topic.groups.reduce((n, g) => n + g.slugs.length, 0);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://corp-factoring.com/" },
      { "@type": "ListItem", position: 2, name: "コラム", item: "https://corp-factoring.com/articles/" },
      { "@type": "ListItem", position: 3, name: topic.name, item: `https://corp-factoring.com/topics/${topic.slug}/` },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />

      {/* Breadcrumbs */}
      <div className="bg-soft">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4">
          <nav className="crumbs">
            <Link href="/" className="hover:text-gray-700 transition">
              ホーム
            </Link>
            {" > "}
            <Link href="/articles" className="hover:text-gray-700 transition">
              コラム
            </Link>
            {" > "}
            <span className="text-gray-600">{topic.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="page-head pt-6 pb-10 sm:pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <p className="page-label mb-3">
            {topic.name}の記事一覧（全{articleCount}記事）
          </p>
          <h1 className="text-[24px] sm:text-[30px] font-bold text-ink leading-[1.45] tracking-[0.01em] mb-4">
            {topic.title.split("｜")[0]}
          </h1>
          {topic.intro.map((p, i) => (
            <p key={i} className="text-gray-600 leading-relaxed mb-3">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Topic navigation */}
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="text-gray-500 py-1">他のカテゴリ:</span>
            {topics
              .filter((t) => t.slug !== topic.slug)
              .map((t) => (
                <Link
                  key={t.slug}
                  href={`/topics/${t.slug}`}
                  className="px-3 py-1 bg-white border border-blue-200 rounded-md text-blue-700 hover:bg-blue-100 transition"
                >
                  {t.name}
                </Link>
              ))}
          </div>
        </div>
      </div>

      {/* Article groups */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {topic.summary && (
          <section className="mb-12">
            <h2 className="section-title section-title-sm mb-4">{topic.summary.heading}</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-gray-200">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-200">
                    {topic.summary.head.map((h) => (
                      <th key={h} scope="col" className="px-3 py-2 text-left font-bold text-gray-700">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topic.summary.rows.map((r) => (
                    <tr key={r.href} className="border-b border-gray-100 last:border-0 align-top">
                      {r.cells.map((c, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="px-3 py-2 text-left font-medium whitespace-nowrap">
                            <Link href={r.href} className="text-blue-600 underline">{c}</Link>
                          </th>
                        ) : (
                          <td key={i} className="px-3 py-2 text-gray-700 leading-relaxed">{c}</td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 mt-4 space-y-1.5">
              {topic.summary.points.map((t) => (
                <li key={t} className="text-sm text-gray-800 leading-relaxed">{t}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-gray-500 leading-relaxed">
              {topic.summary.note} 出典：
              {topic.summary.sources.map((x, i) => (
                <span key={x.url}>
                  {i > 0 && "／"}
                  <a href={x.url} target="_blank" rel="nofollow noopener" className="text-blue-600 underline">{x.label}</a>
                </span>
              ))}
            </p>
          </section>
        )}

        {topic.groups.map((group) => (
          <section key={group.heading} className="mb-12">
            <h2 className="section-title section-title-sm mb-3">
              {group.heading}
            </h2>
            <p className="text-gray-600 text-sm mb-5">{group.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.slugs.map((slug) => (
                <Link
                  key={slug}
                  href={`/articles/${slug}`}
                  className="block bg-white rounded-lg border border-gray-200 p-5 hover:shadow-sm hover:border-blue-300 transition"
                >
                  <span className="text-gray-900 font-medium leading-snug">
                    {titleBySlug.get(slug) ?? slug}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}

        {/* CTA to comparison content */}
        <section className="mt-16 bg-white rounded-md border border-gray-200 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            ファクタリング会社の比較
          </h2>
          <p className="text-gray-600 mb-6">
            自社に合うファクタリング会社は、手数料・入金スピード・対応規模の観点から比較いただけます。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/#ranking"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              ファクタリング会社一覧を見る
            </Link>
            <Link
              href="/fees"
              className="px-6 py-3 bg-white border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              手数料を比較する
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
