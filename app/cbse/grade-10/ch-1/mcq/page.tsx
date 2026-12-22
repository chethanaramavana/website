import type { Metadata } from 'next';
import FreeQuizPage from '@/app/free-quiz-page';
import '../free-mcq/quiz.css';


export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Free Real Numbers Sample Quiz — 30 MCQs | Ramavana Mathematical Center',
  description: 'CBSE Class 10 Real Numbers free sample: 30 MCQs, instant marks and worked solutions. Try it without Google sign-in.',
  alternates: { canonical: '/cbse/grade-10/ch-1/mcq' },
  openGraph: { title: 'Free Class 10 Real Numbers Sample — 30 MCQs', description: 'Practise, see your marks out of 30, and learn from every worked solution.', url: '/cbse/grade-10/ch-1/mcq' },
};

export default function Page() { return <FreeQuizPage chapter={1}/>; }
