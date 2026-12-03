import { ArrowRight, BookOpen, CheckCircle2, FileText, Lock, Sparkles } from 'lucide-react';
import { getGoogleUser, googleSignInPath } from '@/app/google-auth';
import LearningHeader from '@/app/learning-header';
import { SiteFooter } from '@/app/brand';
import { getDatabase } from '@/lib/server';
import { chaptersByBoard } from '@/lib/chapter-lists';
import { getPaperDefinition, getAdditionalChapterPapers } from '@/lib/papers';
import { quizListings, quizPrice } from '@/lib/free-quizzes/catalog';
import { worksheetLinks } from '@/lib/worksheets/links';
import { g11PracticeChapters, g11PracticeReady, g11PracticePath, g12PracticeChapters, g12PracticeReady, g12PracticePath } from '@/lib/g12-practice-catalog';
import { hasGrade10Package, isGrade10PackageTest } from '@/lib/grade10-package-access';
import { hasGrade12Package, isGrade12PackageTest } from '@/lib/grade12-package-access';
import { hasIcse10Package, isIcse10PackageTest } from '@/lib/icse10-package-access';
import './chapter-table.css';

type Board = 'CBSE' | 'ICSE';
const packages: Record<string, { href: string; price: string; until: string; title: string }> = {
  'CBSE-10': { href: '/cbse/grade-10/complete-package', price: '₹1,000', until: '31 March 2027', title: 'Complete Practice Package' },
  'CBSE-12': { href: '/cbse/grade-12/board-package', price: '₹1,500', until: '31 May 2027', title: 'Board Exam Package' },
  'ICSE-10': { href: '/icse/grade-10/complete-package', price: '₹1,000', until: '31 March 2027', title: 'Complete Practice Package' },
};

/** Every chapter of one grade in a single table, with direct links to notes, MCQs, papers and worksheets, and what the student already owns. */
export default async function ChapterTable({ board, grade }: { board: Board; grade: number }) {
  const chapters = chaptersByBoard[board][grade] ?? [];
  const base = `/${board.toLowerCase()}/grade-${grade}`;
  const user = await getGoogleUser();
  let paid = new Set<string>(), covered = (_id: string) => false;
  if (user) {
    try {
      const rows = await getDatabase().prepare("SELECT paper_id FROM payment_requests WHERE user_id=? AND status='approved' AND amount_paise>0").bind(user.userId).all<{ paper_id: string }>();
      paid = new Set(rows.results.map((r) => r.paper_id));
      const [c10, c12, i10] = await Promise.all([hasGrade10Package(user), hasGrade12Package(user), hasIcse10Package(user)]);
      covered = (id: string) => (c10 && isGrade10PackageTest(id)) || (c12 && isGrade12PackageTest(id)) || (i10 && isIcse10PackageTest(id));
    } catch { /* Show prices only if the access check fails. */ }
  }
  const owned = (id: string) => paid.has(id) || covered(id);
  const pack = packages[`${board}-${grade}`];
  const status = (id: string, price: number) => price === 0 ? <span className="ct-free">Free</span> : owned(id) ? <span className="ct-owned"><CheckCircle2 aria-hidden="true" /> Bought</span> : <span className="ct-price"><Lock aria-hidden="true" /> ₹{price / 100}</span>;
  // The last column appears only for grades that have worksheets or JEE practice.
  const hasMore = chapters.some((title, i) => worksheetLinks.some((w) => w.chapterPath === `${base}/ch-${i + 1}`) || (board === 'CBSE' && grade === 11 && g11PracticeChapters.some((c) => c.title === title && g11PracticeReady.has(c.number))) || (board === 'CBSE' && grade === 12 && g12PracticeChapters.some((c) => c.title === title && g12PracticeReady.has(c.number))));
  const rows = chapters.map((title, i) => {
    const n = i + 1, chapterPath = `${base}/ch-${n}`;
    const main = getPaperDefinition(grade, title, board), papers = main ? [main, ...getAdditionalChapterPapers(grade, title, board)].sort((a, b) => a.paperNumber.localeCompare(b.paperNumber)) : [];
    const sample = title === 'Sample Papers';
    const notes = board === 'CBSE' && grade === 12 && title === 'Integrals' ? '/cbse/grade-12/integrals' : main && !sample ? `/notes/${main.id.replace(/-0[1-9]$/, '')}` : null;
    const quiz = quizListings.find((q) => q.board === board && q.grade === grade && q.title === title);
    const sheets = worksheetLinks.filter((w) => w.chapterPath === chapterPath);
    const g11 = board === 'CBSE' && grade === 11 ? g11PracticeChapters.find((c) => c.title === title && g11PracticeReady.has(c.number)) : undefined;
    const g12 = board === 'CBSE' && grade === 12 ? g12PracticeChapters.find((c) => c.title === title && g12PracticeReady.has(c.number)) : undefined;
    return <tr key={title}>
      <th scope="row"><a href={chapterPath}><span className="ct-num">{sample ? 'SP' : n}</span>{title}</a></th>
      <td data-label="Notes">{notes ? <a className="ct-link" href={notes}><BookOpen aria-hidden="true" /> Read <span className="ct-free">Free</span></a> : <span className="ct-none">—</span>}</td>
      <td data-label="MCQs">{quiz ? <a className="ct-link" href={quiz.path}>{quiz.count} MCQs {status(quiz.id, quizPrice(quiz.chapter, quiz.grade, quiz.board))}</a> : <span className="ct-none">—</span>}</td>
      <td data-label="Written papers">{papers.length ? <div className="ct-stack">{papers.map((p) => <a key={p.id} className="ct-link" href={`${chapterPath}?paper=${Number(p.paperNumber)}`}><FileText aria-hidden="true" /> {sample ? 'Sample ' : ''}Paper {p.paperNumber} {status(p.id, 3000)}</a>)}</div> : <span className="ct-none">—</span>}</td>
      {hasMore && <td data-label="More practice">{sheets.length || g11 || g12 ? <div className="ct-stack">
        {sheets.map((w) => <a key={w.id} className="ct-link" href={w.path}>Worksheet {status(w.id, w.amount)}</a>)}
        {g11 && <a className="ct-link" href={g11PracticePath(g11.number)}>JEE papers <ArrowRight aria-hidden="true" /></a>}
        {g12 && <a className="ct-link" href={g12PracticePath(g12.number)}>CBSE and JEE papers <ArrowRight aria-hidden="true" /></a>}
      </div> : <span className="ct-none">—</span>}</td>}
    </tr>;
  });
  return <div className="identity-learning"><LearningHeader signedIn={!!user} />
    <main className="ct-page rmc-container">
      <nav className="ct-nav"><a href="/">Ramavana Mathematical Center</a> / <a href={`/${board.toLowerCase()}`}>{board}</a> / <a href={base}>Grade {grade}</a> / All chapters</nav>
      <h1>{board} Grade {grade}: all chapters in one place</h1>
      <p className="ct-lead">Open any notes, MCQ set or written paper straight from this table. Items you have bought show <span className="ct-owned"><CheckCircle2 aria-hidden="true" /> Bought</span>. Locked items show their price; click one to buy it.</p>
      {!user && <p className="ct-signin"><a href={googleSignInPath(`${base}/all-chapters`)}>Sign in with Google</a> to see what you have already bought.</p>}
      {pack && <a className="ct-package" href={pack.href}><Sparkles aria-hidden="true" /><span><strong>{pack.title} · {pack.price}</strong> Everything in this table that has a price, in one payment. Access until {pack.until}.</span><ArrowRight aria-hidden="true" /></a>}
      {chapters.length ? <div className="ct-wrap"><table className="ct-table">
        <thead><tr><th scope="col">Chapter</th><th scope="col">Notes</th><th scope="col">MCQs</th><th scope="col">Written papers</th>{hasMore && <th scope="col">More practice</th>}</tr></thead>
        <tbody>{rows}</tbody>
      </table></div> : <p>Materials for this grade are being prepared.</p>}
    </main><SiteFooter /></div>;
}

/** Board and grade from a route segment such as "grade-10". */
export function gradeFromSlug(board: Board, slug: string) {
  const g = Number(/^grade-(\d+)$/.exec(slug)?.[1]);
  return Number.isInteger(g) && (chaptersByBoard[board][g]?.length ?? 0) > 0 ? g : null;
}
