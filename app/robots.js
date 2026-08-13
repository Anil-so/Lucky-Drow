export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://luckycrown.in';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/', '/account/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
