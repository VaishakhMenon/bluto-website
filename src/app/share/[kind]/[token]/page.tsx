import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InviteView from "./InviteView";
import { isShareKind } from "./kinds";

// Invites are private links, so search engines leave them out.
export const metadata: Metadata = {
  title: "You’ve been invited — Bluto",
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ kind: string; token: string }>;
}

export default async function ShareInvitePage({ params }: PageProps) {
  const { kind, token } = await params;
  if (!isShareKind(kind)) notFound();
  return <InviteView kind={kind} token={token} />;
}
