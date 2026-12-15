import type { Metadata } from "next";
import { cookies } from "next/headers";
import { isValidProposalSession, proposalCookieName } from "../../lib/proposal-auth";
import ProposalGate from "./proposal-gate";

export const metadata: Metadata = {
  title: "The Shivam Podcast — YouTube Growth & Media Plan | Digitally Analytical",
  description: "A 90-day organic and paid YouTube growth strategy with a six-month scaling roadmap.",
  robots: { index: false, follow: false, noarchive: true, nosnippet: true },
};

export const dynamic = "force-dynamic";

export default function ProposalPage() {
  const session = cookies().get(proposalCookieName)?.value;
  return <ProposalGate authenticated={isValidProposalSession(session)} />;
}
