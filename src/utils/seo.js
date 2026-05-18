const SITE_URL = 'https://luxbyt.com';
const SITE_NAME = 'Luxbyt';
const TWITTER_HANDLE = '@luxbyt';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;
const DEFAULT_DESCRIPTION =
  'Luxbyt is a skin marketplace and crypto gaming hub. Buy, sell, and trade CS2 skins, deposit and withdraw crypto, and play provably-fair Cases, Crash, Mines, Roulette, Plinko, and Battles on the same balance.';

export function seoMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  noindex = false,
  breadcrumbs = null,
} = {}) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Skin Marketplace and Crypto Gaming Hub`;

  const meta = {
    title: fullTitle,
    meta: [
      { vmid: 'description', name: 'description', content: description },
      { vmid: 'robots', name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' },

      { vmid: 'og:site_name', property: 'og:site_name', content: SITE_NAME },
      { vmid: 'og:type', property: 'og:type', content: 'website' },
      { vmid: 'og:url', property: 'og:url', content: url },
      { vmid: 'og:title', property: 'og:title', content: fullTitle },
      { vmid: 'og:description', property: 'og:description', content: description },
      { vmid: 'og:image', property: 'og:image', content: image },

      { vmid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
      { vmid: 'twitter:site', name: 'twitter:site', content: TWITTER_HANDLE },
      { vmid: 'twitter:title', name: 'twitter:title', content: fullTitle },
      { vmid: 'twitter:description', name: 'twitter:description', content: description },
      { vmid: 'twitter:image', name: 'twitter:image', content: image },
    ],
    link: [
      { vmid: 'canonical', rel: 'canonical', href: url },
    ],
  };

  if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
    meta.script = [
      {
        vmid: 'ld-breadcrumbs',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            item: b.path ? `${SITE_URL}${b.path}` : undefined,
          })),
        }),
      },
    ];
    meta.__dangerouslyDisableSanitizersByTagID = {
      'ld-breadcrumbs': ['innerHTML'],
    };
  }

  return meta;
}

export { SITE_URL, SITE_NAME };
