import { getOrganizationIdentityFields, getSiteIdentity } from '@/lib/site/identity'

// Serializes a JSON-LD object for use inside <script type="application/ld+json">.
// Escapes "<" (so "</script>" in CMS-authored text cannot break out of the tag) and the
// U+2028/U+2029 line separators, which are valid in JSON but not in older JS parsers.
// The replacement strings use a double backslash so the output contains the literal
// six-character escape sequence; a single backslash would evaluate back to the raw character.
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

/**
 * Compact Organization node for per-page JSON-LD graphs so publisher, creator, and seller
 * references (@id: `${baseUrl}/#organization`) resolve on every URL, not just the homepage.
 */
export function buildCompactOrganizationNode(baseUrl: string) {
  const identity = getSiteIdentity()
  const optional = getOrganizationIdentityFields()
  return {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'Veracue Labs',
    alternateName: ['Veracue', 'Veracue Lab', identity.legalName],
    legalName: identity.legalName,
    url: baseUrl,
    foundingDate: '2026-10',
    description: 'Supplier of research-use-only synthetic peptides for laboratory research.',
    email: identity.supportEmail,
    logo: {
      '@type': 'ImageObject',
      // Same file the homepage Organization node uses, so the shared @id never carries two different logos.
      url: `${baseUrl}/veracue-images/logo-header.png`,
    },
    ...optional,
  }
}
