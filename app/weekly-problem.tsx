'use client';
import { useEffect, useState } from 'react';
import Tex from './notes/tex';
import { homepageProblem } from '@/lib/homepage-content';
type Problem = { number: number; question: string; solution: string | null };
export default function WeeklyProblemBoard({
  archive = false,
  compact = false,
  hub = false,
  initialProblems,
  initialFailed = false,
}: {
  archive?: boolean;
  compact?: boolean;
  hub?: boolean;
  initialProblems?: Problem[];
  initialFailed?: boolean;
}) {
  const [problems, setProblems] = useState<Problem[] | null>(initialProblems ?? null);
  const [failed, setFailed] = useState(initialFailed);
  useEffect(() => {
    if (initialProblems !== undefined) return;
    void fetch('/api/weekly-problems', { cache: 'no-store', signal: AbortSignal.timeout(10000) })
      .then(async (r) => {
        if (!r.ok) throw new Error();
        setProblems(((await r.json()) as { problems: Problem[] }).problems);
      })
      .catch(() => setFailed(true));
  }, [initialProblems]);
  const sample: Problem = {
    number: homepageProblem.number,
    question: homepageProblem.question,
    solution: `${homepageProblem.solution}\n\n${homepageProblem.working}`,
  };
  const list = archive
    ? (problems?.length ? problems : problems || failed ? [sample] : [])
    : problems?.length
      ? problems.slice(0, 1)
      : [sample];
  if (hub) {
    const entries = problems?.length ? problems : problems || failed ? [sample] : [];
    return <section aria-labelledby="puzzle-weekly-title" className="puzzle-weekly">
      <h2 id="puzzle-weekly-title">This week’s problem</h2>
      {!problems && !failed && <p role="status">Loading problems…</p>}
      {failed && <p role="alert">Published problems are temporarily unavailable. A preview is shown below.</p>}
      {entries.map((problem, index) => <article id={`problem-${problem.number}`} key={problem.number} className="puzzle-problem">
        <h3>{problems?.length ? `${index === 0 ? 'Latest · ' : ''}Problem ${problem.number}` : 'Preview problem'}</h3>
        <p><Tex>{problem.question}</Tex></p>
        {problem.solution ? <details className="rmc-solution"><summary>See the solution</summary><div><Tex>{problem.solution}</Tex></div></details> : <p>The solution has not been released yet.</p>}
        {index === 0 && <nav aria-label="Earlier problems"><h3>Earlier problems</h3>{entries.length > 1 ? <ul>{entries.slice(1).map(earlier => <li key={earlier.number}><a href={`#problem-${earlier.number}`}>Problem {earlier.number}</a></li>)}</ul> : <p>Earlier published problems will appear here.</p>}</nav>}
      </article>)}
    </section>;
  }
  if (compact) {
    const current = list[0];
    return <section className="rmc-weekly-short" aria-labelledby="weekly-short-title">
      <h2 id="weekly-short-title">This week’s problem</h2>
      <div className="rmc-weekly-card">
        <div>{!problems?.length && <small>{failed ? 'Preview · Published problem unavailable' : 'Preview problem'}</small>}<h3><Tex>{problems?.length ? current.question : 'Square and triangular numbers'}</Tex></h3></div>
        <a className="rmc-text-link" href={`/problems#weekly-title-${current.number}`}>See the problem</a>
      </div>
    </section>;
  }
  return (
    <>
      {archive && (
        <>
          <h1>Earlier problems</h1>
          {failed ? (
            <p role="alert">
              The problem archive could not be loaded. Please try again later.
            </p>
          ) : problems && !problems.length ? (
            <p>
              The first published problem will appear here. The homepage
              preview problem is shown below.
            </p>
          ) : (
            !problems && <p role="status">Loading problems…</p>
          )}
        </>
      )}
      {list.map((problem) => (
        <section
          className="rmc-weekly"
          key={problem.number}
          aria-labelledby={`weekly-title-${problem.number}`}
        >
          <div className="rmc-problem-number">No. {problem.number}</div>
          <div className="rmc-problem-content">
            <h2 id={`weekly-title-${problem.number}`}>
              {archive ? problems?.length ? `Problem ${problem.number}` : 'Preview problem' : 'This week’s problem'}
            </h2>
            <p className="rmc-problem-question">
              <Tex>{problem.question}</Tex>
            </p>
            {problem.solution ? (
              <details className="rmc-solution">
                <summary>Explore the solution →</summary>
                <div>
                  <Tex>{problem.solution}</Tex>
                </div>
              </details>
            ) : (
              <p className="rmc-preview-edition">
                The solution has not been released yet.
              </p>
            )}
            {!archive && (
              <>
                <span className="rmc-preview-edition">
                  {problems?.length
                    ? 'Ramavana Mathematical Center'
                    : failed
                      ? 'Preview problem · Published problems are temporarily unavailable'
                      : 'Preview edition · From our problem notebook'}
                </span>
                <a className="rmc-archive-link" href="/problems">
                  Earlier problems →
                </a>
              </>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
