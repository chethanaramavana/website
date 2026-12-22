import { getDatabase } from './server';
import publishedPuzzles from './published-puzzles.json';

export type PublicWeeklyProblem = { number: number; question: string; solution: string | null };

// Share one public projection between the rendered page and API. Unreleased
// solutions never enter the public response or client component props.
export async function getPublicWeeklyProblems(): Promise<PublicWeeklyProblem[]> {
  const { results } = await getDatabase().prepare(
    'SELECT number, question, CASE WHEN solution_visible = 1 THEN solution ELSE NULL END AS solution FROM weekly_problems WHERE published = 1 ORDER BY number DESC',
  ).all<PublicWeeklyProblem>();
  return results;
}

// Owner decision: published puzzle pages include their full solutions. Keep
// unpublished drafts private; the approved snapshot is an outage fallback.
export async function getPublishedPuzzles(): Promise<PublicWeeklyProblem[]> {
  try {
    const { results } = await getDatabase().prepare(
      'SELECT number, question, solution FROM weekly_problems WHERE published = 1 ORDER BY number DESC',
    ).all<PublicWeeklyProblem>();
    return results;
  } catch { return [...publishedPuzzles].sort((a,b)=>b.number-a.number); }
}
