import { NextRequest, NextResponse } from "next/server";
import { createProposalSession } from "../../../lib/proposal-auth";
import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const expected = process.env.PROPOSAL_PAGE_PASSWORD;
  if (!expected || !process.env.PROPOSAL_SESSION_SECRET) {
    return NextResponse.json({ error: "Proposal workspace is not configured." }, { status: 503 });
  }

  let password = "";
  try {
    const body = await request.json();
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ error: "Enter the access password." }, { status: 400 });
  }

  const supplied = Buffer.from(password);
  const known = Buffer.from(expected);
  const valid = supplied.length === known.length && timingSafeEqual(supplied, known);
  if (!valid) {
    return NextResponse.json({ error: "That password is not correct. Please try again." }, { status: 401 });
  }

  const session = createProposalSession();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(session.name, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/proposal",
    maxAge: session.maxAge,
  });
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}
