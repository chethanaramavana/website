import type { Metadata } from 'next';
import LearningHeader from '../learning-header';
import { SiteFooter } from '../brand';
import Tex from '../notes/tex';
import { natureStories } from '@/lib/nature-stories';
import { getPublishedPuzzles } from '@/lib/public-weekly-problems';
import './puzzles.css';

export const metadata: Metadata = {
  title: 'Puzzles and Facts | Ramavana Mathematical Center',
  description: 'Explore our weekly maths problem, earlier puzzles and all Maths Around Us picture stories. Open to everyone.',
  alternates: { canonical: 'https://ramavanamath.com/puzzles-and-facts' },
};

export const dynamic = 'force-dynamic';

export default async function PuzzlesAndFactsPage() {
  const problems = await getPublishedPuzzles();
  const current = problems[0];
  return <div className="identity-learning"><LearningHeader />
    <main className="rmc-container puzzles-page">
      <header><h1>Puzzles and Facts</h1><p>A problem to explore. A pattern to notice.</p></header>
      <section aria-labelledby="puzzle-weekly-title" className="puzzle-weekly">
        <h2 id="puzzle-weekly-title">This week’s problem</h2>
        {current ? <article className="puzzle-problem"><h3>Problem {current.number}</h3><p><Tex>{current.question}</Tex></p><a href={`/puzzles-and-facts/${current.number}`}>Read the full solution</a></article> : <p>No problems have been published yet.</p>}
        <h3>Earlier problems</h3><ul>{problems.slice(1).map(problem=><li key={problem.number}><a href={`/puzzles-and-facts/${problem.number}`}>Problem {problem.number}: <Tex>{problem.question}</Tex></a></li>)}</ul>
      </section>
      <section aria-labelledby="puzzle-facts-title">
        <h2 id="puzzle-facts-title">Maths Around Us</h2>
        <div className="puzzle-facts-grid">{[...natureStories].reverse().map(story => <a className="puzzle-fact" href={story.href} key={story.number}>
          <img src={story.poster} width="1080" height="1500" loading="lazy" alt="" />
          <div><small>Fact {story.number}</small><h3>{story.title}</h3><p>{story.description}</p><span>Read the story</span></div>
        </a>)}</div>
      </section>
    </main><SiteFooter />
  </div>;
}
