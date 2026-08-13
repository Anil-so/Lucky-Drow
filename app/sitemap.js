export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://luckycrown.in';

  const routes = [
    '',
    '/draws',
    '/prizes',
    '/results',
    '/winners',
    '/how-it-works',
    '/faq',
    '/about',
    '/contact',
    '/terms',
    '/privacy',
    '/refund-policy',
    '/responsible-play',
    '/verify-ticket',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
