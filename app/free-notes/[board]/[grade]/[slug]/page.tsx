import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ChapterNotesContent from '@/app/notes/chapter-content';
import { findPublicNote, publicNotes, publicNotePath } from '@/lib/public-notes';
import { quizPath } from '@/lib/free-quizzes/catalog';
import { publicNotesExamTips } from '@/lib/public-notes-exam-tips';

type Params = { board: string; grade: string; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams() {
  return publicNotes.map(note => ({ board: 'cbse', grade: `grade-${note.grade}`, slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { board, grade, slug } = await params;
  const note = findPublicNote(board, grade, slug);
  if (!note) notFound();
  return {
    title: `${note.title} — Free CBSE Grade ${note.grade} Notes | Ramavana`,
    description: `Read complete ${note.title} notes for CBSE Grade ${note.grade}, with explanations and worked examples. Free to read without Google sign-in.`,
    alternates: { canonical: `https://ramavanamath.com${publicNotePath(note)}` },
  };
}

export default async function PublicNotesPage({ params }: Props) {
  const { board, grade, slug } = await params;
  const note = findPublicNote(board, grade, slug);
  if (!note) notFound();
  const embeddedPractice = note.notesSlug === 'g11-relations-functions' || note.notesSlug === 'g12-integrals';
  return <>
    <nav className="rmc-container free-notes-breadcrumb" aria-label="Free notes navigation"><a href="/free-notes">Free Notes</a><span>CBSE Grade {note.grade} · No sign-in needed</span></nav>
    <ChapterNotesContent params={Promise.resolve({ slug: note.notesSlug })} practiceHref={embeddedPractice ? quizPath(note.chapter, note.grade) : undefined} />
    <section className="rmc-container free-notes-exam-tips" aria-labelledby="exam-tips-title"><h2 id="exam-tips-title">Exam tips</h2><ul>{publicNotesExamTips[note.notesSlug].map(tip=><li key={tip}>{tip}</li>)}</ul></section>
    {!embeddedPractice && <aside className="rmc-container free-notes-practice"><a href={quizPath(note.chapter, note.grade)}>Practise this chapter with our 30-question MCQ test</a></aside>}
  </>;
}
