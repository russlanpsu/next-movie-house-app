import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    AUTH_SECRET: process.env.AUTH_SECRET ? `SET (length: ${process.env.AUTH_SECRET.length})` : 'MISSING',
    AUTH_GITHUB_ID: process.env.AUTH_GITHUB_ID ? 'SET' : 'MISSING',
    AUTH_GITHUB_SECRET: process.env.AUTH_GITHUB_SECRET ? 'SET' : 'MISSING',
    // если вы также используете DATABASE_URL, можете проверить и его
    DATABASE_URL: process.env.DATABASE_URL ? 'SET' : 'MISSING',
  });
}