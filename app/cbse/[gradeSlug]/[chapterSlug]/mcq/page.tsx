import { notFound } from 'next/navigation';
import FreeQuizPage from '@/app/free-quiz-page';
import { quizListings, quizPrice } from '@/lib/free-quizzes/catalog';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ gradeSlug: string; chapterSlug: string }> };
async function chapterOf({ params }: Props) {
  const p = await params;
  const grade = Number(/^grade-(\d+)$/.exec(p.gradeSlug)?.[1]);
  const chapter = Number(/^ch-(\d+)$/.exec(p.chapterSlug)?.[1]);
  const quiz = quizListings.find(q => q.board === 'CBSE' && q.grade === grade && q.chapter === chapter);
  if (!quiz) notFound();
  return quiz;
}
export async function generateMetadata(props: Props) {
  const quiz = await chapterOf(props);
  const price = quizPrice(quiz.chapter, quiz.grade);
  return {
    title: `${price === 0 ? 'Free' : `₹${price / 100}`} ${quiz.title} Quiz — 30 MCQs | CBSE Class ${quiz.grade} | Ramavana Mathematical Center`,
    description: `CBSE Class ${quiz.grade} ${quiz.title}: 30 MCQs with worked solutions. Google sign-in and ${price === 0 ? 'sample test access' : `₹${price / 100} chapter access`} required.`,
    alternates: { canonical: quiz.path },
  };
}
export default async function Page(props: Props) {
  const quiz = await chapterOf(props);
  return <FreeQuizPage chapter={quiz.chapter} grade={quiz.grade} />;
}
