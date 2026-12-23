import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "記事の制作ポリシー",
  description:
    "ファクタリング比較ナビの記事制作ポリシーです。利用者の立場に立ち、正確かつ中立的で、わかりやすい情報の提供に努めています。",
  alternates: {
    canonical: "/content-policy/",
  },
};

export default function ContentPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Breadcrumbs */}
      <div className="page-head">
        <div className="container mx-auto px-4 max-w-4xl pt-5 pb-9">
          <nav className="crumbs mb-6">
            <Link href="/" className="hover:text-[#1B3A5C] transition">
              ホーム
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">
              記事の制作ポリシー
            </span>
          </nav>
          <h1 className="text-[24px] sm:text-[30px] font-bold text-ink leading-[1.45] tracking-[0.01em]">
            記事の制作ポリシー
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <main className="py-10">
        <div className="container mx-auto px-4 max-w-4xl">

          <div className="bg-white rounded-md border border-line p-6 md:p-10 space-y-12 text-gray-700 leading-relaxed">
            <p>
              「ファクタリング比較ナビ」では、法人・個人事業主・フリーランスの方々が目的に合ったファクタリングサービスを選定できるよう、以下のポリシーにもとづいて記事を制作しています。
            </p>

            {/* 4つの基本方針 */}
            <section>
              <h2 className="section-title mb-6">
                4つの基本方針
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* 方針1 */}
                <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-[#1B3A5C]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center text-sm font-bold">
                      01
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      利用者の立場に立った情報提供
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed">
                    利用者のファクタリング会社選びを支援します。資金繰りに課題を抱える経営者が、安心して適切なファクタリング会社を選べることを最優先に、コンテンツを制作しています。広告主の利益ではなく、利用者にとって有益な情報の提供に努めます。
                  </p>
                </div>

                {/* 方針2 */}
                <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-[#2B5F8A]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center text-sm font-bold">
                      02
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      情報の正確性
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed">
                    各ファクタリング会社の手数料・審査基準・入金スピード等の情報は、公式サイトおよび公開情報をもとに収集し、定期的に更新しています。料金や手数料に変更があった場合は速やかに反映し、最新の情報の掲載に努めています。
                  </p>
                </div>

                {/* 方針3 */}
                <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-[#3A7CA5]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center text-sm font-bold">
                      03
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      中立・公正な比較
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed">
                    特定のファクタリング会社に偏ることなく、客観的な評価基準にもとづいて比較・評価を行います。広告報酬の有無がランキングや評価に影響を与えることはありません。メリットだけでなく、デメリットや注意点もあわせて掲載します。
                  </p>
                </div>

                {/* 方針4 */}
                <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-[#4A9BC5]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center text-sm font-bold">
                      04
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">
                      わかりやすさ
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed">
                    ファクタリングは専門的な金融サービスであるため、初めて利用する方にも理解いただけるよう、専門用語には解説を添え、図表や比較表を用いて情報を整理しています。
                  </p>
                </div>
              </div>
            </section>

            {/* 記事制作フロー */}
            <section>
              <h2 className="section-title mb-6">
                記事制作フロー
              </h2>

              <div className="space-y-6">
                {/* Step 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center font-bold">
                      1
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      情報収集・調査
                    </h3>
                    <p className="text-sm leading-relaxed">
                      各ファクタリング会社の公式サイト、プレスリリース、業界ニュース等から最新の情報を収集します。手数料、審査基準、対応エリア、買取可能額、入金スピードなど、比較・検討に必要な項目を調査します。
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center font-bold">
                      2
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      記事執筆・構成
                    </h3>
                    <p className="text-sm leading-relaxed">
                      収集した情報をもとに、利用者の検索意図や必要とする情報に合わせて記事の構成を設計します。検索エンジンへの配慮に加え、読みやすさとわかりやすさを重視して執筆します。
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center font-bold">
                      3
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      ファクトチェック・校正
                    </h3>
                    <p className="text-sm leading-relaxed">
                      執筆した記事の内容を、公式情報と照合してファクトチェックを行います。手数料率や条件などの数値情報は特に慎重に確認し、誤った情報が掲載されないよう努めています。また、文章の読みやすさ・わかりやすさの観点から校正を行います。
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#1B3A5C] text-white rounded-md flex items-center justify-center font-bold">
                      4
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      公開後の定期更新
                    </h3>
                    <p className="text-sm leading-relaxed">
                      公開後も定期的に情報の鮮度を確認し、手数料の変更やサービス内容の更新があった場合は速やかに記事を修正します。毎月の情報更新を基本とし、最新の比較情報を提供する体制を維持しています。
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* アフィリエイト広告について */}
            <section>
              <h2 className="section-title mb-4">
                アフィリエイト広告について
              </h2>
              <p>
                本サイトは、アフィリエイトプログラム（成果報酬型広告）を利用しています。利用者が本サイトのリンクを経由してファクタリング会社に申し込まれた場合、当社が広告報酬を受け取ることがあります。
              </p>
              <p className="mt-2">
                また、掲載企業から月額の掲載料を受け取って掲載する広告枠（ピックアップ掲載）があり、該当する枠には「PR」と明示しています。
              </p>
              <p className="mt-2">
                ただし、広告報酬の有無や金額がランキング順位や記事内容に影響を与えることはありません。当社独自の評価基準に基づき、利用者にとって有益な情報を中立的な立場で提供しています。
              </p>
            </section>

            {/* お問い合わせ */}
            <section>
              <h2 className="section-title mb-4">
                お問い合わせ
              </h2>
              <p>
                記事の内容に関するご指摘、情報の修正のご依頼、その他ご不明な点がございましたら、お問い合わせフォームよりご連絡ください。いただいたご意見は、正確な情報提供のために活用いたします。
              </p>
            </section>

            {/* 制定日 */}
            <div className="border-t border-gray-200 pt-6 mt-10 text-right text-sm text-gray-500">
              <p>制定日：2026年4月16日</p>
              <p className="mt-1">株式会社MediaX</p>
              <p>東京都渋谷区</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
