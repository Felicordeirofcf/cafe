import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

type CookieToSet = { name: string; value: string; options?: Record<string, unknown> };

export async function middleware(req: NextRequest) {
  const res = NextResponse.next({ request: req });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return res;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list: CookieToSet[]) =>
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options as never)),
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  const path = req.nextUrl.pathname;

  if (!user && (path.startsWith('/conta') || path.startsWith('/admin'))) {
    const to = req.nextUrl.clone();
    to.pathname = '/login';
    return NextResponse.redirect(to);
  }

  if (user && path.startsWith('/admin')) {
    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
    if (profile?.role !== 'admin') {
      const to = req.nextUrl.clone();
      to.pathname = '/conta';
      return NextResponse.redirect(to);
    }
  }

  return res;
}

export const config = {
  matcher: ['/conta/:path*', '/admin/:path*'],
};
