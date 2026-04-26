import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;

  if (!secret) {
    return NextResponse.json(
      { success: false, error: 'missing_secret_key' },
      { status: 500 }
    );
  }

  let token = '';

  try {
    const body = await request.json();
    token = body?.token || '';
  } catch {
    return NextResponse.json({ success: false, error: 'invalid_json' }, { status: 400 });
  }

  if (!token) {
    return NextResponse.json({ success: false, error: 'missing_token' }, { status: 400 });
  }

  const forwardedFor = request.headers.get('x-forwarded-for');
  const remoteip = forwardedFor?.split(',')[0]?.trim();
  const payload = new URLSearchParams({
    secret,
    response: token
  });

  if (remoteip) {
    payload.append('remoteip', remoteip);
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: payload.toString(),
      cache: 'no-store'
    });

    const data = await response.json();

    return NextResponse.json(
      {
        success: Boolean(data.success),
        errors: data['error-codes'] || []
      },
      { status: data.success ? 200 : 400 }
    );
  } catch {
    return NextResponse.json({ success: false, error: 'verification_failed' }, { status: 502 });
  }
}
