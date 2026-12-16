import type { MetadataRoute } from 'next';
import { sampleLessons } from '@/lib/sample-lessons';
import { natureStories } from '@/lib/nature-stories';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/about', '/contact', '/sample-learning', '/maths-around-us', '/careers', '/terms', '/privacy-policy',
    ...sampleLessons.map(lesson => `/sample-learning/${lesson.slug}`),
    ...natureStories.map(story => story.href),
  ];
  return paths.map(path => ({ url: `https://ramavanamath.com${path === '/' ? '/' : path}` }));
}
