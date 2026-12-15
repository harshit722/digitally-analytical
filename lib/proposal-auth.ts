import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "da_proposal_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

function signature(expiresAt: string, secret: string) {
  return createHmac("sha256", secret).update(expiresAt).digest("hex");
}

export function isValidProposalSession(value?: string) {
  const secret = process.env.PROPOSAL_SESSION_SECRET;
  if (!value || !secret) return false;
  const [expiresAt, suppliedSignature] = value.split(".");
  if (!expiresAt || !suppliedSignature || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;
  const expected = signature(expiresAt, secret);
  const supplied = Buffer.from(suppliedSignature, "hex");
  const known = Buffer.from(expected, "hex");
  return supplied.length === known.length && timingSafeEqual(supplied, known);
}

export function createProposalSession() {
  const secret = process.env.PROPOSAL_SESSION_SECRET;
  if (!secret) throw new Error("Proposal session is not configured");
  const expiresAt = String(Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS);
  return { value: `${expiresAt}.${signature(expiresAt, secret)}`, maxAge: SESSION_TTL_SECONDS, name: COOKIE_NAME };
}

export const proposalCookieName = COOKIE_NAME;
