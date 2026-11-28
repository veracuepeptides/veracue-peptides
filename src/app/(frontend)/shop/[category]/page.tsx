import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ChevronRight } from 'lucide-react'
import { toShopCardProduct } from '@/lib/shop/cardProduct'
import { ProductCard } from '@/components/shared/ProductCard'
import { safeJsonLd, buildCompactOrganizationNode } from '@/lib/seo/jsonLd'
import { TOPIC_HUBS } from '@/lib/seo/topicHubs'

export const revalidate = 86400

async function getCategoryAndProducts(slug: string) {
  const payload = await getPayload({ config: configPromise })
  const { docs: catDocs } = await payload.find({
    collection: 'categories',
    where: {
      and: [{ slug: { equals: slug } }, { isVisible: { equals: true } }],
    },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const category = catDocs[0] as any
  if (!category) return null

  const { docs: productDocs } = await payload.find({
    collection: 'products',
    where: {
      and: [
        { categories: { in: [category.id] } },
        { status: { equals: 'active' } },
        { isVisible: { equals: true } },
      ],
    },
    limit: 100,
    depth: 1,
    sort: 'name',
    overrideAccess: true,
  })

  return {
    category,
    products: productDocs.map(toShopCardProduct),
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category: slug } = await params
  const data = await getCategoryAndProducts(slug)
  if (!data) return { title: 'Category Not Found', robots: { index: false, follow: false } }

  const { category } = data
  const title = category.seoTitle || `${category.name} | Research Peptides`
  const description =
    category.seoDescription ||
    `Browse ${category.name} synthetic peptides for laboratory research use only. HPLC and mass spectrometry tested, shipped from the US.`
  const path = `/shop/${slug}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: 'website',
      url: path,
      siteName: 'Veracue Labs',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category: slug } = await params
  const data = await getCategoryAndProducts(slug)
  if (!data) notFound()

  const { category, products } = data
  const baseUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://veracuelabs.com').replace(/\/$/, '')
  const url = `${baseUrl}/shop/${slug}`

  const matchingHub = TOPIC_HUBS.find((h) =>
    products.some((p: any) => h.productSlugs.includes(String(p.slug).replace(/-spray$/, '')))
  )

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildCompactOrganizationNode(baseUrl),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collectionpage`,
        url,
        name: category.name,
        description:
          category.description ||
          `Laboratory research-use-only compounds in ${category.name} supplied by Veracue Labs.`,
        isPartOf: { '@id': `${baseUrl}/#website` },
        publisher: { '@id': `${baseUrl}/#organization` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        ...(products.length > 0 ? { mainEntity: { '@id': `${url}#itemlist` } } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${baseUrl}/shop` },
          { '@type': 'ListItem', position: 3, name: category.name, item: url },
        ],
      },
      ...(products.length > 0
        ? [
            {
              '@type': 'ItemList',
              '@id': `${url}#itemlist`,
              itemListElement: products.map((p: any, idx: number) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: p.name,
                url: `${baseUrl}/product/${p.slug}`,
              })),
            },
          ]
        : []),
    ],
  }

  return (
    <div className="bg-[#f0efeb] min-h-screen pt-28 sm:pt-36 pb-24 px-4 sm:px-6 md:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />

      <div className="max-w-[1440px] mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-[11px] font-semibold text-[#20221c]/55 uppercase tracking-widest mb-6">
          <Link href="/" className="hover:text-[#20221c] transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link href="/shop" className="hover:text-[#20221c] transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <span className="text-[#20221c]">{category.name}</span>
        </nav>

        <div className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10 mb-10 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a58d] mb-2">
            Research Category &bull; {products.length} {products.length === 1 ? 'Compound' : 'Compounds'}
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-[#20221c] tracking-tight mb-4">
            {category.name}
          </h1>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-3xl mb-5">
            {category.description ||
              `Explore ${category.name} synthetic peptides and laboratory reagents from Veracue Labs. Every compound in this category is supplied strictly for in-vitro laboratory research use only, with analytical HPLC and mass spectrometry testing and lot-specific Certificate of Analysis documentation available on request.`}
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link href="/how-to-read-a-peptide-coa" className="rounded-full bg-[#f0efeb] border border-[#eddcd2] px-4 py-2 text-[#20221c] hover:border-[#cb997e] transition-colors">
              How to Read a Peptide COA
            </Link>
            <Link href="/peptide-calculator" className="rounded-full bg-[#f0efeb] border border-[#eddcd2] px-4 py-2 text-[#20221c] hover:border-[#cb997e] transition-colors">
              Concentration Calculator
            </Link>
            <Link href="/certificates" className="rounded-full bg-[#f0efeb] border border-[#eddcd2] px-4 py-2 text-[#20221c] hover:border-[#cb997e] transition-colors">
              Certificates of Analysis
            </Link>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-14">
            {products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#eddcd2] p-10 text-center mb-14">
            <p className="text-neutral-600 text-sm mb-4">No active compounds are currently listed in this category.</p>
            <Link href="/shop" className="inline-block rounded-full bg-[#20221c] text-[#fff1e6] px-6 py-2.5 text-xs font-bold uppercase tracking-wider">
              Browse Full Catalog
            </Link>
          </div>
        )}

        {matchingHub && matchingHub.guideSlugs.length > 0 && (
          <section className="bg-white rounded-3xl border border-[#eddcd2] p-6 sm:p-10">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#20221c] mb-2">
              Related Research Guides
            </h2>
            <p className="text-sm text-neutral-600 mb-5">{matchingHub.description}</p>
            <div className="flex flex-wrap gap-3">
              {matchingHub.guideSlugs.map((guideSlug) => (
                <Link
                  key={guideSlug}
                  href={`/blog/${guideSlug}`}
                  className="rounded-xl bg-[#f0efeb] border border-[#eddcd2] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#20221c] hover:border-[#cb997e] transition-colors capitalize"
                >
                  {guideSlug.replace(/-/g, ' ')}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
