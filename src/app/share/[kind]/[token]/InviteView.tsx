"use client";

/**
 * Where an invite link lands when the Bluto app isn't installed (with the app,
 * the phone opens it straight away). Same look as the shopping-list page.
 *
 * The public preview says only what it is, whose it is and one line about it;
 * nothing inside it and nobody else in it. Joining happens in the app, signed
 * in: "Open in Bluto" hands the link over, and the app shows Join.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { KINDS, type ShareKind } from "./kinds";

const BACKEND_URL = "https://ai-companion-app-production.up.railway.app";
const APP_STORE_URL = "https://apps.apple.com/app/id6792257689";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=co.bluto.app";

interface Preview {
  name: string;
  owner_name: string;
  summary: string | null;
}

export default function InviteView({ kind, token }: { kind: ShareKind; token: string }) {
  const [share, setShare] = useState<Preview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const { what } = KINDS[kind];
  const deepLink = `bluto://share/${kind}/${encodeURIComponent(token)}`;

  useEffect(() => {
    let live = true;
    fetch(`${BACKEND_URL}/v1/share/${kind}/${encodeURIComponent(token)}`)
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (!res.ok || !body?.share) {
          throw new Error(
            res.status === 404
              ? body?.error || "This invite link is no longer valid"
              : "Couldn’t load this invite. Try again in a moment."
          );
        }
        return body.share as Preview;
      })
      .then((data) => {
        if (live) setShare(data);
      })
      .catch((e: Error) => {
        if (!live) return;
        setError(e.message === "Failed to fetch" ? "Couldn’t load this invite. Check your connection and try again." : e.message);
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [kind, token]);

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-0">
        <section className="py-16 md:py-24 px-6 bg-background">
          <div className="max-w-xl mx-auto text-center">
            {loading ? (
              <div className="py-24">
                <div className="inline-block w-10 h-10 border-4 border-teal-900/20 border-t-teal-900 rounded-full animate-spin" />
              </div>
            ) : error ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h1 className="instrument-serif text-4xl md:text-5xl mb-4">Invite not available</h1>
                <p className="text-base text-foreground/70 mb-8">{error}</p>
                <Link
                  href="/"
                  className="inline-block px-6 py-3 rounded-full bg-teal-900 text-white font-medium hover:bg-teal-800 transition"
                >
                  Back to Bluto
                </Link>
              </motion.div>
            ) : share ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <p className="text-sm uppercase tracking-widest text-foreground/50 mb-3">You’ve been invited</p>
                <h1 className="instrument-serif text-4xl md:text-5xl leading-tight mb-3">Join “{share.name}”</h1>
                <p className="text-base text-foreground/70 mb-2">
                  {share.owner_name} shared {what} with you on Bluto.
                </p>
                {share.summary ? (
                  <p className="text-sm text-foreground/50 mb-10">{share.summary}</p>
                ) : (
                  <div className="mb-10" />
                )}

                <div className="space-y-3 mb-8">
                  <a
                    href={deepLink}
                    className="block w-full px-6 py-4 rounded-full bg-teal-900 text-white font-medium hover:bg-teal-800 transition"
                  >
                    Open in Bluto
                  </a>
                  <p className="text-xs text-foreground/50">
                    Don’t have Bluto yet? Install it and sign up, then tap this invite link again to join.
                  </p>
                </div>

                <div className="flex gap-3 justify-center">
                  <a
                    href={APP_STORE_URL}
                    className="px-5 py-3 rounded-full border border-foreground/15 text-sm font-medium hover:bg-foreground/5 transition"
                  >
                    App Store
                  </a>
                  <a
                    href={PLAY_STORE_URL}
                    className="px-5 py-3 rounded-full border border-foreground/15 text-sm font-medium hover:bg-foreground/5 transition"
                  >
                    Google Play
                  </a>
                </div>
              </motion.div>
            ) : null}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
