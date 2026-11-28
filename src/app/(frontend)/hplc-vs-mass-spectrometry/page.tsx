import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'

export const revalidate = 172800

const title = 'HPLC vs. Mass Spectrometry in Peptide Testing'
const description =
  'Compare Reverse-Phase HPLC and Mass Spectrometry (ESI-MS / MALDI-TOF) for peptide analysis: why both methods are required to verify purity and molecular identity.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/hplc-vs-mass-spectrometry' },
  openGraph: {
    title,
    description,
    type: 'article',
    url: '/hplc-vs-mass-spectrometry',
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
    question: 'Why are both HPLC and mass spectrometry needed on a peptide COA?',
    answer:
      'RP-HPLC quantifies relative purity by separating UV-absorbing components, while mass spectrometry confirms exact molecular weight (Da) to verify chemical identity. Neither method alone proves both purity and sequence identity.',
  },
  {
    question: 'Can two different peptides have similar HPLC retention times?',
    answer:
      'Yes. Structurally similar sequences or truncated deletion analogs can elute near the same retention time on a C18 column. Mass spectrometry resolves this ambiguity by measuring the mass-to-charge ratio (m/z) of the intact ion.',
  },
  {
    question: 'What UV wavelength is typically used in peptide RP-HPLC?',
    answer:
      'Analytical RP-HPLC for synthetic peptides is most commonly monitored at 214 nm or 220 nm, where peptide amide bonds absorb strongly without requiring aromatic side chains.',
  },
]

export default function HplcVsMassSpecPage() {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com').replace(/\/$/, '')
  const url = `${baseUrl}/hplc-vs-mass-spectrometry`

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
          { '@type': 'ListItem', position: 3, name: 'HPLC vs. Mass Spectrometry', item: url },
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
          <span className="text-[#20221c]">HPLC vs. Mass Spectrometry</span>
        </nav>

        <header className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a58d] mb-2">
            Analytical Reference &bull; Veracue Research Team
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#20221c] tracking-tight mb-4">
            {title}
          </h1>
          <div className="bg-[#fff1e6] border border-[#eddcd2] rounded-2xl p-5 text-sm sm:text-base text-[#20221c] leading-relaxed">
            <strong>Quick Answer:</strong> <strong>Reverse-Phase HPLC (RP-HPLC)</strong> measures how pure a peptide sample is by separating components by hydrophobicity and integrating UV peak area. <strong>Mass Spectrometry (ESI-MS or MALDI-TOF)</strong> confirms what the molecule actually is by measuring its exact mass-to-charge ratio (m/z) against the theoretical sequence mass.
          </div>
        </header>

        <section className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 space-y-6">
          <h2 className="font-heading text-2xl font-bold text-[#20221c]">
            Side-by-Side Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#eddcd2] text-[#20221c]">
                  <th className="py-3 pr-4 font-bold">Attribute</th>
                  <th className="py-3 pr-4 font-bold">RP-HPLC (UV-214 nm)</th>
                  <th className="py-3 font-bold">Mass Spectrometry (ESI-MS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eddcd2]/60 text-[#20221c]/80">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#20221c]">Primary Question Answered</td>
                  <td className="py-3 pr-4">How much of the UV-absorbing sample is the main peak?</td>
                  <td className="py-3">Does the main peak match the exact theoretical molecular weight?</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#20221c]">Output Metric</td>
                  <td className="py-3 pr-4">Relative purity (% peak area) and retention time</td>
                  <td className="py-3">Observed mass (Da) via multiply charged m/z ions</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#20221c]">Detects</td>
                  <td className="py-3 pr-4">Deletion peptides, oxidized variants, residual synthesis fragments</td>
                  <td className="py-3">Incorrect sequences, deamidation, salt adducts, truncated chains</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#20221c]">Limitation Alone</td>
                  <td className="py-3 pr-4">Cannot prove molecular identity or mass</td>
                  <td className="py-3">Does not quantify relative impurity percentages</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="font-heading text-2xl font-bold text-[#20221c] pt-4">
            Interpreting Combined LC-MS Results
          </h2>
          <p className="text-sm sm:text-base text-[#20221c]/80 leading-relaxed">
            In laboratory quality control, RP-HPLC and MS are complementary. A single symmetrical UV peak at 99% area confirms chromatographic homogeneity, while an ESI-MS spectrum matching the calculated monoisotopic or average molecular weight (within instrument tolerance, typically &plusmn;1 Da) confirms that the synthesized chain is the intended target compound. Together with net peptide content data, these two measurements form the foundation of an auditable Certificate of Analysis for Research Use Only (RUO) reagents.
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 space-y-5">
          <h2 className="font-heading text-2xl font-bold text-[#20221c]">Frequently Asked Questions</h2>
          {FAQS.map((faq) => (
            <div key={faq.question} className="border-b border-[#eddcd2]/60 pb-4 last:border-none last:pb-0">
              <h3 className="font-heading font-bold text-base text-[#20221c] mb-1.5">{faq.question}</h3>
              <p className="text-sm text-[#20221c]/80 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/how-to-read-a-peptide-coa" className="rounded-full bg-[#20221c] text-[#fff1e6] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#cb997e] transition-colors">
            How to Read a Peptide COA
          </Link>
          <Link href="/certificates" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            Certificates Overview
          </Link>
          <Link href="/peptide-glossary" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            Peptide Glossary
          </Link>
        </div>
      </article>
    </div>
  )
}
