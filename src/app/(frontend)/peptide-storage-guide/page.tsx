import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'

export const revalidate = 172800

const title = 'Peptide Storage & Concentration Guide for Laboratories'
const description =
  'Laboratory reference for lyophilized and reconstituted peptide storage temperatures, freeze-thaw minimization, solvent selection, and concentration math (RUO).'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/peptide-storage-guide' },
  openGraph: {
    title,
    description,
    type: 'article',
    url: '/peptide-storage-guide',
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
    question: 'What temperature should lyophilized research peptides be stored at?',
    answer:
      'Lyophilized (freeze-dried) peptides are generally stored sealed and desiccated at -20 degrees C (or -80 degrees C for long-term archival stability). Short-term bench handling at ambient temperature during shipping or weighing typically does not degrade dry lyophilized cakes.',
  },
  {
    question: 'How should reconstituted peptide stock solutions be handled in the lab?',
    answer:
      'Once dissolved in sterile water, buffer, or bacteriostatic water for in-vitro assays, peptides are substantially more susceptible to hydrolysis and oxidation. Laboratories commonly store working aliquots at 2-8 degrees C for short-term assays or aliquot single-use volumes at -20 degrees C to avoid repeated freeze-thaw cycles.',
  },
  {
    question: 'Why should laboratories avoid repeated freeze-thaw cycles?',
    answer:
      'Repeated freezing and thawing accelerates peptide aggregation, disulfide scrambling, and hydrolytic cleavage. Aliquoting stock solutions into single-experiment microcentrifuge tubes preserves assay consistency.',
  },
]

export default function PeptideStorageGuidePage() {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com').replace(/\/$/, '')
  const url = `${baseUrl}/peptide-storage-guide`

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
          { '@type': 'ListItem', position: 2, name: 'Peptide Calculator', item: `${baseUrl}/peptide-calculator` },
          { '@type': 'ListItem', position: 3, name: 'Peptide Storage Guide', item: url },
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
          <Link href="/peptide-calculator" className="hover:text-[#20221c]">Peptide Calculator</Link>
          <ChevronRight size={10} />
          <span className="text-[#20221c]">Storage &amp; Concentration Guide</span>
        </nav>

        <header className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a58d] mb-2">
            Laboratory Handling Reference &bull; Veracue Research Team
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#20221c] tracking-tight mb-4">
            {title}
          </h1>
          <div className="bg-[#fff1e6] border border-[#eddcd2] rounded-2xl p-5 text-sm sm:text-base text-[#20221c] leading-relaxed">
            <strong>Quick Answer:</strong> Store dry <strong>lyophilized peptides</strong> sealed with desiccant at <strong>-20 &deg;C</strong> (or -80 &deg;C for multi-year retention), protected from light and moisture. After reconstitution for laboratory assays, minimize freeze-thaw cycles by aliquoting working volumes and calculate stock concentration using the exact vial mass and diluent volume.
          </div>
        </header>

        <section className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 space-y-6">
          <h2 className="font-heading text-2xl font-bold text-[#20221c]">
            1. Storage Conditions by State
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#eddcd2] text-[#20221c]">
                  <th className="py-3 pr-4 font-bold">Sample State</th>
                  <th className="py-3 pr-4 font-bold">Recommended Temp</th>
                  <th className="py-3 font-bold">Key Stability Practices</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eddcd2]/60 text-[#20221c]/80">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#20221c]">Lyophilized Powder (Unopened)</td>
                  <td className="py-3 pr-4">-20 &deg;C or -80 &deg;C</td>
                  <td className="py-3">Keep sealed, desiccated, and away from UV light; equilibrate vial to room temperature before opening to avoid condensation.</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#20221c]">Reconstituted Stock (Short-Term)</td>
                  <td className="py-3 pr-4">2 &deg;C to 8 &deg;C</td>
                  <td className="py-3">Use sterile, pH-appropriate solvent; monitor clarity before each assay run.</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-[#20221c]">Reconstituted Aliquots (Archival)</td>
                  <td className="py-3 pr-4">-20 &deg;C or -80 &deg;C</td>
                  <td className="py-3">Divide into single-use aliquots in low-binding polypropylene tubes; avoid repeated freeze-thaw cycles.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="font-heading text-2xl font-bold text-[#20221c] pt-4">
            2. Stock Concentration &amp; Dilution Math
          </h2>
          <p className="text-sm sm:text-base text-[#20221c]/80 leading-relaxed">
            Stock concentration in mg/mL equals total peptide mass (mg) divided by total diluent volume (mL). For example, dissolving a 5 mg lyophilized vial in 2.0 mL of solvent yields a 2.5 mg/mL (2,500 &mu;g/mL) stock solution, so a 100 &mu;L aliquot delivers 250 &mu;g of gross compound. When preparing molar assay concentrations, adjust for net peptide content listed on the batch Certificate of Analysis.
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
          <Link href="/peptide-calculator" className="rounded-full bg-[#20221c] text-[#fff1e6] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#cb997e] transition-colors">
            Open Peptide Calculator
          </Link>
          <Link href="/how-to-read-a-peptide-coa" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            How to Read a COA
          </Link>
          <Link href="/shop" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            Browse Research Catalog
          </Link>
        </div>
      </article>
    </div>
  )
}
