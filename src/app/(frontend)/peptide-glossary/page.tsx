import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'

export const revalidate = 172800

const title = 'Research Peptide Glossary: Analytical & RUO Terms'
const description =
  'Definitions of key peptide research terms: RUO, lyophilization, RP-HPLC, ESI-MS, net peptide content, counter-ion salts, and reconstitution.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/peptide-glossary' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/peptide-glossary',
    siteName: 'Veracue Labs',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

const TERMS = [
  {
    term: 'Research Use Only (RUO)',
    definition:
      'Regulatory classification for chemical and biological reagents manufactured, labeled, and distributed solely for non-clinical in-vitro laboratory, analytical, and academic research. RUO materials are not FDA-approved drugs and are not for human or veterinary use.',
  },
  {
    term: 'Lyophilization (Freeze-Drying)',
    definition:
      'A low-temperature dehydration process that removes water from frozen peptide solutions via sublimation under vacuum, leaving a stable dry powder cake suited for cold storage and shipping.',
  },
  {
    term: 'RP-HPLC (Reverse-Phase High-Performance Liquid Chromatography)',
    definition:
      'An analytical separation technique using a hydrophobic stationary phase (typically C18) and an aqueous-organic gradient to quantify relative peptide purity by UV peak area integration at 214 nm or 220 nm.',
  },
  {
    term: 'ESI-MS (Electrospray Ionization Mass Spectrometry)',
    definition:
      'A soft-ionization mass spectrometry technique that measures the exact mass-to-charge ratio (m/z) of intact peptide ions to confirm molecular weight and chemical identity.',
  },
  {
    term: 'Net Peptide Content',
    definition:
      'The actual mass fraction of target peptide molecules in a lyophilized sample, excluding residual bound water and counter-ion salts (such as acetate or trifluoroacetate). Measured via elemental nitrogen or amino acid analysis, distinct from HPLC purity.',
  },
  {
    term: 'Certificate of Analysis (COA)',
    definition:
      'A batch-specific laboratory report documenting lot number, analytical test date, RP-HPLC purity percentage, and mass spectrometry confirmation for a synthetic peptide batch.',
  },
  {
    term: 'Reconstitution',
    definition:
      'The laboratory process of dissolving a weighed lyophilized peptide cake into a measured volume of sterile water, buffer, or bacteriostatic water to prepare a known stock concentration (mg/mL or molarity).',
  },
  {
    term: 'Counter-Ion (TFA / Acetate Salt)',
    definition:
      'Negatively charged ions paired with positively charged amino acid side chains during solid-phase peptide synthesis and purification. Common counter-ions include trifluoroacetate (TFA) and acetate.',
  },
]

export default function PeptideGlossaryPage() {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com').replace(/\/$/, '')
  const url = `${baseUrl}/peptide-glossary`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildCompactOrganizationNode(baseUrl),
      {
        '@type': 'DefinedTermSet',
        '@id': `${url}#termset`,
        name: title,
        description,
        url,
        hasDefinedTerm: TERMS.map((t) => ({
          '@type': 'DefinedTerm',
          name: t.term,
          description: t.definition,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Blog & Reference', item: `${baseUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: 'Peptide Glossary', item: url },
        ],
      },
    ],
  }

  return (
    <div className="bg-[#f0efeb] min-h-screen pt-28 sm:pt-36 pb-24 px-4 sm:px-6 md:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <div className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-[11px] font-semibold text-[#20221c]/55 uppercase tracking-widest mb-6">
          <Link href="/" className="hover:text-[#20221c]">Home</Link>
          <ChevronRight size={10} />
          <Link href="/blog" className="hover:text-[#20221c]">Research</Link>
          <ChevronRight size={10} />
          <span className="text-[#20221c]">Peptide Glossary</span>
        </nav>

        <header className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a58d] mb-2">
            Reference Index &bull; Veracue Research Team
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#20221c] tracking-tight mb-4">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#20221c]/75 leading-relaxed">
            Standard laboratory, analytical chemistry, and regulatory terminology used across Veracue Labs documentation and Certificates of Analysis.
          </p>
        </header>

        <dl className="space-y-4 mb-10">
          {TERMS.map((item) => (
            <div key={item.term} className="bg-white rounded-2xl border border-[#eddcd2] p-6 shadow-sm">
              <dt className="font-heading text-lg font-bold text-[#20221c] mb-1.5">{item.term}</dt>
              <dd className="text-sm sm:text-base text-[#20221c]/80 leading-relaxed">{item.definition}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-3">
          <Link href="/how-to-read-a-peptide-coa" className="rounded-full bg-[#20221c] text-[#fff1e6] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#cb997e] transition-colors">
            How to Read a COA
          </Link>
          <Link href="/hplc-vs-mass-spectrometry" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            HPLC vs. Mass Spec
          </Link>
          <Link href="/peptide-storage-guide" className="rounded-full bg-white border border-[#eddcd2] text-[#20221c] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[#cb997e] transition-colors">
            Storage &amp; Concentration Guide
          </Link>
        </div>
      </div>
    </div>
  )
}
