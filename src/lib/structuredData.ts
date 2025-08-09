export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mission Metal Buildings',
    url: 'https://missionmb.com',
    telephone: '+1-321-977-5059',
    sameAs: [
      // Add social links when available
    ],
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

// Basic Project gallery JSON-LD. For richer data add location, size, dates, etc.
export function projectsJsonLd(projects: { title: string; slug: string; image: string; alt?: string; width?: number; height?: number }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://missionmb.com/gallery/${p.slug}`,
      name: p.title,
  image: p.image.startsWith('http') ? p.image : `https://missionmb.com${p.image}`,
  ...(p.alt ? { alternateName: p.alt } : {}),
    })),
  };
}

export function articleJsonLd(article: { title: string; slug: string; date: string; excerpt: string; cover?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    datePublished: article.date,
    dateModified: article.date,
    description: article.excerpt,
    url: `https://missionmb.com/blog/${article.slug}`,
    image: article.cover ? (article.cover.startsWith('http') ? article.cover : `https://missionmb.com${article.cover}`) : undefined,
    publisher: {
      '@type': 'Organization',
      name: 'Mission Metal Buildings'
    }
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
