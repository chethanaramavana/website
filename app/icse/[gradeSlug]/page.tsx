import ChapterTable, { gradeFromSlug } from '@/app/all-chapters/chapter-table';
import { notFound } from 'next/navigation';

export default async function GradePage({ params }: { params: Promise<{ gradeSlug: string }> }) {
  const { gradeSlug } = await params;
  const grade = gradeFromSlug('ICSE', gradeSlug);
  if (!grade) notFound();
  return <ChapterTable board="ICSE" grade={grade} />;
}
