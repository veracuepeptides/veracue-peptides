import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'

export const revalidate = 172800

const title = 'Research Peptide Identity Comparisons'
const description =
  'Compare structurally related research peptides side by side: Kisspeptin-10 vs Kisspeptin-54, Melanotan 1 vs 2, CJC-1295 with DAC vs No DAC, and AOD-9604 vs hGH Fragment 176-191.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/peptide-comparisons' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/peptide-comparisons',
    siteName: 'Veracue Labs',
  },
}

const COMPARISONS = [
  {
    id: 'kisspeptin-10-vs-54',
    title: 'Kisspeptin-10 vs. Kisspeptin-54',
    summary:
      'Kisspeptin-10 is the C-terminal decapeptide fragment (residues 112–121) of the 54-amino-acid Kisspeptin-54 sequence. Both activate KISS1R (GPR54) in vitro, while Kisspeptin-10 is the minimal active sequence commonly used in receptor-binding assays.',
    rows: [
      ['Sequence Length', '10 amino acids (Tyr-Asn-Trp-Asn-Ser-Phe-Gly-Leu-Arg-Phe-NH2)', '54 amino acids'],
      ['Molecular Weight', '~1,302.4 Da', '~5,857 Da'],
      ['Primary Receptor', 'KISS1R (GPR54)', 'KISS1R (GPR54)'],
    ],
    links: [
      { label: 'Kisspeptin-10 Research Peptide', href: '/product/kisspeptin' },
      { label: 'Kisspeptin Research Guide', href: '/blog/kisspeptin-peptide-research-guide' },
    ],
  },
  {
    id: 'melanotan-1-vs-2',
    title: 'Melanotan 1 vs. Melanotan 2',
    summary:
      'Melanotan 1 (afamelanotide) is a linear 13-amino-acid analog of alpha-MSH, whereas Melanotan 2 is a shorter cyclic heptapeptide lactam analog. They differ in ring structure, molecular mass, and melanocortin receptor selectivity.',
    rows: [
      ['Structure', 'Linear tridecapeptide (13 aa)', 'Cyclic heptapeptide (7 aa)'],
      ['Molecular Weight', '~1,646.9 Da', '~1,024.2 Da'],
      ['Receptor Profile', 'MC1R-selective in melanocyte assays', 'Pan-melanocortin (MC1R, MC3R, MC4R, MC5R)'],
    ],
    links: [
      { label: 'Melanotan 1 Research Peptide', href: '/product/melanotan-1' },
      { label: 'Melanotan 2 Research Peptide', href: '/product/melanotan-2' },
    ],
  },
  {
    id: 'cjc-1295-dac-vs-no-dac',
    title: 'CJC-1295 with DAC vs. CJC-1295 No DAC (Mod GRF 1-29)',
    summary:
      'Both are modified 29-amino-acid GHRH(1-29) analogs, but CJC-1295 with DAC includes a reactive maleimidopropionic acid (MPA) Drug Affinity Complex linker that binds serum albumin in vitro, whereas Mod GRF 1-29 lacks the DAC linker.',
    rows: [
      ['Linker', 'Includes MPA-Lys30 DAC linker', 'No DAC linker (tetrasubstituted GRF 1-29)'],
      ['Molecular Weight', '~3,647.3 Da', '~3,367.9 Da'],
      ['Research Focus', 'Albumin-conjugated sustained GHRH-R signaling', 'Short-acting pulsatile GHRH-R signaling'],
    ],
    links: [
      { label: 'CJC-1295 No DAC (Mod GRF 1-29)', href: '/product/cjc-1295-no-dac' },
      { label: 'CJC-1295 with DAC', href: '/product/cjc-1295-w-dac' },
      { label: 'Sermorelin & CJC-1295 Guide', href: '/blog/sermorelin-peptide-research-guide' },
    ],
  },
  {
    id: 'aod-9604-vs-hgh-frag',
    title: 'AOD-9604 vs. hGH Fragment 176-191',
    summary:
      'hGH Fragment 176-191 corresponds to the unmodified C-terminal residues 176–191 of human growth hormone, while AOD-9604 is Tyr-hGH(177-191): residues 177-191 with an N-terminal tyrosine added.',
    rows: [
      ['Sequence', 'hGH(176-191): 16 amino acids', 'Tyr-hGH(177-191): modified C-terminal analog'],
      ['Molecular Weight', '~1,817.1 Da', '~1,815.1 Da'],
      ['CAS Number', '221231-10-3 (AOD-9604)', '66004-57-7 (hGH 176-191)'],
    ],
    links: [
      { label: 'H-Frag (hGH Fragment 176-191)', href: '/product/h-frag' },
      { label: 'AOD-9604 Research Peptide', href: '/product/aod-9604' },
      { label: 'AOD-9604 Research Guide', href: '/blog/aod-9604-research-guide' },
    ],
  },
]

export default function PeptideComparisonsPage() {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com').replace(/\/$/, '')
  const url = `${baseUrl}/peptide-comparisons`

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildCompactOrganizationNode(baseUrl),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { '@id': `${baseUrl}/#website` },
        publisher: { '@id': `${baseUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Peptide Comparisons', item: url },
        ],
      },
    ],
  }

  return (
    <div className="bg-[#f0efeb] min-h-screen pt-28 sm:pt-36 pb-24 px-4 sm:px-6 md:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-[11px] font-semibold text-[#20221c]/55 uppercase tracking-widest mb-6">
          <Link href="/" className="hover:text-[#20221c]">Home</Link>
          <ChevronRight size={10} />
          <span className="text-[#20221c]">Peptide Comparisons</span>
        </nav>

        <header className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a58d] mb-2">
            Structural &amp; Molecular Reference &bull; RUO Only
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#20221c] tracking-tight mb-4">
            {title}
          </h1>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-3xl">
            Side-by-side sequence, molecular mass, and receptor-selectivity comparisons for commonly confused synthetic research peptides. All compounds are supplied strictly for in-vitro laboratory research.
          </p>
        </header>

        <div className="space-y-8">
          {COMPARISONS.map((comp) => (
            <section key={comp.id} id={comp.id} className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 shadow-sm">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20221c] mb-3">
                {comp.title}
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6">{comp.summary}</p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-left border-collapse text-sm">
                  <tbody className="divide-y divide-[#eddcd2]/60">
                    {comp.rows.map(([label, left, right]) => (
                      <tr key={label}>
                        <th className="py-3 pr-4 font-bold text-[#20221c] w-1/4">{label}</th>
                        <td className="py-3 pr-4 text-neutral-700">{left}</td>
                        <td className="py-3 text-neutral-700">{right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {comp.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-full bg-[#f0efeb] border border-[#eddcd2] px-4 py-2 text-xs font-semibold text-[#20221c] hover:border-[#cb997e] transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
