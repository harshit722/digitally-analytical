import type { Metadata } from "next";
import { cookies } from "next/headers";
import { isValidProposalSession, proposalCookieName } from "../../lib/proposal-auth";
import ProposalGate from "./proposal-gate";

export const metadata: Metadata = {
  title: "Proposal Studio | Digitally Analytical",
  robots: { index: false, follow: false, noarchive: true, nosnippet: true },
};

export const dynamic = "force-dynamic";

export default function ProposalPage() {
  const session = cookies().get(proposalCookieName)?.value;
  const authenticated = isValidProposalSession(session);
  return <ProposalGate authenticated={authenticated} />;
}
