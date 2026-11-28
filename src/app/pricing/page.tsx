import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GetBluto } from "@/components/site/home";
import { CheckRow, Eyebrow, Icon, type IconName, Tile } from "@/components/site/ui";
import PricingGate from "./PricingGate";

export const metadata: Metadata = {
  title: "Pricing — Bluto",
  description: "Free to start with 200 credits. Anything you write down yourself is free; Bluto's AI uses a few credits. No subscription.",
};

/*
 * Costs are the server's (Tell 3, receipt 5, speech 2, tool build 3, chat
 * 3 to 5). Packs are the App Store products in the app's iapService
 * (IAP_TIER_META) and Android's web top-up limits in routes/payments.js
 * ($3 to $100, 100 credits per $1). Change them here when those change.
 */

const STEPS: [IconName, string, string | undefined, string, string][] = [
  ["sparkle", "var(--ink)", "var(--lime)", "200 credits to start", "Every new account gets them when you sign up."],
  ["tasks", "var(--violet)", undefined, "Writing it down is free", "Tasks, reminders, lists, notes, expenses and workouts you add yourself never use credits."],
  ["wallet", "var(--sky)", undefined, "Top up when you need to", "Buy credits whenever you run low. Nothing renews."],
];

const USES: [string, string, string][] = [
  ["Filing something you typed or said", "“Remind me to call Sam at 6” becomes a reminder.", "3"],
  ["Reading a receipt", "A photo becomes an expense with the shop and total.", "5"],
  ["Turning speech into text", "When you talk instead of typing.", "2"],
  ["Building a tool", "Describe what to keep track of, and Bluto builds it.", "3"],
  ["A chat reply", "Longer replies use a little more.", "3–5"],
];

const FREE = [
  "Adding tasks, reminders, lists, notes and expenses yourself",
  "Ticking things off, editing and moving them",
  "Logging workouts by hand and following a plan",
  "Sharing, and everything in the things you share",
  "Your reminders and notifications",
];

const PACKS: [string, string][] = [
  ["300 credits", "$2.99"],
  ["500 credits", "$4.99"],
  ["600 credits", "$5.99"],
  ["800 credits", "$7.99"],
  ["1,000 credits", "$9.99"],
];

const QUESTIONS: [string, string][] = [
  ["Is there a subscription?", "No. You buy credits only when you want more, and nothing renews."],
  ["What happens when I run out?", "Everything you write down yourself keeps working. When something needs credits, Bluto tells you how many it needs and how many you have, and you can top up."],
  ["What can I do with 200 credits?", "For example, file around 60 things you typed or said, or read 40 receipts."],
];

function PublicPricing() {
  return (
    <>
      <Navbar />
      <main className="bg-page">
        <section className="px-5 pt-[120px] text-center lg:px-6 lg:pt-[150px] xl:px-0">
          <div className="flex justify-center"><Eyebrow label="Pricing" color="var(--lime-ring)" /></div>
          <h1 className="display mx-auto mt-5 max-w-[1000px] text-[44px] text-ink lg:text-[76px]">
            Pay only for what <br className="hidden lg:block" />Bluto does for you.
          </h1>
          <p className="mx-auto mt-5 max-w-[700px] text-[17px] leading-[1.5] text-ink2 lg:text-[20px]">
            Every account starts with 200 credits. Anything you write down yourself is free, and there’s no subscription.
          </p>
        </section>

        <section className="px-5 pt-10 lg:px-6 lg:pt-14 xl:px-0">
          <ul className="mx-auto grid max-w-[1200px] gap-3 lg:grid-cols-3 lg:gap-4">
            {STEPS.map(([ic, col, bg, t, b]) => (
              <li key={t} className="rounded-3xl bg-white p-6 lg:p-7">
                <Tile name={ic} color={col} bg={bg} />
                <p className="mt-3.5 text-[20px] font-semibold tracking-[-0.01em] text-ink lg:text-[21px]">{t}</p>
                <p className="mt-2 text-[15.5px] leading-[1.45] text-ink2 lg:mt-3.5 lg:text-[16px]">{b}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="px-5 pt-3 lg:px-6 lg:pt-4 xl:px-0">
          <div className="mx-auto grid max-w-[1200px] gap-3 lg:grid-cols-[700px_1fr] lg:gap-4">
            <div className="rounded-[28px] bg-white px-6 py-7 lg:px-9 lg:py-8">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] text-ink lg:text-[26px]">What uses credits</h2>
              <p className="mt-1.5 text-[15px] text-ink2">Only when Bluto’s AI does something for you. 100 credits cost about $1.</p>
              <ul className="mt-2">
                {USES.map(([a, s, n], i) => (
                  <li key={a} className={`flex items-center justify-between gap-4 py-4 ${i < USES.length - 1 ? "border-b border-line" : ""}`}>
                    <span>
                      <span className="block text-[16.5px] font-medium text-ink lg:text-[17px]">{a}</span>
                      <span className="mt-0.5 block text-[14px] text-ink3 lg:text-[14.5px]">{s}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-baseline gap-1.5 rounded-full bg-page px-3 py-1.5">
                      <span className="text-[16px] font-semibold text-ink">{n}</span>
                      <span className="text-[13.5px] text-ink2">credits</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[28px] bg-lime px-6 py-7 lg:px-9 lg:py-8">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] text-ink lg:text-[26px]">Always free</h2>
              <ul className="mt-5 space-y-[18px]">
                {FREE.map((t) => <CheckRow key={t} dark>{t}</CheckRow>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 pt-[72px] lg:px-6 lg:pt-[110px] xl:px-0">
          <h2 className="display text-center text-[38px] text-ink lg:text-[52px]">Credit packs</h2>
          <div className="mx-auto mt-6 grid max-w-[1200px] gap-3 lg:mt-8 lg:grid-cols-2 lg:gap-4">
            <div className="rounded-[28px] bg-white px-6 py-7 lg:px-9 lg:py-8">
              <h3 className="flex items-center gap-2.5 text-[24px] font-bold tracking-[-0.02em] text-ink">
                <svg width="20" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" /></svg>
                On iPhone
              </h3>
              <p className="mt-1.5 text-[15px] text-ink2">Bought in the App Store, from the app.</p>
              <ul className="mt-2">
                {PACKS.map(([a, b], i) => (
                  <li key={a} className={`flex justify-between py-[15px] text-[17px] ${i < PACKS.length - 1 ? "border-b border-line" : ""}`}>
                    <span className="font-medium text-ink">{a}</span>
                    <span className="font-semibold text-ink">{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13.5px] text-ink3">US prices. The App Store shows yours in your own currency.</p>
            </div>
            <div className="rounded-[28px] bg-white px-6 py-7 lg:px-9 lg:py-8">
              <h3 className="text-[24px] font-bold tracking-[-0.02em] text-ink">On Android</h3>
              <p className="mt-1.5 text-[15px] text-ink2">Top up any amount from the app, paid in your browser.</p>
              <p className="display mt-6 text-[52px] text-ink lg:text-[64px]">$3 to $100</p>
              <p className="mt-3 text-[17px] font-medium text-ink">100 credits for every $1. $5 gets you 500 credits.</p>
            </div>
          </div>
        </section>

        <section className="px-5 pt-[72px] lg:px-6 lg:pt-[110px] xl:px-0">
          <h2 className="display text-center text-[38px] text-ink lg:text-[52px]">Questions</h2>
          <ul className="mx-auto mt-6 max-w-[900px] space-y-3 lg:mt-8">
            {QUESTIONS.map(([q, a]) => (
              <li key={q} className="rounded-[22px] bg-white px-6 py-6 lg:px-7">
                <p className="text-[18px] font-semibold text-ink lg:text-[19px]">{q}</p>
                <p className="mt-2 text-[15.5px] leading-[1.5] text-ink2 lg:text-[16.5px]">{a}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center justify-center gap-2 text-[15px] text-ink2">
            <Icon name="arrow" size={16} />
            More help on the <Link href="/support" className="font-medium text-ink underline underline-offset-2">support page</Link>
          </p>
        </section>

        <GetBluto />
      </main>
      <Footer />
    </>
  );
}

export default function PricingPage() {
  return (
    <PricingGate>
      <PublicPricing />
    </PricingGate>
  );
}
