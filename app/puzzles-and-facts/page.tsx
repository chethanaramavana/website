import type { Metadata } from 'next';
import LearningHeader from '../learning-header';
import { SiteFooter } from '../brand';
import WeeklyProblemBoard from '../weekly-problem';
import { natureStories } from '@/lib/nature-stories';
import './puzzles.css';

export const metadata: Metadata = {
  title: 'Puzzles and Facts | Ramavana Mathematical Center',
  description: 'Explore our weekly maths problem, earlier puzzles and all Maths Around Us picture stories. Open to everyone.',
  alternates: { canonical: 'https://ramavanamath.com/puzzles-and-facts' },
};

export default function PuzzlesAndFactsPage() {
  return <div className="identity-learning"><LearningHeader />
    <main className="rmc-container puzzles-page">
      <header><h1>Puzzles and Facts</h1><p>A problem to explore. A pattern to notice.</p></header>
      <WeeklyProblemBoard hub />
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
