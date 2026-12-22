import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LearningHeader from '@/app/learning-header';
import { SiteFooter } from '@/app/brand';
import Tex from '@/app/notes/tex';
import { getPublishedPuzzles } from '@/lib/public-weekly-problems';
import '../puzzles.css';

export const dynamic = 'force-dynamic';
type Props = {params:Promise<{number:string}>};
async function puzzleOf(props:Props) {
  const {number} = await props.params;
  if (!/^[1-9]\d{0,4}$/.test(number)) notFound();
  const puzzle = (await getPublishedPuzzles()).find(p=>p.number===Number(number));
  if (!puzzle) notFound();
  return puzzle;
}
export async function generateMetadata(props:Props):Promise<Metadata> {
  const puzzle = await puzzleOf(props);
  return {title:`Problem ${puzzle.number} and worked solution | Ramavana`,description:puzzle.question,alternates:{canonical:`/puzzles-and-facts/${puzzle.number}`}};
}
export default async function PuzzlePage(props:Props) {
  const puzzle = await puzzleOf(props);
  return <div className="identity-learning"><LearningHeader /><main className="rmc-container puzzles-page">
    <a href="/puzzles-and-facts">All puzzles and facts</a><h1>Problem {puzzle.number}</h1>
    <article className="puzzle-problem"><h2>The problem</h2><p><Tex>{puzzle.question}</Tex></p>
      <h2>Full solution</h2>{puzzle.solution?.split(/\n\s*\n/).map((paragraph,i)=><p key={i}><Tex>{paragraph}</Tex></p>) ?? <p>A solution is being prepared.</p>}
    </article>
  </main><SiteFooter /></div>;
}
