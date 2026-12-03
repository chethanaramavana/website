import { notFound } from 'next/navigation';
import ChapterTable, { gradeFromSlug } from '@/app/all-chapters/chapter-table';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ gradeSlug: string }> };
export async function generateMetadata({ params }: Props) {
  const { gradeSlug } = await params;
  return { title: `ICSE ${gradeSlug.replace('grade-', 'Grade ')} · All chapters | Ramavana Mathematical Center` };
}
export default async function Page({ params }: Props) {
  const grade = gradeFromSlug('ICSE', (await params).gradeSlug);
  if (!grade) notFound();
  return <ChapterTable board="ICSE" grade={grade} />;
}
