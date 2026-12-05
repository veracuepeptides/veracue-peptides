import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'

export const revalidate = 172800

const title = 'How to Read a Peptide Certificate of Analysis (COA)'
const description =
  'Learn how to read a peptide COA: RP-HPLC purity %, mass spectrometry (ESI-MS) identity, net peptide content vs purity, and lot verification.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/how-to-read-a-peptide-coa' },
  openGraph: {
    title,
    description,
    type: 'article',
    url: '/how-to-read-a-peptide-coa',
    siteName: 'Veracue Labs',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

const FAQS = [
  {
    question: 'What is a certificate of analysis for a research peptide, and what should it show?',
    answer:
      'A peptide Certificate of Analysis (COA) is a batch-specific analytical report confirming chemical identity and purity. A complete COA lists the compound name, lot or batch number, analysis date, RP-HPLC purity percentage with chromatogram, and observed molecular mass by mass spectrometry (ESI-MS or MALDI-TOF).',
  },
  {
    question: 'HPLC purity vs mass-spec identity: what is the difference?',
    answer:
      'RP-HPLC measures relative chemical purity: the area of the target peptide peak compared to all UV-absorbing impurities in the sample. Mass spectrometry (MS) confirms molecular identity by measuring the exact mass-to-charge ratio (m/z) against the theoretical molecular weight of the sequence.',
  },
  {
    question: 'What is net peptide content and why can purity read 99% while the vial holds less peptide?',
    answer:
      'HPLC purity measures how much of the peptide-like UV signal is the target sequence, excluding water and counter-ions (such as trifluoroacetate or acetate salts). Net peptide content, determined by elemental nitrogen analysis or amino acid analysis, typically ranges from 70% to 85% of gross lyophilized powder weight because of bound moisture and counter-ions.',
  },
]

export default function HowToReadCoaPage() {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com').replace(/\/$/, '')
  const url = `${baseUrl}/how-to-read-a-peptide-coa`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildCompactOrganizationNode(baseUrl),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: title,
        description,
        inLanguage: 'en',
        author: { '@id': `${baseUrl}/#organization`, name: 'Veracue Research Team' },
        publisher: { '@id': `${baseUrl}/#organization` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Certificates', item: `${baseUrl}/certificates` },
          { '@type': 'ListItem', position: 3, name: 'How to Read a Peptide COA', item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  }

  return (
    <div className="bg-[#f0efeb] min-h-screen pt-28 sm:pt-36 pb-24 px-4 sm:px-6 md:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <article className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-[11px] font-semibold text-[#20221c]/55 uppercase tracking-widest mb-6">
          <Link href="/" className="hover:text-[#20221c]">Home</Link>
          <ChevronRight size={10} />
          <Link href="/certificates" className="hover:text-[#20221c]">Certificates</Link>
          <ChevronRight size={10} />
          <span className="text-[#20221c]">How to Read a COA</span>
        </nav>

        <header className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a58d] mb-2">
            Analytical Reference &bull; Veracue Research Team
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#20221c] tracking-tight mb-4">
            {title}
          </h1>
          <div className="bg-[#fff1e6] border border-[#eddcd2] rounded-2xl p-5 text-sm sm:text-base text-[#20221c] leading-relaxed">
            <strong>Quick Answer:</strong> A peptide Certificate of Analysis (COA) verifies two distinct properties for a specific lot: <strong>chemical purity</strong> via Reverse-Phase HPLC (percentage of the main UV peak) and <strong>molecular identity</strong> via Mass Spectrometry (observed mass matching theoretical molecular weight). Always match the lot number on the vial to the lot number on the report.
          </div>
        </header>

        <section className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 space-y-6">
          <h2 className="font-heading text-2xl font-bold text-[#20221c]">
            1. Five Fields Every Peptide COA Should Show
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-sm sm:text-base text-neutral-700 leading-relaxed">
            <li><strong>Lot / Batch Identifier:</strong> Must match the lot code printed on your lyophilized vial label.</li>
            <li><strong>Compound Name &amp; Theoretical Mass:</strong> Confirms exact sequence or analog (for example, Kisspeptin-10 vs Kisspeptin-54, or CJC-1295 with DAC vs No DAC).</li>
            <li><strong>RP-HPLC Purity (% Area):</strong> Shows main-peak area percentage at 214 nm or 220 nm alongside retention time.</li>
            <li><strong>Mass Spectrometry (ESI-MS / MALDI-TOF):</strong> Shows observed m/z peaks verifying the intact molecular weight.</li>
            <li><strong>Analysis Date &amp; Method Notes:</strong> Confirms column type, mobile phase gradient, and date of release testing.</li>
          </ol>

          <h2 className="font-heading text-2xl font-bold text-[#20221c] pt-4">
            2. HPLC Purity vs. Mass Spectrometry Identity
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#eddcd2] text-[#20221c]">
                  <th className="py-3 pr-4 font-bold">Analytical Method</th>
                  <th className="py-3 pr-4 font-bold">What It Measures</th>
                  <th className="py-3 font-bold">What It Cannot Prove Alone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eddcd2]/60 text-neutral-700">
                <tr>
                  <td className="py-3 pr-4 font-semibold">RP-HPLC (UV-214 nm)</td>
                  <td className="py-3 pr-4">Relative purity (%) by chromatographic peak area integration</td>
                  <td className="py-3">Cannot confirm exact amino acid sequence or molecular weight</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold">Mass Spectrometry (ESI-MS)</td>
                  <td className="py-3 pr-4">Exact molecular mass (Da) via mass-to-charge (m/z) ions</td>
                  <td className="py-3">Does not quantify percentage of deletion-sequence impurities</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="font-heading text-2xl font-bold text-[#20221c] pt-4">
            3. Net Peptide Content vs. HPLC Purity
          </h2>
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
            HPLC purity measures only UV-absorbing peptide material relative to synthesis by-products. Lyophilized peptides also contain residual moisture and counter-ions (commonly trifluoroacetate or acetate salts). Consequently, a batch with 99% HPLC purity typically has a net peptide content of 70%–85% by gross powder weight. For quantitative molarity or concentration assays, account for net peptide content when preparing stock solutions.
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 space-y-5">
          <h2 className="font-heading text-2xl font-bold text-[#20221c]">Frequently Asked Questions</h2>
          {FAQS.map((faq) => (
            <div key={faq.question} className="border-b border-[#eddcd2]/60 pb-4 last:border-none last:pb-0">
              <h3 className="font-heading font-bold text-base text-[#20221c] mb-1.5">{faq.question}</h3>
              <p className="text-sm text-neutral-700 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/certificates" className="rounded-full bg-[#20221c] text-[#fff1e6] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#cb997e] transition-colors">
            View Certificates Page
          </Link>
          <Link href="/peptide-calculator" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            Peptide Concentration Calculator
          </Link>
          <Link href="/shop" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            Browse Research Catalog
          </Link>
        </div>
      </article>
    </div>
  )
}
