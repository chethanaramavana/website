import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/teacher/', '/student/', '/dev-login'] },
    sitemap: 'https://ramavanamath.com/sitemap.xml',
  };
}
