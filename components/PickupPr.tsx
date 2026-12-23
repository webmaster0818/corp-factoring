import Link from "next/link";
import { factoringCompanies, feeRange } from "@/data/companies";

// ピックアップ掲載（有料の PR 枠）。2026-12-23 設置：株式会社No.1／掲載ページは TOP 上部と article-factoring-cash-flow の2ページ。
// 編集上のランキングとは別枠で、順位・評価には影響させない。数値は companies.ts（公式で確認した値）をそのまま使う。
export const PICKUP_SLUG = "no1";
export const PICKUP_ARTICLE_SLUGS = ["article-factoring-cash-flow"];

export function PickupPr({ className = "" }: { className?: string }) {
  const c = factoringCompanies.find((x) => x.slug === PICKUP_SLUG);
  if (!c?.a8Html) return null;
  const specs = [
    { label: "手数料", value: feeRange(c.fees) },
    { label: "入金スピード", value: c.speed },
    { label: "買取可能額", value: "50万円〜3億円" },
  ];
  return (
    <aside aria-label="PR：ピックアップ掲載" className={`bg-white border border-line rounded-lg p-4 sm:p-5 ${className}`}>
      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-gray-600 mb-3">
        <span className="inline-block bg-ink text-white font-bold px-2 py-0.5 rounded-sm">PR</span>
        <span>ピックアップ掲載（広告）</span>
      </p>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8 md:items-center">
        <div className="min-w-0">
          <p className="text-lg font-bold text-ink leading-snug">{c.name}</p>
          <p className="mt-1 text-sm text-gray-700 leading-relaxed">
            2社間・3社間の両方に対応し、他社からの乗り換えも相談できるファクタリング会社です。
          </p>
          <dl className="mt-3 grid grid-cols-3 gap-x-3 sm:flex sm:flex-wrap sm:gap-x-8 num">
            {specs.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="text-[11px] text-gray-500">{s.label}</dt>
                <dd className="text-[13px] sm:text-base font-bold text-ink leading-snug">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:w-[320px]">
          {/* A8 のテキストリンクは改変禁止のため、発行されたままの HTML を置く */}
          <div className="a8-cta [&_a]:!px-4" dangerouslySetInnerHTML={{ __html: c.a8Html }} />
          <p className="mt-2 text-xs text-gray-600 leading-relaxed">{c.adNote}</p>
          <Link href={`/companies/${c.slug}/`} className="mt-1 inline-block text-xs text-blue-600 hover:underline">
            {c.name}の詳細を見る →
          </Link>
        </div>
      </div>
      <p className="mt-3 pt-3 border-t border-line text-[11px] text-gray-500 leading-relaxed">
        手数料・入金スピード・買取可能額は同社公式サイトの表示です。審査内容や契約条件によって異なります。この枠への掲載は、ランキングの順位には影響しません。
      </p>
    </aside>
  );
}
