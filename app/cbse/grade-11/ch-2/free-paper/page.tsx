import type { Metadata } from 'next';
import { getGoogleUser, googleSignInPath } from '@/app/google-auth';
import { relationsPracticePaper } from '@/lib/relations-practice-paper';
import Tex from '@/app/notes/tex';
import RelationsTest from './test';
import './paper.css';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {title:'Free Relations and Functions test · 30 marks | Ramavana',description:'A free, timed Class 11 chapter test. Submit MCQs and written answers to unlock solutions.'};
export default async function RelationsPaper() {
  const user = await getGoogleUser();
  if (!user) return <main className="relations-paper"><nav><a href="/cbse/grade-11/ch-2">← Relations and Functions</a></nav><header><img src="/ramavana-paper-logo.png" alt="Ramavana Mathematical Center" width="170"/><p>CBSE CLASS XI · MATHEMATICS</p><h1>Relations and Functions</h1><p>Free chapter practice · 30 marks · 60 minutes</p></header><p>Work through the questions in your notebook, then open each worked solution to check your reasoning.</p>{relationsPracticePaper.map(q=><section className="relations-question" key={q.number}><h2>Question {q.number} · {q.marks} {q.marks===1?'mark':'marks'}</h2><p><Tex>{q.question}</Tex></p>{'options' in q&&q.options&&<ol type="A">{q.options.map(o=><li key={o}><Tex>{o}</Tex></li>)}</ol>}{'assertion' in q&&<p>A: Both true, reason explains assertion. B: Both true, reason does not explain assertion. C: Assertion true, reason false. D: Assertion false, reason true.</p>}<details><summary>View worked solution</summary><Tex>{q.solution}</Tex></details></section>)}<p><a href={googleSignInPath('/cbse/grade-11/ch-2/free-paper')}>Optional: sign in to submit your answers for private teacher marking</a></p></main>;
  return <RelationsTest userId={user.userId} name={user.displayName} />;
}
