import { notFound } from 'next/navigation';
import FreeQuizPage from '@/app/free-quiz-page';
import { icseQuizChapters, icse8QuizCounts, icse9QuizCounts, quizPath, quizPrice } from '@/lib/free-quizzes/catalog';

type Props = { params: Promise<{ gradeSlug: string; chapterSlug: string }> };
async function chapterOf({ params }: Props) {
  const { gradeSlug, chapterSlug } = await params;
  const chapter = Number(/^ch-(\d+)$/.exec(chapterSlug)?.[1]);
  const grade = gradeSlug === 'grade-6' ? 6 : gradeSlug === 'grade-7' ? 7 : gradeSlug === 'grade-8' ? 8 : gradeSlug === 'grade-9' ? 9 : gradeSlug === 'grade-10' ? 10 : gradeSlug === 'grade-12' ? 12 : 0;
  const names = icseQuizChapters(grade);
  if (!grade || !Number.isInteger(chapter) || chapter < 1 || chapter > names.length) notFound();
  return { grade, chapter, name: names[chapter - 1] };
}
export async function generateMetadata(props: Props) {
  const { grade, chapter, name } = await chapterOf(props);
  if (grade >= 11) { const p = quizPrice(chapter, grade, 'ICSE'); return { title: `${p === 0 ? 'Free' : `₹${p / 100}`} ${name} MCQs — ISC Grade ${grade} | Ramavana Mathematical Center`, description: `40 MCQs for ISC Grade ${grade} ${name}, including assertion–reason questions, with worked solutions.`, alternates: { canonical: quizPath(chapter, grade, 'ICSE') } }; }
  return grade === 8 || grade === 9 ? { title: `Free ${name} MCQs — ICSE Grade ${grade} | Ramavana Mathematical Center`, description: `${(grade === 8 ? icse8QuizCounts : icse9QuizCounts)[chapter - 1] ?? 30} free MCQs for ICSE Grade ${grade} ${name}, with higher-order, assertion–reason questions and worked solutions.`, alternates: { canonical: quizPath(chapter, grade, 'ICSE') } } : { title: `₹30 ${name} MCQs — ICSE Grade ${grade} | Ramavana Mathematical Center`, description: `30 MCQs for ICSE Grade ${grade} ${name}, with 10 higher-order questions and worked solutions. ₹30 per chapter.`, alternates: { canonical: quizPath(chapter, grade, 'ICSE') } };
}
export default async function Page(props: Props) { const { grade, chapter } = await chapterOf(props); return <FreeQuizPage chapter={chapter} grade={grade} board="ICSE" />; }
