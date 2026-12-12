import { path, type Lang } from '../i18n/ui';

const SITE = 'https://wykswr.github.io';

export const sameAs = [
  'https://www.linkedin.com/in/yukai22/',
  'https://github.com/wykswr',
  'https://www.kaggle.com/wangyk159',
];

/** schema.org Person for the site owner. Public details only: no email or phone. */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: 'Yukai Wang',
    url: `${SITE}/`,
    image: `${SITE}/og.png`,
    jobTitle: 'AI Software Engineer',
    worksFor: { '@type': 'Organization', name: 'Next World Ventures' },
    homeLocation: { '@type': 'Place', name: 'Vancouver, British Columbia, Canada' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'The University of British Columbia' },
      { '@type': 'CollegeOrUniversity', name: 'Sun Yat-sen University' },
    ],
    knowsAbout: ['Machine learning', 'AI applications', 'AI agents', 'Computer vision', 'Bioinformatics'],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'AWS Certified Developer – Associate',
      url: 'https://www.credly.com/badges/48f0ce27-3d5f-4446-bea3-4892b92f5b9e',
    },
    sameAs,
  };
}

export function websiteSchema(lang: Lang, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    name: 'Yukai Wang',
    url: `${SITE}${path(lang, '/')}`,
    description,
    inLanguage: ['en', 'zh-CN', 'ja'],
    author: { '@id': `${SITE}/#person` },
  };
}

export function breadcrumbSchema(lang: Lang, title: string, slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Yukai Wang', item: `${SITE}${path(lang, '/')}` },
      { '@type': 'ListItem', position: 2, name: title, item: `${SITE}${path(lang, `/projects/${slug}/`)}` },
    ],
  };
}
