import { Metadata } from 'next';

export const SITE_URL = 'https://www.karmaglobals.com';
export const DEFAULT_TITLE = 'Karma Globals | AI-Powered Digital Marketing Agency India';
export const DEFAULT_DESCRIPTION = 'India\'s leading AI-powered digital marketing agency specializing in Real Estate & E-Commerce. Get high-quality leads, WhatsApp automation & news PR.';

export interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}

/**
 * Generates standard Next.js metadata configuration
 */
export function generateMetadata({
  title,
  description,
  path = '',
  ogImage = '/og/default.jpg',
  noIndex = false,
}: SEOProps = {}): Metadata {
  const finalTitle = title ? `${title} | Karma Globals` : DEFAULT_TITLE;
  const finalDescription = description && description.length > 155 
    ? `${description.substring(0, 152)}...` 
    : (description || DEFAULT_DESCRIPTION);
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title: finalTitle,
    description: finalDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      url: canonicalUrl,
      siteName: 'Karma Globals Digital Technology',
      images: [
        {
          url: `${SITE_URL}${ogImage}`,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDescription,
      images: [`${SITE_URL}${ogImage}`],
      creator: '@KarmaGlobals',
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    metadataBase: new URL(SITE_URL),
  };
}

/**
 * Generates Organization Schema
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    'name': 'Karma Globals Digital Technology',
    'url': SITE_URL,
    'logo': `${SITE_URL}/images/logo.png`,
    'sameAs': [
      'https://www.facebook.com/karmaglobals',
      'https://www.instagram.com/karmaglobals',
      'https://www.linkedin.com/company/karma-globals-digital-technology',
      'https://twitter.com/karmaglobals',
      'https://www.youtube.com/@karmaglobals'
    ],
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+91-7379455500',
      'contactType': 'sales',
      'email': 'rahul@karmaglobals.com',
      'areaServed': 'IN',
      'availableLanguage': ['en', 'hi']
    }
  };
}

/**
 * Generates LocalBusiness Schema (Noida location)
 */
export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#local-business`,
    'name': 'Karma Globals Digital Technology',
    'image': `${SITE_URL}/images/office-noida.jpg`,
    'url': SITE_URL,
    'telephone': '+91-7379455500',
    'email': 'rahul@karmaglobals.com',
    'priceRange': '₹₹₹',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Sector 62, Noida',
      'addressLocality': 'Noida',
      'addressRegion': 'Uttar Pradesh',
      'postalCode': '201301',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '28.6273',
      'longitude': '77.3725'
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
      ],
      'opens': '09:00',
      'closes': '19:00'
    },
    'areaServed': [
      {
        '@type': 'AdministrativeArea',
        'name': 'Noida'
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Delhi NCR'
      },
      {
        '@type': 'Country',
        'name': 'India'
      }
    ]
  };
}

/**
 * Generates Service Schema for a specific service page
 */
export function getServiceSchema(service: {
  title: string;
  description: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': service.title,
    'serviceType': 'Digital Marketing',
    'provider': {
      '@type': 'Organization',
      'name': 'Karma Globals Digital Technology',
      'url': SITE_URL
    },
    'description': service.description,
    'url': `${SITE_URL}/services/${service.slug}`,
    'areaServed': {
      '@type': 'Country',
      'name': 'India'
    }
  };
}

/**
 * Generates BreadcrumbList Schema
 */
export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': item.name,
      'item': `${SITE_URL}${item.item}`
    }))
  };
}

/**
 * Generates FAQPage Schema
 */
export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
}
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    'url': SITE_URL,
    'name': 'Karma Globals Digital Technology',
    'description': 'AI-Powered Digital Marketing Agency for Real Estate & E-Commerce',
    'publisher': {
      '@id': `${SITE_URL}/#organization`
    },
    'potentialAction': {
      '@type': 'SearchAction',
      'target': `${SITE_URL}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}
