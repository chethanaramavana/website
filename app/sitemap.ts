import type { MetadataRoute } from 'next';
import { sampleLessons } from '@/lib/sample-lessons';
import { natureStories } from '@/lib/nature-stories';
import { publicNotes, publicNotePath } from '@/lib/public-notes';
import { chaptersByBoard } from '@/lib/chapter-lists';
import { getPublishedPuzzles } from '@/lib/public-weekly-problems';

export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const puzzles = await getPublishedPuzzles();
  const paths = [
    '/', '/about', '/contact', '/sample-learning', '/puzzles-and-facts', '/maths-around-us', '/careers', '/terms', '/privacy-policy',
    ...sampleLessons.map(lesson => `/sample-learning/${lesson.slug}`),
    ...natureStories.map(story => story.href),
    '/free-notes', ...publicNotes.map(publicNotePath),
    '/maths-basics', '/cbse', '/icse',
    ...(['CBSE','ICSE'] as const).flatMap(board=>Object.keys(chaptersByBoard[board]).filter(grade=>chaptersByBoard[board][Number(grade)].length).map(grade=>`/${board.toLowerCase()}/grade-${grade}`)),
    ...puzzles.map(puzzle=>`/puzzles-and-facts/${puzzle.number}`),
  ];
  return paths.map(path => ({ url: `https://ramavanamath.com${path === '/' ? '/' : path}` }));
}
