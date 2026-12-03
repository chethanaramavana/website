import type { Metadata } from 'next';
import FreeQuizPage from '@/app/free-quiz-page';
import '../free-mcq/quiz.css';


export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '₹20 Real Numbers Quiz — 30 MCQs | Ramavana Mathematical Center',
  description: 'CBSE Class 10 Real Numbers practice: 30 exam-style MCQs, instant marks and worked solutions. Sign in with Google; ₹20 chapter access, with repeat attempts included.',
  alternates: { canonical: '/cbse/grade-10/ch-1/mcq' },
  openGraph: { title: '₹20 Class 10 Real Numbers Quiz — 30 MCQs', description: 'Practise, see your marks out of 30, and learn from every worked solution.', url: '/cbse/grade-10/ch-1/mcq' },
};

export default function Page() { return <FreeQuizPage chapter={1}/>; }
