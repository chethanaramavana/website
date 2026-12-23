import { NextResponse, type NextRequest } from 'next/server';
import { getGoogleUserFromCookieHeader, safeReturnTo } from '@/lib/google-auth';

// Browsing, notes, product descriptions and free previews are public. Only
// opening a protected written paper needs this early sign-in check. Paid MCQs,
// worksheets and packages retain their own server-side purchase/access checks.
export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const paidPaper = /^\/(cbse|icse)\/grade-\d+\/.+\/papers\/[^/]+\/?$/.test(pathname)
    || (/^\/(cbse|icse)\/grade-\d+\/ch-\d+\/?$/.test(pathname) && request.nextUrl.searchParams.has('paper'));
  if (!paidPaper) return NextResponse.next();
  const user = await getGoogleUserFromCookieHeader(request.headers.get('cookie'), request.headers.get('host'));
  if (user) return NextResponse.next();
  const login = new URL('/login', request.url);
  login.searchParams.set('return_to', safeReturnTo(pathname + search));
  return NextResponse.redirect(login);
}

export const config = {
  matcher: [
    '/cbse/:path*',
    '/icse/:path*',
    '/notes/:path*',
    '/maths-basics/:path*',
    '/previous-papers/:path*',
    '/problems/:path*',
    '/worksheets/:path*',
  ],
};
