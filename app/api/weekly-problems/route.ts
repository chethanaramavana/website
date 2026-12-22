import { getPublicWeeklyProblems } from '@/lib/public-weekly-problems';
export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    const results = await getPublicWeeklyProblems();
    return Response.json(
      { problems: results },
      { headers: { 'cache-control': 'no-store' } },
    );
  } catch {
    return Response.json(
      { error: 'Weekly problems are temporarily unavailable.' },
      { status: 503 },
    );
  }
}
