import { NextResponse } from 'next/server';
import { isValidPin, SESSION_COOKIE, sessionMaxAge, sessionSecret } from '@/lib/auth';
import { z } from 'zod';

const schema = z.object({ pin: z.string().min(4).max(64) });

export async function POST(request: Request) {
  try {
    const { pin } = schema.parse(await request.json());
    if (!isValidPin(pin)) return NextResponse.json({ error: 'رمز الدخول غير صحيح' }, { status: 401 });
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, sessionSecret(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: sessionMaxAge,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'تعذر تسجيل الدخول' }, { status: 400 });
  }
}
