import type { Metadata } from 'next';
import { publicNotes, publicNotePath } from '@/lib/public-notes';

export const metadata: Metadata = {
  title: 'Free CBSE Maths Notes | Grades 6–12 | Ramavana',
  description: 'Read 14 complete CBSE mathematics chapter notes with explanations, diagrams and worked examples. Two chapters per grade, from Grade 6 to Grade 12. No sign-in needed.',
  alternates: { canonical: 'https://ramavanamath.com/free-notes' },
};

export default function FreeNotesIndex() {
  return <main className="rmc-container free-notes-index">
    <header><p className="rmc-eyebrow">CBSE · Grades 6–12</p><h1>Free Maths Notes</h1><p>Read complete chapter notes, follow the worked examples and explore the diagrams. No Google sign-in needed.</p><p>Tests, worksheets, written practice papers and packages have their own sign-in and access requirements.</p></header>
    <div className="free-notes-grades">{[6, 7, 8, 9, 10, 11, 12].map(grade => <section key={grade} aria-labelledby={`grade-${grade}`}>
      <h2 id={`grade-${grade}`}>Grade {grade}</h2><ul>{publicNotes.filter(note => note.grade === grade).map(note => <li key={note.notesSlug}><a href={publicNotePath(note)}>{note.title}</a></li>)}</ul>
    </section>)}</div>
  </main>;
}
