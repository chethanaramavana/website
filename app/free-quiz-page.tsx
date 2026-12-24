import icse7Notes from '@/lib/icse7-notes.json';
import g6ReaderNotes from '@/lib/g6-reader-notes.json';
import { icse6Notes } from '@/lib/icse6-notes';
import { icseUpperNotes } from '@/lib/icse-upper-papers';
import cbse89Notes from '@/lib/cbse89-notes.json';
import GoogleSignIn from './google-sign-in';
import LearningHeader from './learning-header';
import { SiteFooter } from './brand';
import { notFound } from 'next/navigation';
import { quizPrice, type QuizBoard } from '@/lib/free-quizzes/catalog';
import Quiz from '@/app/cbse/grade-10/ch-1/free-mcq/quiz';
import '@/app/cbse/grade-10/ch-1/free-mcq/quiz.css';
import { getGoogleUser, googleSignInPath } from '@/app/google-auth';
import { freeQuizzes } from '@/lib/free-quizzes';
import { hasMcqAccess } from '@/lib/mcq-access';
import McqCheckout from '@/app/mcq-checkout';
import { publicNotes, publicNotePath } from '@/lib/public-notes';
import AnonymousSampleQuiz from './anonymous-sample-quiz';
export default async function FreeQuizPage({chapter,grade=10,board='CBSE'}:{chapter:number;grade?:number;board?:QuizBoard}) {
  const quiz = freeQuizzes.find(q=>q.chapter===chapter && q.grade===grade && q.board===board);
  const price = quizPrice(chapter,grade,board);
  if(!quiz) notFound();
  const notesSlug = board === 'ICSE' && grade === 7 ? Object.keys(icse7Notes).find(slug => icse7Notes[slug as keyof typeof icse7Notes].back.href === `/icse/grade-7/ch-${chapter}`) : undefined;
  const g6Slug = board === 'CBSE' && grade === 6 ? Object.values(g6ReaderNotes as Record<string, { slug: string; number: number }>).find((n) => n.number === chapter)?.slug : undefined;
  const icse6Slug = board === 'ICSE' && grade === 6 ? icse6Notes.find((n) => n.number === chapter)?.slug : undefined;
  const g7Slug = board === 'CBSE' && grade === 7 ? icseUpperNotes.find((n) => n.board === 'CBSE' && n.grade === 7 && n.number === chapter)?.slug : undefined;
  const g8Slug = board === 'CBSE' && grade === 8 ? Object.keys(cbse89Notes).find((k) => (cbse89Notes as Record<string, {back: {href: string}}>)[k].back.href === `/cbse/grade-8/ch-${chapter}`) : undefined;
  const icse10Slug = board === 'ICSE' && (grade === 10 || grade === 9 || grade === 8) ? icseUpperNotes.find((n) => n.board === 'ICSE' && n.grade === grade && n.number === chapter)?.slug : undefined;
  const publicNote = board === 'CBSE' ? publicNotes.find(note => note.grade === grade && note.chapter === chapter) : undefined;
  const notesHref = publicNote ? publicNotePath(publicNote) : icse10Slug ? `/notes/${icse10Slug}` : g8Slug ? `/notes/${g8Slug}` : notesSlug ? `/notes/${notesSlug}` : g6Slug ? `/notes/${g6Slug}` : icse6Slug ? `/notes/${icse6Slug}` : g7Slug ? `/notes/${g7Slug}` : undefined;
  const user = await getGoogleUser();
  if (price === 0 && !user) return <AnonymousSampleQuiz title={quiz.title} questions={quiz.questions} notesHref={notesHref} grade={grade} />;
  let allowed=false,failed=false;
  if(user) {try {allowed=await hasMcqAccess(user,chapter,grade,board);}catch {failed=true;}}
  if(allowed && user) return <Quiz notesHref={notesHref} email={user.email} userId={user.userId} displayName={user.displayName} questions={quiz.questions} chapter={chapter} grade={grade} board={board} title={quiz.title}/>;
  return <div className="free-quiz"><LearningHeader signedIn={!!user} /><main><nav><a href="/">Ramavana Mathematical Center</a> / {board==='ICSE'?<a href={`/icse/grade-${grade}`}>ICSE Grade {grade}</a>:<a href={grade===10?"/cbse/grade-10/mcq":`/cbse/grade-${grade}`}>CBSE Class {grade}</a>}</nav><section className="fq-intro"><img src="/ramavana-mark.png" alt="Ramavana mathematical logo" style={{width:80,height:80,objectFit:"contain"}}/><span className="fq-badge">{price === 0 ? 'FREE SAMPLE TEST' : `₹${price/100} · CHAPTER MCQ ACCESS`}</span><h1>{quiz.title}</h1><h2>{quiz.questions.length}-question MCQ practice</h2>{notesHref && <p><a href={notesHref}>Step 1: Read free chapter notes</a> · Step 2: MCQs · Written exam paper: separate ₹30 purchase, retakes included.</p>}<p>After submission, see your marks and all worked solutions.</p>{grade === 12 && chapter === 7 ? <p>Get your score automatically as soon as you submit, then review the correct answers and worked solutions.</p> : <p>Your name, email, answers and score will be saved for your teacher to review.</p>}{!user?<><p>{price === 0 ? 'Sign in with Google to start this free test.' : 'Sign in with Google to purchase or open your chapter quiz.'}</p><GoogleSignIn href={googleSignInPath(quiz.path)} /></>:failed?<p role="alert">Your chapter access could not be checked. Please refresh and try again.</p>:<McqCheckout chapter={chapter} grade={grade} board={board} count={quiz.questions.length} title={quiz.title} name={user.displayName} email={user.email}/>}<p><a href="/privacy-policy">Privacy policy</a></p></section></main><SiteFooter /></div>;
}
