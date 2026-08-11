import { NextResponse } from 'next/server';

export type EnquiryKind = 'commission' | 'contact' | 'newsletter';

const required: Record<EnquiryKind, string[]> = {
  commission: ['name', 'email', 'description'],
  contact: ['name', 'email', 'message'],
  newsletter: ['email'],
};

const isEmail = (v: unknown) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Send valid JSON.' }, { status: 400 });
  }

  const kind = body.kind as EnquiryKind;
  if (!required[kind]) {
    return NextResponse.json({ error: 'Unknown enquiry type.' }, { status: 400 });
  }

  const missing = required[kind].filter((f) => !String(body[f] ?? '').trim());
  if (missing.length) {
    return NextResponse.json(
      { error: `Add your ${missing.join(', ')} so Manamita can reply.` },
      { status: 400 },
    );
  }

  if (!isEmail(body.email)) {
    return NextResponse.json({ error: 'Check the email address.' }, { status: 400 });
  }

  // ponytail: enquiries are logged, not delivered. Swap this line for Resend
  // (or a Google Sheet webhook) when the artist's inbox is decided.
  console.log('[enquiry]', kind, JSON.stringify(body));

  return NextResponse.json({ ok: true });
}
