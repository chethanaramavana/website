import Tex from './tex';
import StoryPicture, {type StoryPictureSpec} from './story-picture';
import InlineSims from './inline-sims';
import PaperFigure, {type PaperFigureSpec} from '@/app/paper-figure';
import {SessionProgress, SessionTick, SessionGate} from './integrals-ticks';
import NotesLab from './notes-lab';
import TeachingDiagram, {type TeachingDiagramSpec} from './cbse89-diagram';
import './integrals-online.css';
import { g12PracticeReady, g12PracticePath, g11PracticeReady, g11PracticePath } from '@/lib/g12-practice-catalog';
import { quizPath, quizPrice } from '@/lib/free-quizzes/catalog';
import { worksheetLinks } from '@/lib/worksheets/links';

type Worked = {question: string; use?: string[]; steps: string[]; reasoning?: string[]; result?: string; type?: string; picture?: StoryPictureSpec; figure?: PaperFigureSpec};
export type ReaderLesson = {title: string; level: 'board' | 'challenge' | string; introduction?: string; explain?: string[]; formulas: string[]; examples: Worked[]; picture?: StoryPictureSpec; sims?: string[]; labs?: {slug: string; index: number}[]; diagram?: TeachingDiagramSpec | null; activity?: {title: string; steps: string[]; result: string}};
export type ReaderChapter = {slug: string; number: number; grade?: number; board?: string; title: string; subtitle: string; sheet: {title: string; items: string[]}[]; lessons: ReaderLesson[]};


function Example({e, label}: {e: Worked; label: string}) {
  return <article className="ir-example">
    <p className="ir-kicker">{label}{e.type && <> · {e.type}</>}</p>
    <div className="ir-question"><Tex>{e.question}</Tex></div>
    {e.figure && <PaperFigure spec={e.figure} label="Figure for this example" />}
    {e.picture && <StoryPicture spec={e.picture} />}
    {!e.reasoning && e.use && e.use.length > 0 && <div className="ir-use"><span className="ir-label">Formula used</span>{e.use.map((f, k) => <div key={k} className="ir-use-line"><Tex>{f}</Tex></div>)}</div>}
    <div className="ir-solution"><span className="ir-label">Solution</span>
      {e.steps.map((s, k) => <div key={k} className="ir-line">
        {e.reasoning?.[k] && <p className="ir-reasoning"><Tex>{e.reasoning[k]}</Tex></p>}
        <Tex>{s}</Tex>
      </div>)}
    </div>
    {e.result && <div className="ir-result"><span className="ir-label">Answer</span><Tex>{e.result}</Tex></div>}
  </article>;
}

export default function ChapterReader({data, practiceHref}: {data: ReaderChapter; practiceHref?: string}) {
  const grade = data.grade ?? 12;
  const home = `/${(data.board ?? 'CBSE').toLowerCase()}/grade-${grade}`;
  const board = data.lessons.filter((l) => l.level === 'board').length;
  const total = data.lessons.reduce((n, l) => n + l.examples.length, 0);
  const storeKey = `ramavana-${data.slug}-ticks`;
  // Grades 6 to 8: key facts first, a picture for every session, and Core / Challenge labels instead of Board exam / JEE.
  const young = grade <= 8;
  const namedSessions = ['g6-lines-angles', 'g6-fractions', 'g7-working-with-fractions'].includes(data.slug);
  const storyFirst = !young && data.lessons.every((lesson) => lesson.introduction);
  // Grade 7: each session opens after the student ticks the one before it.
  const gated = grade === 7 || ((grade === 8 || grade === 9) && data.board === 'ICSE');
  const finalHref = quizPath(data.number, grade, data.board === 'ICSE' ? 'ICSE' : 'CBSE');
  const levelName = (level: string) => level === 'board' ? (young ? 'Core' : 'Board exam') : 'Challenge';
  const reference = <div className="ir-sheet-grid">{data.sheet.map((g) => <div key={g.title} className="ir-sheet-card"><h3>{g.title}</h3>{g.items.map((f, k) => <div key={k} className="ir-sheet-line"><Tex>{f}</Tex></div>)}</div>)}</div>;
  return <main className="integrals-reader">
    <a className="ir-brand" href="/"><img src="/ramavana-mark.png" alt="Ramavana Mathematical Center logo" /><span>Ramavana<br /><small>Mathematical Center</small></span></a>
    <nav><a href={home}>Grade {grade}</a> / <a href={`${home}/ch-${data.number}`}>{data.title}</a> / Notes</nav>
    <header>
      <p className="ir-kicker">{data.board === 'ICSE' ? (grade >= 11 ? 'ISC · ' : 'ICSE · ') : ''}GRADE {grade} · CHAPTER {data.number}</p>
      <h1>{data.title}</h1>
      <p className="ir-sub">{data.subtitle}. {total} worked examples.</p>
      {namedSessions ? <p className="ir-levels">{data.lessons.length} guided sessions</p> : <p className="ir-levels"><span className="ir-tag board">{levelName('board')}</span> Sessions 1–{board}{board < data.lessons.length && <> · <span className="ir-tag challenge">Challenge</span> Session{board + 1 < data.lessons.length ? 's' : ''} {board + 1}{board + 1 < data.lessons.length ? `–${data.lessons.length}` : ''}{young ? ' (puzzles and olympiad-style problems)' : grade === 10 || grade === 9 ? ' (higher-order problems)' : ' (JEE)'}</>}</p>}
    </header>
    {!storyFirst && <section className="ir-sheet" id="formulas"><h2>{young ? 'Key facts' : 'Formula sheet'}</h2>{reference}</section>}
    <SessionProgress titles={data.lessons.map((l) => l.title)} storeKey={storeKey} />
    {data.lessons.map((l, i) => <section className="ir-lesson" id={`session-${i + 1}`} key={l.title}>
      <div className="ir-number">SESSION {String(i + 1).padStart(2, '0')} {!namedSessions && <span className={`ir-tag ${l.level}`}>{levelName(l.level)}</span>}</div>
      <h2>{l.title}</h2>
      {(() => { const content = <>
      {l.explain && <div className="ir-explain">{l.explain.map((p, k) => <p key={k} className="ir-reasoning"><Tex>{p}</Tex></p>)}</div>}
      {young ? <>
        {l.introduction && <p className="ir-reasoning"><Tex>{l.introduction}</Tex></p>}
        {l.picture && <StoryPicture spec={l.picture} />}
        <div className="ir-formulas"><span className="ir-label">Key facts</span>{l.formulas.map((f, k) => <div key={k} className="ir-sheet-line"><Tex>{f}</Tex></div>)}</div>
      </> : l.introduction ? <p className="ir-reasoning"><Tex>{l.introduction}</Tex></p> :
        <div className="ir-formulas"><span className="ir-label">Formulas</span>{l.formulas.map((f, k) => <div key={k} className="ir-sheet-line"><Tex>{f}</Tex></div>)}</div>}
      {!young && l.picture && <StoryPicture spec={l.picture} />}
      {l.diagram && <TeachingDiagram spec={l.diagram} />}
      {l.sims && <InlineSims ids={l.sims} />}
      {l.labs?.map((lab) => <div className="ir-lab" key={`${lab.slug}-${lab.index}`}><span className="ir-label">Try it · simulation</span><NotesLab slug={lab.slug} index={lab.index} /></div>)}
      <div className="ir-worked">{l.examples.map((e, j) => <Example key={j} e={e} label={`EXAMPLE ${j + 1}`} />)}</div>
      {!young && l.introduction && <details className="ir-formulas"><summary>Session formula reference</summary>{l.formulas.map((f, k) => <div key={k} className="ir-sheet-line"><Tex>{f}</Tex></div>)}</details>}
      {l.activity && <div className="ir-exp"><span className="ir-label">Activity</span><h3><Tex>{l.activity.title}</Tex></h3><ol>{l.activity.steps.map((t, k) => <li key={k}><Tex>{t}</Tex></li>)}</ol><div className="ir-exp-result"><strong>What you see: </strong><Tex>{l.activity.result}</Tex></div></div>}
      <SessionTick index={i} total={data.lessons.length} storeKey={storeKey} next={gated} finalHref={finalHref} finalLabel="Next level: take the 30-question MCQ practice →" />
      </>; return gated ? <SessionGate index={i} storeKey={storeKey}>{content}</SessionGate> : content; })()}
    </section>)}
    {storyFirst && <details className="ir-formulas" id="formulas"><summary>Chapter formula reference</summary>{reference}</details>}
    <footer><h2>Put the ideas to work</h2>{grade === 11 && g11PracticeReady.has(data.number) && <p><a href={g11PracticePath(data.number)}>Choose a JEE Main or JEE Advanced practice paper →</a></p>}{grade === 10 && <p><a href={`/notes/${data.slug}/story`}>Read the story notes with pictures →</a></p>}{grade === 12 && data.board !== 'ICSE' && g12PracticeReady.has(data.number) && <><p><a href={quizPath(data.number, 12)}>{`Take the 30-question MCQ practice (${quizPrice(data.number, 12) === 0 ? 'free' : `₹${quizPrice(data.number, 12) / 100}`}) →`}</a></p><p><a href={g12PracticePath(data.number)}>Choose a CBSE or JEE practice paper →</a></p></>}{worksheetLinks.filter((w) => w.notesSlug === data.slug).map((w) => <p key={w.id}><a href={w.path}>Practise with the chapter worksheet ({w.count} questions with answers, {w.amount === 0 ? 'free' : `₹${w.amount / 100}`}) →</a></p>)}{(grade === 8 || grade === 9) && data.board === 'ICSE' && <p><a href={quizPath(data.number, grade, 'ICSE')}>Take the free MCQ practice →</a></p>}{grade >= 11 && data.board === 'ICSE' && <p><a href={quizPath(data.number, grade, 'ICSE')}>{`Take the 40-question MCQ practice (${quizPrice(data.number, grade, 'ICSE') === 0 ? 'free' : `₹${quizPrice(data.number, grade, 'ICSE') / 100}`}) →`}</a></p>}{grade === 10 && data.board === 'ICSE' && <p><a href={quizPath(data.number, 10, 'ICSE')}>Take the 30-question MCQ practice (₹30) →</a></p>}{(grade === 6 || grade === 7) && <p><a href={quizPath(data.number, grade, data.board === 'ICSE' ? 'ICSE' : 'CBSE')}>Take the 30-question MCQ practice (₹30) →</a></p>}<p><a href={data.slug === 'applications-trigonometry' ? `${home}/ch-${data.number}?paper=01` : `${home}/ch-${data.number}`}>Practise with the {data.title} question papers →</a></p>{practiceHref && <p className="free-notes-practice"><a href={practiceHref}>Practise this chapter with our 30-question MCQ test</a></p>}<small>Original explanations and examples · Ramavana Mathematical Center</small></footer>
  </main>;
}
