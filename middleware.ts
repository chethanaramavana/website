import { NextResponse, type NextRequest } from 'next/server';
import { getGoogleUserFromCookieHeader, safeReturnTo } from '@/lib/google-auth';

// Public directories do not grant access to paid products. A paper query is a
// product-opening action and must still pass the existing sign-in/access flow.
export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const directory = /^\/(cbse|icse)(\/grade-\d+(\/all-chapters|\/ch-\d+)?)?\/?$/.test(pathname);
  const basicsDirectory = /^\/maths-basics(\/(foundations|grade-8|grade-9|grade-10))?\/?$/.test(pathname);
  const freeSample = /^\/cbse\/grade-(10|12)\/ch-1\/mcq\/?$/.test(pathname);
  if ((directory && !request.nextUrl.searchParams.has('paper')) || basicsDirectory || freeSample) return NextResponse.next();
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
