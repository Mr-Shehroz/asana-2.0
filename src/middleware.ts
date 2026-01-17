// middleware.ts (ROOT)
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

// Guest-only auth pages
const authRoutes = createRouteMatcher([
  '/sign-in(.*)',
  '/sign-up(.*)',
]);

// Routes that are always public
const publicRoutes = createRouteMatcher([
  '/', // behaves conditionally
]);

export default clerkMiddleware(
  async (auth, request) => {
    const { userId } = await auth();
    const { pathname } = request.nextUrl;

    // 🔒 Logged-in users should never see auth pages
    if (userId && authRoutes(request)) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // 🔁 Root route logic
    if (pathname === '/') {
      // Logged-in → dashboard
      if (userId) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }
      // Logged-out → allow landing page
      return NextResponse.next();
    }

    // 🔐 Protect all other routes
    if (!userId && !authRoutes(request) && !publicRoutes(request)) {
      return NextResponse.redirect(new URL('/sign-in', request.url));
    }
  },
  {
    signInUrl: '/sign-in',
    signUpUrl: '/sign-up',
  }
);

export const config = {
  matcher: [
    '/((?!_next|.*\\.(?:css|js|json|png|jpg|jpeg|gif|svg|ico|woff2?|ttf)).*)',
    '/(api|trpc)(.*)',
  ],
};
