import type { MetadataRoute } from 'next';
import { sampleLessons } from '@/lib/sample-lessons';
import { natureStories } from '@/lib/nature-stories';
import { publicNotes, publicNotePath } from '@/lib/public-notes';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/about', '/contact', '/sample-learning', '/puzzles-and-facts', '/maths-around-us', '/careers', '/terms', '/privacy-policy',
    ...sampleLessons.map(lesson => `/sample-learning/${lesson.slug}`),
    ...natureStories.map(story => story.href),
    '/free-notes', ...publicNotes.map(publicNotePath),
  ];
  return paths.map(path => ({ url: `https://ramavanamath.com${path === '/' ? '/' : path}` }));
}
