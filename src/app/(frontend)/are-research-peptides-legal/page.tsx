import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'

export const revalidate = 172800

const title = 'Are Research Peptides Legal in the US? RUO Compliance Guide'
const description =
  'Understand Research Use Only (RUO) peptide classification in the United States, buyer eligibility requirements, and how RUO differs from FDA-approved drugs.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/are-research-peptides-legal' },
  openGraph: {
    title,
    description,
    type: 'article',
    url: '/are-research-peptides-legal',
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
    question: 'Are research peptides legal to buy in the United States?',
    answer:
      'Synthetic peptides labeled and sold strictly for Research Use Only (RUO) are legal to purchase in the US for legitimate in-vitro laboratory, analytical, and academic research, provided they are not controlled substances and are not marketed, labeled, or intended for human or veterinary use.',
  },
  {
    question: 'Who can buy research peptides and what are the account requirements?',
    answer:
      'Buyers must be at least 18 years old, located within the United States, and acknowledge at checkout (by completing the purchase) that the products are for Research Use Only and not for human or veterinary use. No medical prescription is required for RUO reagents because they are not drugs or clinical products.',
  },
  {
    question: 'What is the difference between RUO peptides and FDA-approved peptides?',
    answer:
      'FDA-approved peptides (such as certain prescription GLP-1 or somatropin therapies) have undergone clinical trials and are manufactured under cGMP for human medical use. RUO peptides are non-clinical laboratory reagents that have not been evaluated or approved by the FDA for any human or animal application.',
  },
]

export default function AreResearchPeptidesLegalPage() {
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com').replace(/\/$/, '')
  const url = `${baseUrl}/are-research-peptides-legal`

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
          { '@type': 'ListItem', position: 2, name: 'Are Research Peptides Legal?', item: url },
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
          <span className="text-[#20221c]">RUO &amp; Legal Overview</span>
        </nav>

        <header className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a58d] mb-2">
            Compliance &amp; Regulatory Reference &bull; Veracue Research Team
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#20221c] tracking-tight mb-4">
            {title}
          </h1>
          <div className="bg-[#fff1e6] border border-[#eddcd2] rounded-2xl p-5 text-sm sm:text-base text-[#20221c] leading-relaxed">
            <strong>Quick Answer:</strong> Unscheduled synthetic peptides supplied strictly for <strong>Research Use Only (RUO)</strong> are legal to purchase in the United States for in-vitro laboratory and analytical research. They are not FDA-approved drugs, dietary supplements, or cosmetics, and may not be used in humans or animals.
          </div>
        </header>

        <section className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-8 space-y-5 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <h2 className="font-heading text-2xl font-bold text-[#20221c]">
            Research Peptide Account &amp; Buyer Requirements
          </h2>
          <p>
            To order RUO compounds from Veracue Labs, buyers must be 18 years of age or older, reside within the United States, and acknowledge our <Link href="/terms-and-conditions" className="underline text-[#20221c] hover:text-[#cb997e]">Terms &amp; Conditions</Link> and <Link href="/medical-disclaimer" className="underline text-[#20221c] hover:text-[#cb997e]">Medical Disclaimer</Link>. You do not need a medical prescription because RUO materials are laboratory reagents, not pharmaceutical products.
          </p>

          <h2 className="font-heading text-2xl font-bold text-[#20221c] pt-2">
            Further Regulatory Reading
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <Link href="/blog/what-peptides-are-fda-approved" className="font-semibold text-[#20221c] underline hover:text-[#cb997e]">
                What Peptides Are FDA-Approved vs. Research Use Only?
              </Link>
            </li>
            <li>
              <Link href="/blog/do-you-need-a-prescription-for-peptides" className="font-semibold text-[#20221c] underline hover:text-[#cb997e]">
                Do You Need a Prescription for Research Peptides?
              </Link>
            </li>
            <li>
              <Link href="/blog/are-peptides-safe-research-guide" className="font-semibold text-[#20221c] underline hover:text-[#cb997e]">
                Peptide Safety, Purity &amp; RUO Compliance Guide
              </Link>
            </li>
          </ul>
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
      </article>
    </div>
  )
}
