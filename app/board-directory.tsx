import LearningHeader from './learning-header';
import { SiteFooter } from './brand';
import { chaptersByBoard } from '@/lib/chapter-lists';
import './all-chapters/chapter-table.css';

export default function BoardDirectory({board}: {board:'CBSE'|'ICSE'}) {
  const grades = Object.keys(chaptersByBoard[board]).map(Number).filter(grade => chaptersByBoard[board][grade].length).sort((a,b)=>a-b);
  return <div className="identity-learning"><LearningHeader /><main className="ct-page rmc-container">
    <h1>{board} Mathematics</h1><p className="ct-lead">Choose your class to browse every chapter, free public notes and available practice materials. No sign-in is needed to browse.</p>
    <div className="sample-cards" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16}}>{grades.map(grade=><a className="ct-package" style={{margin:0,minHeight:80}} key={grade} href={`/${board.toLowerCase()}/grade-${grade}`}>Class {grade}</a>)}</div>
    <p><a href="/free-notes">Browse all free notes</a></p>
  </main><SiteFooter /></div>;
}
