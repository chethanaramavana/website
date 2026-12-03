import type { Metadata } from 'next';
import { BookOpen, CheckCircle2, FlaskConical, ArrowRight, Upload, ClipboardCheck, LockOpen, Sparkles, CalendarDays, ListChecks, FileText } from 'lucide-react';
import { getGoogleUser, googleSignInPath } from '@/app/google-auth';
import LearningHeader from '@/app/learning-header';
import { SiteFooter } from '@/app/brand';
import Checkout from '@/app/cbse/grade-12/integrals/checkout';
import { ICSE10_PACKAGE as pack, icse10PackageOnSale } from '@/lib/icse10-package';
import { hasIcse10Package, isIcse10Paper } from '@/lib/icse10-package-access';
import { paperDefinitionsById } from '@/lib/papers';
import { icse10QuizChapters, quizPrice, quizCount, quizPath } from '@/lib/free-quizzes/catalog';
import { isIcseFullPaper } from '@/lib/paper-format';
import '@/app/cbse/grade-10/complete-package/package.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'ICSE Grade 10 Complete Practice Package | Ramavana', description: 'All ICSE Grade 10 written papers, full ICSE sample papers and chapter MCQs in one ₹1,000 package. Access through 31 March 2027.' };

const rupees = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

export default async function IcseCompletePackage() {
  const user = await getGoogleUser();
  let owned = false, failed = false;
  if (user) try { owned = await hasIcse10Package(user); } catch { failed = true; }
  const onSale = icse10PackageOnSale();
  const papers = Object.values(paperDefinitionsById).filter(p => isIcse10Paper(p.id));
  const chapterPapers = papers.filter(p => p.chapter !== 'Sample Papers').sort((a, b) => a.chapterNumber - b.chapterNumber || a.paperNumber.localeCompare(b.paperNumber));
  const samplePapers = papers.filter(p => p.chapter === 'Sample Papers').sort((a, b) => a.paperNumber.localeCompare(b.paperNumber));
  const mcqQuestions = icse10QuizChapters.length * quizCount('ICSE');
  // What the same access costs when each item is bought on its own today.
  const separate = papers.length * 3000 + icse10QuizChapters.reduce((s, _, i) => s + quizPrice(i + 1, 10, 'ICSE'), 0);
  const saving = separate - pack.amount;
  const buy = failed ? <p role="alert" className="package-alert">We couldn’t check your access. Please refresh before paying.</p>
    : owned ? <><p className="package-active"><CheckCircle2 aria-hidden="true"/> Your package is active</p><a className="rmc-button package-cta" href="#included">Open your learning materials <ArrowRight/></a></>
    : !onSale ? <p className="package-alert">This package has ended and is no longer on sale.</p>
    : user ? <Checkout id={pack.id} title={pack.title} amount={pack.amount} name={user.displayName} email={user.email} packagePurchase/>
    : <a className="rmc-button package-cta" href={googleSignInPath(pack.path)}>Sign in to buy — {rupees(pack.amount)} <ArrowRight/></a>;

  return <div className="identity-learning"><LearningHeader signedIn={!!user}/>
    <main className="grade10-package">
      <div className="rmc-container"><a className="package-back" href="/icse/grade-10">← ICSE Grade 10</a></div>
      <section className="package-hero"><div className="rmc-container package-hero-grid">
        <div className="package-hero-copy">
          <p className="package-chip">ICSE · Grade 10 · Selina Concise · 2026–27</p>
          <h1>All your ICSE Grade 10 maths practice.<br/><span>One complete package.</span></h1>
          <p className="package-lead">Two written papers for every chapter, full 80-mark ICSE sample papers, and 30 MCQs per chapter with worked solutions. Teacher marking for every written paper, until the board exam.</p>
          <ul className="package-stats" aria-label="Package at a glance">
            <li><strong>{papers.length}</strong><span>written papers</span></li>
            <li><strong>{mcqQuestions}</strong><span>chapter MCQs</span></li>
            <li><strong>{samplePapers.length}</strong><span>full sample papers</span></li>
            <li><strong>31 Mar</strong><span>2027 access</span></li>
          </ul>
        </div>
        <aside className="package-purchase" aria-label="Buy the package">
          <p className="package-badge"><Sparkles aria-hidden="true"/> Best value for ICSE Grade 10</p>
          <h2>Complete Practice Package</h2>
          <p className="package-price">{rupees(pack.amount)} <small>one payment · no automatic renewal</small></p>
          {saving > 0 && <p className="package-compare">Bought separately today: <s>{rupees(separate)}</s> <b>You save {rupees(saving)}</b></p>}
          <ul className="package-ticks">
            <li><CheckCircle2 aria-hidden="true"/>All {chapterPapers.length} chapter papers (Paper 01 and Paper 02 for all {icse10QuizChapters.length} chapters)</li>
            <li><CheckCircle2 aria-hidden="true"/>{samplePapers.length} full ICSE sample papers: 80 marks, 2½ hours, board pattern</li>
            <li><CheckCircle2 aria-hidden="true"/>All {icse10QuizChapters.length} chapter MCQ quizzes, {quizCount('ICSE')} questions each</li>
            <li><CheckCircle2 aria-hidden="true"/>Teacher marking of your uploaded written answers</li>
            <li><CheckCircle2 aria-hidden="true"/>New ICSE Grade 10 papers added until 31 March 2027</li>
          </ul>
          {buy}
          <p className="package-small">Access through <strong>31 March 2027</strong> (IST), on the student’s signed-in account.</p>
        </aside>
      </div></section>

      <div className="rmc-container">
        <section className="package-steps" aria-label="How it works">
          <h2>How it works</h2>
          <ol>
            <li><LockOpen aria-hidden="true"/><b>Unlock once</b><span>Pay {rupees(pack.amount)} with your signed-in account.</span></li>
            <li><ListChecks aria-hidden="true"/><b>Practise</b><span>Answer the MCQs online and write each paper on paper.</span></li>
            <li><Upload aria-hidden="true"/><b>Upload</b><span>Scan your written answers and upload them.</span></li>
            <li><ClipboardCheck aria-hidden="true"/><b>Get marked</b><span>See marks, worked solutions and teacher feedback.</span></li>
          </ol>
        </section>

        <section className="package-benefits" aria-label="What is included">
          <article><span className="package-icon"><BookOpen aria-hidden="true"/></span><h2>Practise every chapter</h2><p>{chapterPapers.length} written chapter papers, two for each chapter, with different questions in each. Repeat attempts are allowed during your access period.</p></article>
          <article><span className="package-icon"><FileText aria-hidden="true"/></span><h2>Rehearse the board exam</h2><p>{samplePapers.length} full ICSE sample papers in the real pattern: Section A compulsory, any four from Section B. One paper is a harder challenge paper.</p></article>
          <article><span className="package-icon"><CheckCircle2 aria-hidden="true"/></span><h2>Check your understanding</h2><p>All {icse10QuizChapters.length} chapter MCQ quizzes: {quizCount('ICSE')} questions each, with assertion–reason and higher-order questions and worked solutions.</p></article>
        </section>

        <section className="package-growth"><span className="package-icon"><FlaskConical aria-hidden="true"/></span><div><h2>Free notes with simulations</h2><p>Chapter notes stay free after sign-in for every student: a formula sheet, short explanations, figures, line-by-line worked examples and an interactive simulation in every chapter. The package adds all the paid practice.</p></div></section>

        <section className="package-growth"><span className="package-icon"><CalendarDays aria-hidden="true"/></span><div><h2>A collection that grows</h2><p>ICSE Grade 10 papers added by 31 March 2027 open in your package at no extra charge. Their number and release dates are not fixed. Individual purchases remain available if you need only a few chapters. This package covers ICSE Grade 10 only; other grades, boards and live tuition are not included.</p></div></section>

        <section id="included" className="package-included"><h2>{owned ? 'Your package materials' : 'Included now'}</h2>{!owned && <p>Browse the collection below. Paid activities need an active package or their individual access.</p>}
          <h3>Full ICSE sample papers</h3>
          <div className="package-links package-links-small">{samplePapers.map(p => <a key={p.id} href={`/icse/grade-10/ch-${p.chapterNumber}?paper=${p.paperNumber}`}><span className="package-num">SP</span><span>Sample Paper {p.paperNumber}<small>{isIcseFullPaper(p.id) ? '80 marks · 2½ hours' : ''}</small></span><ArrowRight aria-hidden="true"/></a>)}</div>
          <h3>Chapter papers</h3>
          <div className="package-links">{chapterPapers.map(p => <a key={p.id} href={`/icse/grade-10/ch-${p.chapterNumber}?paper=${p.paperNumber}`}><span className="package-num">{p.chapterNumber}</span><span>{p.chapter}<small>Paper {p.paperNumber}</small></span><ArrowRight aria-hidden="true"/></a>)}</div>
          <h3>Chapter MCQ quizzes</h3>
          <div className="package-links">{icse10QuizChapters.map((title, i) => <a key={title} href={quizPath(i + 1, 10, 'ICSE')}><span className="package-num">{i + 1}</span><span>{title}<small>{quizCount('ICSE')} MCQs</small></span><ArrowRight aria-hidden="true"/></a>)}</div>
        </section>

        <section className="package-faq"><h2>Questions</h2>
          <details><summary>How long can I use the package?</summary><p>Until 11:59 pm IST on 31 March 2027. There is no automatic renewal. Your submitted reports remain in your student account after that date.</p></details>
          <details><summary>Are the notes included?</summary><p>The notes are free for every signed-in student. The package unlocks the written papers, the sample papers and the MCQ quizzes.</p></details>
          <details><summary>I already bought some chapters. What happens to them?</summary><p>Separately purchased access keeps its existing terms. The package adds everything else.</p></details>
          <details><summary>I paid but the page does not show my package.</summary><p>Use “Check completed payment” in the box above before you pay again. It confirms an earlier payment on your account.</p></details>
        </section>
      </div>
    </main><SiteFooter/></div>;
}
