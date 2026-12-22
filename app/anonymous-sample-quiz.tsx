'use client';
import { useState } from 'react';
import LearningHeader from './learning-header';
import { SiteFooter } from './brand';
import MathText from './notes/math-text';
import PaperFigure from './paper-figure';
import type { Question } from './cbse/grade-10/ch-1/free-mcq/questions';

// Only the two catalogued free samples use this anonymous, browser-local quiz.
// Paid quiz APIs, account drafts and teacher records retain their access checks.
export default function AnonymousSampleQuiz({title,questions,notesHref,grade}:{title:string;questions:Question[];notesHref?:string;grade:number}) {
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [submitted,setSubmitted]=useState(false);
  const score=questions.filter((q,i)=>answers[i]===q.answer).length;
  return <div className="free-quiz"><LearningHeader /><main><section className="fq-intro"><span className="fq-badge">Free sample test · No sign-in</span><h1>{title}</h1><p>Choose one answer per question. Submit to see your marks and worked solutions. This anonymous attempt is not saved to a teacher account; keep this page open until you finish.</p>{notesHref&&<p><a href={notesHref}>Read free notes</a></p>}</section>
    {submitted&&<section className="fq-result" role="status"><h2>Your marks: {score} / {questions.length}</h2><p>{score===questions.length?'Wonderful work! ♥':'Well done for practising. Read each explanation to learn from your answers.'}</p></section>}
    {questions.map((q,i)=><section className="fq-question" key={i}><h2>Question {i+1}</h2><p><MathText>{q.prompt}</MathText></p>{q.figure&&<PaperFigure spec={q.figure} />}<fieldset disabled={submitted}><legend>Choose an answer</legend>{q.options.map((option,j)=><label key={j} style={{display:'block',padding:12}}><input type="radio" name={`sample-${i}`} checked={answers[i]===j} onChange={()=>setAnswers({...answers,[i]:j})} /> <MathText>{option}</MathText></label>)}</fieldset>{submitted&&<div className={answers[i]===q.answer?'fq-solution fq-correct':'fq-solution fq-incorrect'}><h3>{answers[i]===q.answer?'✓ Correct! ♥':answers[i]===undefined?'Not answered':'✕ Incorrect'}</h3><p>Correct answer: <MathText>{q.options[q.answer]}</MathText></p><p><MathText>{q.solution}</MathText></p></div>}</section>)}
    {!submitted&&<button onClick={()=>setSubmitted(true)}>Submit and see results</button>}
    <p><a href={`/cbse/grade-${grade}`}>Back to Class {grade}</a></p>
  </main><SiteFooter /></div>;
}
