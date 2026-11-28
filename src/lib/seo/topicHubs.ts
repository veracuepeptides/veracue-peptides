export interface TopicHub {
  slug: string
  name: string
  description: string
  guideSlugs: string[]
  productSlugs: string[]
}

export const TOPIC_HUBS: TopicHub[] = [
  {
    slug: 'growth-hormone-secretagogues',
    name: 'Growth Hormone Secretagogues',
    description:
      'GHRH analogs and ghrelin-receptor secretagogues studied in vitro for somatotropic axis signaling and receptor selectivity.',
    guideSlugs: [
      'sermorelin-peptide-research-guide',
      'ipamorelin-research-guide',
      'ghrp-2-pralmorelin-research-guide',
      'ghrp-6-research-guide',
      'tesamorelin-molecular-identity-research-guide',
      'tesa-ipa-blend-research-guide',
    ],
    productSlugs: [
      'sermorelin',
      'cjc-1295-no-dac',
      'cjc-1295-w-dac',
      'ipamorelin',
      'ghrp-2',
      'ghrp-6',
      'tesamorelin',
      'tesa-ipa',
      'cjc-ipamorelin',
      'h-frag',
    ],
  },
  {
    slug: 'mitochondrial-longevity',
    name: 'Mitochondrial & Longevity Research',
    description:
      'Mitochondrial-derived peptides, NAD+ cofactors, and cardiolipin-targeting compounds investigated in cellular bioenergetics.',
    guideSlugs: [
      'nad-research-guide',
      'nad-plus-ahk-cu-metabolic-longevity-research',
      'mots-c-peptide-research-guide',
      'ss-31-peptide-research-guide',
      'epithalon-research-guide',
    ],
    productSlugs: ['nad-plus', 'mots-c', 'ss-31', 'epithalon', 'ahk-cu'],
  },
  {
    slug: 'metabolic-research',
    name: 'Metabolic & Lipid-Pathway Research',
    description:
      'Incretin receptor agonists, lipolytic fragments, and redox cofactors used in metabolic and cellular energy assays.',
    guideSlugs: [
      'glp-3rta-triple-receptor-agonist-explained',
      'aod-9604-research-guide',
      'lipo-c-research-guide',
      'l-carnitine-carnitine-shuttle-research-guide',
      'glutathione-research-guide',
    ],
    productSlugs: [
      'glp-3rta',
      'glp-t',
      'glp-s',
      'cagrilintide',
      'aod-9604',
      'lipo-c',
      'l-carnitine',
      'glutathione',
      '5-amino-1mq',
    ],
  },
  {
    slug: 'tissue-skin-research',
    name: 'Tissue, Skin & Copper Peptides',
    description:
      'Copper-binding tripeptides and cytoskeletal fragments studied in extracellular matrix, collagen, and cellular signaling models.',
    guideSlugs: ['ghk-cu-research-guide', 'tb-500-research-guide'],
    productSlugs: [
      'ghk-cu',
      'ahk-cu',
      'snap8',
      'bpc-157',
      'tb-500',
      'bpc-tb-500',
      'll-37',
      'glow',
      'klow',
    ],
  },
  {
    slug: 'neuro-immune-hormonal',
    name: 'Neuro, Immune & Hormonal Research',
    description:
      'Neuropeptides, melanocortin analogs, and thymic peptides examined in receptor-binding and neuroendocrine assays.',
    guideSlugs: [
      'kisspeptin-peptide-research-guide',
      'semax-peptide-research-neurotrophin-signaling',
      'kpv-peptide-research-guide',
      'thymosin-alpha-1-peptide-research-guide',
    ],
    productSlugs: [
      'kisspeptin',
      'semax',
      'selank',
      'semax-selank',
      'kpv',
      'thymosin-alpha-1',
      'pt-141',
      'melanotan-1',
      'melanotan-2',
      'hcg',
    ],
  },
  {
    slug: 'regulatory-ruo',
    name: 'Regulatory & Research-Use-Only Standards',
    description:
      'Reference guides on US Research Use Only (RUO) classification, FDA-approved vs experimental peptides, and laboratory compliance.',
    guideSlugs: [
      'what-peptides-are-fda-approved',
      'do-you-need-a-prescription-for-peptides',
      'are-peptides-safe-research-guide',
    ],
    productSlugs: [],
  },
]

function normalizeBaseSlug(slug: string): string {
  return slug.replace(/-spray$/, '')
}

export function getHubForProduct(productSlug: string): TopicHub | undefined {
  const base = normalizeBaseSlug(productSlug)
  return TOPIC_HUBS.find((hub) => hub.productSlugs.includes(base))
}

export function getHubForGuide(guideSlug: string): TopicHub | undefined {
  return TOPIC_HUBS.find((hub) => hub.guideSlugs.includes(guideSlug))
}

export function getSiblingGuideSlugs(guideSlug: string, limit = 3): string[] {
  const hub = getHubForGuide(guideSlug)
  if (!hub) return []
  return hub.guideSlugs.filter((s) => s !== guideSlug).slice(0, limit)
}
