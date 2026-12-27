import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// felmat 12032 FacLabo（ファクラボ）。2026-12-10 tomomi-2 1580457876936196127・MediaXAI 1580464781876527125（架空情報は載せない）。
// 公式サイト faclabo.net（1ページの LP）で確かめた事実だけ（asp-handoff/faclabo_facts_20261210.md）。公式に無い項目は「記載なし」。
// 掲載64社の集計（feeIndex・条件別の表・記事の社数）には入れていない個別ページ。
const UPDATED = "2026年12月10日"; // faclabo.net・法人番号公表サイトの確認日
const CHECKED_OTHER = "2026年12月28日"; // 同名の別会社（合同会社ファクラボ・www.faclabo.com）の会社サイトの確認日とページの更新日
const AFF_TEXT = "<a href=\"https://t.felmat.net/fmcl?ak=Y12032T.1.S1655212.D138031N\" target=\"_blank\" rel=\"nofollow noopener\">法人特化型ファクタリングサービス【FacLabo（ファクラボ）】</a><img src=\"https://t.felmat.net/fmimp/Y12032T.S1655212.D138031N\" width=\"1\" height=\"1\" alt=\"\" style=\"border:none;\" />";
const AFF_BANNER = "<a href=\"https://t.felmat.net/fmcl?ak=Y12032T.1.A1660327.D138031N\" target=\"_blank\" rel=\"nofollow noopener\"><img src=\"https://t.felmat.net/fmimg/Y12032T.A1660327.D138031N\" width=\"300\" height=\"250\" alt=\"\" border=\"0\" /></a>";

export const metadata: Metadata = {
  title: { absolute: "FacLabo（ファクラボ）の手数料・必要書類・運営会社｜2社間10〜20%・3社間1〜9%を公式で確認｜ファクタリング比較ナビ" },
  description: "FacLabo（ファクラボ・運営：株式会社エスリライフ）の手数料の目安（2社間10〜20%程度・3社間1〜9%程度）、入金スピード、必要書類3点、利用の流れを公式サイトで確認しました。公式サイトに記載のない項目と、表記が分かれている点もまとめています。",
  alternates: { canonical: "/companies/faclabo/" },
};

const info: [string, string][] = [
  ["サービス名", "FacLabo（ファクラボ）"],
  ["運営会社", "株式会社エスリライフ（東京都荒川区町屋3丁目20番1・電話 03-6822-4654）"],
  ["法人番号", "6011501030735（国税庁法人番号公表サイト。所在地は「町屋3丁目20番1-601号」と登録）"],
  ["手数料の目安", "2社間は10〜20%程度、3社間は1〜9%程度（審査通過後に正確な条件を提示）。メインの画像は「手数料 1%〜」"],
  ["審査・相談費用", "0円"],
  ["手数料以外の費用", "「手数料・諸費用は事前に書面で明示」。諸費用の内訳・金額は記載なし"],
  ["取引の形", "2社間・3社間の両方に対応"],
  ["入金スピード", "「お申込みから審査・入金まで最短即日」。申込フォームの下には「審査結果は通常1〜3営業日以内にご連絡」"],
  ["必要書類", "譲渡希望の請求書・直近3か月分の通帳コピー・法人登記簿謄本（詳細は申込後に案内）"],
  ["申込方法", "Web フォーム（約5分）"],
  ["利用できる人", "よくある質問では「法人・個人事業主・フリーランスの方がご利用いただけます」。2社間・3社間の図には「法人専用サービス」とあり、公式サイト内で表記が分かれています"],
  ["その他の表示", "赤字・税滞納OK、担保不要、専任担当者が申込から入金後まで対応"],
];

const sameName: [string, string, string][] = [
  ["運営会社", "株式会社エスリライフ", "合同会社ファクラボ"],
  ["公式サイト", "faclabo.net", "www.faclabo.com"],
  ["所在地", "東京都荒川区町屋3丁目20番1", "東京都中央区日本橋箱崎町20-15 箱崎KYビル5F"],
  ["電話", "03-6822-4654", "03-6822-0672"],
  ["サイトで案内している内容", "ファクタリング（2社間・3社間）", "コンサルティング、マーケティング支援、人材の紹介"],
];

const notStated = [
  "買取可能額の下限・上限",
  "営業時間・定休日・土日祝日の対応",
  "契約方法（オンライン完結か、面談が必要か）",
  "償還請求権の有無",
  "債権譲渡登記の要否と費用",
  "手数料以外の費用の金額と、税込・税別の別",
  "代表者・設立年月日・資本金",
  "特定商取引法に基づく表記・プライバシーポリシーの独立したページ",
  "利用者の声・口コミ",
];

export default function FacLaboPage() {
  const faqs = [
    { q: "FacLabo（ファクラボ）と合同会社ファクラボは同じ会社ですか？", a: "運営会社が異なります。このページの FacLabo は株式会社エスリライフ（東京都荒川区・faclabo.net）のサービスで、合同会社ファクラボ（東京都中央区・www.faclabo.com）は別の法人です。申込や問い合わせの前に、サイトの会社名と電話番号を確認してください。" },
    { q: "FacLabo（ファクラボ）の手数料はいくらですか？", a: "公式サイトのよくある質問では、2社間は10〜20%程度、3社間は1〜9%程度が目安で、審査通過後に正確な条件を示すとしています。メインの画像の「手数料 1%〜」は3社間の目安の下限です。税込・税別の表記はありません（2026年12月10日確認）。" },
    { q: "必要書類は何ですか？", a: "公式サイトでは、基本的に①譲渡希望の請求書、②直近3か月分の通帳コピー、③法人登記簿謄本が必要とし、詳細は申込後に担当者が案内するとしています。" },
    { q: "個人事業主でも使えますか？", a: "公式サイトのよくある質問では、法人・個人事業主・フリーランスが利用できると回答しています。一方、2社間・3社間の説明の図には「法人専用サービス」と書かれているため、個人事業主の方は申込時に確認してください。" },
    { q: "どんな契約になりますか？", a: "公式サイトの本文は、2社間を「売買契約・受領代行業務委託の締結」と説明しています。また、個人情報の取扱いの文には「集合債権譲渡担保契約書は契約締結時にご交付いたします」とあります。契約の前に、交わす契約書の種類と内容を確認してください。" },
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "トップ", item: "https://corp-factoring.com/" },
      { "@type": "ListItem", position: 2, name: "FacLabo（ファクラボ）", item: "https://corp-factoring.com/companies/faclabo/" } ] },
  ];
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <Header />
      <div className="page-head">
        <div className="max-w-4xl mx-auto px-4 pt-5 pb-9">
          <nav className="crumbs mb-6">
            <Link href="/" className="hover:underline">トップ</Link><span className="mx-2">&gt;</span><span>FacLabo（ファクラボ）</span>
          </nav>
          <h1 className="text-[24px] sm:text-[30px] font-bold text-ink leading-[1.45] tracking-[0.01em]">FacLabo（ファクラボ）の手数料・必要書類・運営会社</h1>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            FacLabo（ファクラボ）は、株式会社エスリライフ（東京都荒川区）が運営するファクタリングサービスです。公式サイトでは、手数料の目安を2社間10〜20%程度・3社間1〜9%程度、入金を最短即日、必要書類を請求書・通帳コピー・法人登記簿謄本の3点と案内しています（{UPDATED}確認）。
          </p>
          <p className="mt-3 text-sm text-gray-700 leading-relaxed">
            名前が同じ「合同会社ファクラボ」（東京都中央区）は別の会社です。見分け方は<a href="#same-name" className="text-blue-700 underline">下の表</a>にまとめました。
          </p>
          <p className="mt-3 text-xs text-gray-500">【PR】このページは FacLabo の広告を含みます。最終更新：{CHECKED_OTHER}</p>
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div dangerouslySetInnerHTML={{ __html: AFF_BANNER }} />
            <div className="a8-cta" dangerouslySetInnerHTML={{ __html: AFF_TEXT }} />
          </div>
        </div>
      </div>
      <main className="max-w-4xl mx-auto px-4 py-10 text-sm leading-relaxed text-gray-800">
        <section id="same-name" className="mb-10 scroll-mt-4">
          <h2 className="section-title section-title-sm mb-4">同じ名前の「合同会社ファクラボ」との見分け方</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border border-gray-200">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-3 py-2 text-left font-bold">項目</th>
                  <th className="px-3 py-2 text-left font-bold">このページの FacLabo</th>
                  <th className="px-3 py-2 text-left font-bold">合同会社ファクラボ（別会社）</th>
                </tr>
              </thead>
              <tbody>
                {sameName.map(([k, a, b]) => (
                  <tr key={k} className="border-b border-gray-100 last:border-0 align-top">
                    <th scope="row" className="bg-gray-50 px-3 py-2 text-left font-medium whitespace-nowrap">{k}</th>
                    <td className="px-3 py-2">{a}</td>
                    <td className="px-3 py-2">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3">比較サイトの「ファクラボ」のページには、合同会社ファクラボを運営会社としているものがあります。手数料や口コミを読むときは、運営会社名が株式会社エスリライフかどうかを確認してください。</p>
          <p className="mt-2 text-xs text-gray-500">出典：FacLabo 公式サイト（{UPDATED}確認）、合同会社ファクラボの会社サイト（https://www.faclabo.com/ ・トップ、事業の紹介3ページ、会社概要を{CHECKED_OTHER}確認）。比較サイトの記載は2026年12月13日確認。</p>
        </section>
        <section className="mb-10">
          <h2 className="section-title section-title-sm mb-4">公式サイトで確認できた内容</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border border-gray-200">
              <tbody>
                {info.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100 last:border-0 align-top">
                    <th scope="row" className="bg-gray-50 px-3 py-2 text-left font-medium whitespace-nowrap">{k}</th>
                    <td className="px-3 py-2">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-500">出典：FacLabo 公式サイト（https://faclabo.net/ ）・国税庁法人番号公表サイト（{UPDATED}確認）。公式サイトの手数料・費用には税込・税別の表記がありません。</p>
        </section>
        <section className="mb-10">
          <h2 className="section-title section-title-sm mb-4">利用の流れ（公式サイト）</h2>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>Web フォームから申し込む（約5分）</li>
            <li>書類を提出し、審査が始まる</li>
            <li>審査結果の連絡（担当者が買取条件を案内）</li>
            <li>契約を結ぶ</li>
            <li>契約締結後、指定口座へ入金</li>
          </ol>
          <p className="mt-3">2社間は売掛先への通知・承諾が不要で、支払期日に売掛先から回収した代金を FacLabo に支払う形です。3社間は売掛先への債権譲渡通知が必要で、支払期日に売掛先から FacLabo へ直接入金されます（公式サイトの説明）。</p>
        </section>
        <section className="mb-10">
          <h2 className="section-title section-title-sm mb-4">公式サイトに記載がない項目</h2>
          <ul className="list-disc pl-5 space-y-1">{notStated.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="mt-3">これらは申込前に問い合わせて、書面で確認してください。</p>
        </section>
        <section className="mb-10">
          <h2 className="section-title section-title-sm mb-4">申込前に確かめたい点</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>公式サイトの本文は2社間の契約を「売買契約・受領代行業務委託」と説明する一方、個人情報の取扱いの文には「集合債権譲渡担保契約書は契約締結時にご交付」とあります。金融庁は、ファクタリングを装った貸付けに注意するよう呼びかけ、契約の内容を確認するよう案内しています。交わす契約書の種類と内容を、契約前に確かめてください。</li>
            <li>「手数料 1%〜」は3社間の目安の下限です。売掛先に知られない2社間の目安は10〜20%程度です。</li>
            <li>公式サイトの「即日〜翌営業日入金対応率 98%」「顧客満足度 96%」「累計利用法人数 300社+」は、集計の方法・期間が書かれていない事業者の表示です。</li>
          </ul>
          <p className="mt-2 text-xs text-gray-500">出典：金融庁「ファクタリングの利用に関する注意喚起」（https://www.fsa.go.jp/user/factoring.html ）。</p>
        </section>
        <section className="mb-10">
          <h2 className="section-title section-title-sm mb-4">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="border border-gray-200 rounded-md p-4"><p className="font-bold mb-1">Q. {f.q}</p><p>A. {f.a}</p></div>
            ))}
          </div>
        </section>
        <section className="mb-6 rounded-md border border-line bg-soft p-5">
          <p className="mb-3">このページの FacLabo は、当サイトの比較表・手数料一覧（掲載64社の集計）にはまだ入っていません。ほかの会社の公式の手数料は <Link href="/fees/" className="text-blue-700 underline">手数料の比較（64社の公式表示）</Link> で確認できます。</p>
          <div className="a8-cta" dangerouslySetInnerHTML={{ __html: AFF_TEXT }} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
