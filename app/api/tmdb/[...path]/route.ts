

import { NextRequest } from 'next/server';

const TMDB_BASE = 'https://api.themoviedb.org/3';

/* export async function GET(request: NextRequest, { params }: { params: { path: string[] } }) {
  return Response.json({ message: JSON.stringify(params) });
}  */

export async function GET(
  request: NextRequest, 
  // { params }: { params: { path: string[] } }
   { params }: { params: Promise<{ path: string[] }> }
) {
  const {path: paramsPath} = await params;
  //const path = params.path.join('/');
  const path = paramsPath.join('/');
  const search = request.nextUrl.searchParams.toString();
  const url = `${TMDB_BASE}/${path}${search ? `?${search}` : ''}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      Accept: 'application/json',
    },
    // Кеширование Next.js — настраивайте под себя
    next: { revalidate: 3600 },
  });

  // Пробрасываем статус и тело как есть
  return new Response(res.body, {
    status: res.status,
    headers: {
      'Content-Type': res.headers.get('Content-Type') ?? 'application/json',
    },
  });
} 