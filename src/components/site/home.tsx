/**
 * The home page, section by section, as designed in Figma ("Bluto · Website",
 * 01 desktop at 1440 and 02 phone at 390). Phone-first classes; `lg:` is the
 * desktop layout and `xl:` the full 1200-wide one.
 *
 * Copy follows the store listing (docs/store-listings.md in the app repo).
 * Nothing here claims what the app doesn't do: no Journal (it isn't ready),
 * and nothing about how AI providers treat data beyond what the Privacy
 * Policy says.
 */

import Image from "next/image";
import Link from "next/link";
import { CheckRow, Eyebrow, Icon, type IconName, Phone, type PhoneKey, StoreBadges, Tile } from "./ui";

/* ---------- Hero ---------- */

export function Hero() {
  return (
    <section className="px-5 pt-[80px] lg:px-6 lg:pt-[92px] xl:px-0">
      <div className="relative mx-auto h-[640px] max-w-[1200px] overflow-hidden rounded-[28px] bg-[#6CC9D4] lg:h-[760px] lg:rounded-[36px]">
        {/* Meadow illustration (Fast Ink, Unsplash). Cropped so the child stays behind the phones. */}
        <Image src="/images/web/meadow-hero.jpg" alt="" fill priority sizes="(min-width: 1024px) 1200px, 0px" className="hidden object-cover lg:block" />
        <Image src="/images/web/meadow-tall.jpg" alt="" fill priority sizes="(min-width: 1024px) 0px, 100vw" className="object-cover object-bottom lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[rgba(241,241,238,0.5)] via-[rgba(241,241,238,0.15)] via-[32%] to-transparent to-[62%] lg:block" />

        <div className="absolute left-[22px] right-[22px] top-[30px] lg:left-[64px] lg:right-auto lg:top-[110px] lg:w-[470px] xl:left-[72px] xl:w-[560px]">
          <p className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1.5 text-[12.5px] font-semibold text-ink lg:px-3.5 lg:py-2 lg:text-[14px]">
            <Icon name="sparkle" size={14} />
            Free to start &middot; 200 credits included
          </p>
          <h1 className="display mt-4 text-[46px] text-ink lg:mt-6 lg:text-[72px] xl:text-[86px]">
            Your day,
            <br />
            in one place.
          </h1>
          <p className="mt-4 max-w-[500px] text-[16px] leading-[1.45] text-ink/80 lg:mt-6 lg:text-[20px]">
            Tasks, reminders, money, workouts and notes on one Home. Type or say it once, and Bluto puts it in the right place.
          </p>
          <StoreBadges className="mt-8 hidden lg:flex" />
        </div>

        {/* Phone: one centred phone rising from the bottom */}
        <div className="absolute left-1/2 top-[330px] -translate-x-1/2 lg:hidden">
          <Phone k="day" className="w-[230px]" sizes="230px" priority />
        </div>
        {/* Desktop: three phones, Home in front */}
        <div className="absolute bottom-0 right-0 hidden h-[620px] w-[590px] origin-bottom-right lg:block lg:scale-[0.82] xl:scale-100">
          <Phone k="say" className="absolute left-[30px] top-[90px] w-[250px]" sizes="250px" />
          <Phone k="tools" className="absolute left-[310px] top-[90px] w-[250px]" sizes="250px" />
          <Phone k="day" className="absolute left-[145px] top-0 w-[300px]" sizes="300px" priority />
        </div>
      </div>

      <StoreBadges className="mt-5 justify-center lg:hidden" />

      <ul className="mx-auto mt-6 flex max-w-[1200px] flex-col gap-2.5 lg:mt-7 lg:flex-row lg:justify-center lg:gap-10">
        {([
          ["sparkle", "Free to start, no subscription"],
          ["ban", "No ads, and your data is never sold"],
          ["users", "Share with the people you live with"],
          ["globe", "Voice in six languages"],
        ] as [IconName, string][]).map(([ic, t]) => (
          <li key={t} className="flex items-center gap-2.5 text-[14.5px] font-medium text-ink2 lg:text-[15px]">
            <Icon name={ic} size={18} />
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Two-column sections ---------- */

function Panel({ k }: { k: PhoneKey }) {
  return (
    <div className={`panel-${k} relative h-[470px] w-full shrink-0 overflow-hidden rounded-[26px] lg:h-[700px] lg:w-[520px] lg:rounded-[32px] xl:w-[600px]`}>
      <Phone k={k} className="absolute left-1/2 top-[44px] w-[240px] -translate-x-1/2 lg:top-16 lg:w-[330px]" sizes="(min-width: 1024px) 330px, 240px" />
    </div>
  );
}

function Copy({ eyebrow, color, title, body, children }: { eyebrow: string; color: string; title: React.ReactNode; body: string; children?: React.ReactNode }) {
  return (
    <div className="w-full lg:w-[460px] xl:w-[520px]">
      <Eyebrow label={eyebrow} color={color} />
      <h2 className="display mt-4 text-[40px] text-ink lg:mt-5 lg:text-[58px]">{title}</h2>
      <p className="mt-4 text-[16.5px] leading-[1.5] text-ink2 lg:mt-5 lg:max-w-[500px] lg:text-[19px]">{body}</p>
      {children}
    </div>
  );
}

function TwoCol({ id, flip = false, children }: { id: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 px-5 pt-[72px] lg:px-6 lg:pt-[110px] xl:px-0">
      <div className={`mx-auto flex max-w-[1200px] flex-col gap-[18px] lg:flex-row lg:items-center lg:justify-between lg:gap-12 ${flip ? "lg:flex-row-reverse" : ""}`}>{children}</div>
    </section>
  );
}

const EXAMPLES: [string, IconName, string, string][] = [
  ["“Remind me to call the bank at 10”", "bell", "var(--rose)", "Reminder · 10:00"],
  ["“Send the invoice by Friday”", "tasks", "var(--violet)", "Task · Friday"],
  ["“Comprar pan y leche”", "cart", "var(--teal)", "Shopping list"],
  ["“Spent $12 on lunch”", "wallet", "var(--sky)", "Expense · $12"],
];

export function SayItOnce() {
  return (
    <TwoCol id="tell-bluto">
      <Copy
        eyebrow="Tell Bluto"
        color="var(--sky)"
        title={<>Say it once.<br />Bluto files it.</>}
        body="Type or say it the way you’d tell a friend, in your own language. Bluto works out what it is and puts it in the right place."
      >
        <ul className="mt-6 space-y-2 lg:space-y-2.5">
          {EXAMPLES.map(([q, ic, col, label]) => (
            <li key={q} className="flex flex-col items-start gap-2 rounded-2xl bg-white px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:rounded-[18px] lg:px-5 lg:py-[15px]">
              <span className="text-[15.5px] font-medium text-ink lg:text-[16px]">{q}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold lg:px-3 lg:py-1.5 lg:text-[13.5px]" style={{ color: col, background: `color-mix(in srgb, ${col} 11%, transparent)` }}>
                <Icon name={ic} size={14} />
                {label}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] text-ink3">Each one shows what Bluto did, with Undo.</p>
      </Copy>
      <Panel k="say" />
    </TwoCol>
  );
}

const IDEAS: [string, string][] = [
  ["Chores", "var(--teal)"], ["Protein", "var(--lime-ring)"], ["Supplements", "var(--amber)"], ["Medicines", "var(--rose)"], ["Water", "var(--sky)"],
  ["Weight", "var(--violet)"], ["Reading", "var(--ember)"], ["Mood", "var(--violet)"], ["Meal prep", "var(--teal)"], ["Renewals", "var(--rose)"],
];

export function MakeATool() {
  return (
    <TwoCol id="make-a-tool" flip>
      <Copy
        eyebrow="Make a tool"
        color="var(--violet)"
        title={<>Make your<br />own tools.</>}
        body="You don’t need a different app for everything you track. Pick a ready-made idea or describe your own, and Bluto builds it with its own reminders."
      >
        <ul className="mt-6 flex flex-wrap gap-[7px] lg:gap-2">
          {IDEAS.map(([n, c]) => (
            <li key={n} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[14px] font-medium text-ink lg:px-3.5 lg:py-[9px] lg:text-[15px]">
              <span className="h-2 w-2 rounded-full lg:h-[9px] lg:w-[9px]" style={{ background: c }} />
              {n}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between rounded-full border border-line bg-white py-1.5 pl-[18px] pr-1.5 lg:mt-5 lg:py-2 lg:pl-[22px] lg:pr-2">
          <span className="text-[14.5px] text-ink2 lg:text-[16px]">“Track when I water the plants”</span>
          <span className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-lime text-ink lg:h-11 lg:w-11" aria-hidden="true">
            <Icon name="send" size={19} strokeWidth={2.4} />
          </span>
        </div>
        <p className="mt-5 text-[15px] text-ink3">Share any tool with your people, and choose who can change it.</p>
      </Copy>
      <Panel k="tools" />
    </TwoCol>
  );
}

/* ---------- Built in ---------- */

const MODULES: [IconName, string, string | null, string, string, string][] = [
  ["tasks", "var(--violet)", null, "Tasks", "Task lists, due dates, and a catch-up for anything overdue.", "Lists, due dates, and a catch-up."],
  ["bell", "var(--rose)", null, "Reminders", "Repeat, snooze, and remind someone else too.", "Repeat, snooze, remind someone else."],
  ["cart", "var(--teal)", null, "Shopping lists", "Templates, an in-store mode, and lists you share.", "Templates and an in-store mode."],
  ["wallet", "var(--sky)", null, "Expenses", "Scan a receipt, set budgets, and see what came in.", "Receipts, budgets, money in."],
  ["repeat", "var(--ember)", null, "Subscriptions", "Every renewal, what you pay a month, and a heads-up first.", "Every renewal, with a heads-up."],
  ["dumbbell", "var(--ink)", "var(--lime)", "Workouts", "Plan your week, log by voice, and see how each exercise is done.", "Plan, log by voice, see each move."],
  ["note", "var(--amber-text)", null, "Notes", "Notes and voice notes, all searchable.", "Notes and voice notes, searchable."],
  ["bookmark", "var(--violet)", null, "Bookmarks", "Links with previews, sorted into collections.", "Links with previews, in collections."],
];

const STORE_PANELS: [PhoneKey, React.ReactNode, string][] = [
  ["money", <>See where your<br />money goes.</>, "Spending, budgets and what came in."],
  ["renew", <>Never miss<br />a renewal.</>, "Every subscription, and what it costs a month."],
  ["workouts", <>Workouts that<br />fit your week.</>, "Plan it, start it, and log it by voice."],
];

export function BuiltIn() {
  return (
    <section id="built-in" className="scroll-mt-24 pt-[72px] lg:pt-[130px]">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-6 lg:text-center xl:px-0">
        <div className="lg:flex lg:justify-center"><Eyebrow label="Built in" /></div>
        <h2 className="display mt-4 text-[40px] text-ink lg:mt-5 lg:text-[58px]">Everything you<br />keep track of.</h2>
        <p className="mt-4 hidden text-[19px] text-ink2 lg:block">All of these are ready from day one, each with its own place and its own reminders.</p>

        {/* Phone: one list card */}
        <ul className="mt-5 rounded-[22px] bg-white px-[18px] py-1.5 lg:hidden">
          {MODULES.map(([ic, col, bg, t, , short], i) => (
            <li key={t} className={`flex items-center gap-3.5 py-3 ${i < MODULES.length - 1 ? "border-b border-line" : ""}`}>
              <Tile name={ic} color={col} bg={bg ?? undefined} size={40} />
              <span>
                <span className="block text-[16px] font-semibold text-ink">{t}</span>
                <span className="block text-[14px] text-ink2">{short}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* Desktop: four by two */}
        <ul className="mt-12 hidden grid-cols-4 gap-4 text-left lg:grid">
          {MODULES.map(([ic, col, bg, t, line]) => (
            <li key={t} className="rounded-3xl bg-white p-7">
              <Tile name={ic} color={col} bg={bg ?? undefined} />
              <p className="mt-3.5 text-[21px] font-semibold tracking-[-0.01em] text-ink">{t}</p>
              <p className="mt-3.5 text-[16px] leading-[1.45] text-ink2">{line}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="no-scrollbar mx-auto mt-5 flex max-w-[1200px] snap-x snap-mandatory gap-3 overflow-x-auto px-5 lg:mt-4 lg:grid lg:snap-none lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-6 xl:px-0">
        {STORE_PANELS.map(([k, title, sub]) => (
          <div key={k} className={`panel-${k} relative h-[430px] w-[290px] shrink-0 snap-start overflow-hidden rounded-3xl lg:h-[540px] lg:w-auto lg:rounded-[28px]`}>
            <div className="px-[22px] pt-6 lg:px-[30px] lg:pt-8">
              <p className="display text-[26px] text-ink lg:text-[32px]">{title}</p>
              <p className="mt-2.5 hidden text-[15px] text-ink2 lg:block">{sub}</p>
            </div>
            <Phone k={k} className="absolute left-1/2 top-[120px] w-[200px] -translate-x-1/2 lg:top-[186px] lg:w-[260px]" sizes="(min-width: 1024px) 260px, 200px" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Sharing ---------- */

export function Sharing() {
  return (
    <TwoCol id="sharing">
      <Copy
        eyebrow="Sharing"
        color="var(--teal)"
        title={<>Share it with<br />your people.</>}
        body="Share a shopping list, a task list, a note, a collection or a tool you made with the people you live with."
      >
        <ul className="mt-6 space-y-3 lg:space-y-3.5">
          <CheckRow>Choose who can edit and who can only view</CheckRow>
          <CheckRow>Everyone sees who did what, and when</CheckRow>
          <CheckRow>Chores can take turns</CheckRow>
          <CheckRow>Invite by username, or send a link</CheckRow>
        </ul>
        <div className="mt-6 flex items-center gap-3.5">
          <div className="flex -space-x-2.5">
            {([["M", "var(--violet)"], ["S", "var(--teal)"], ["A", "var(--amber)"], ["M", "var(--rose)"]] as [string, string][]).map(([i, c], n) => (
              <span key={n} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[16px] font-semibold text-white ring-[3px] ring-page" style={{ background: c }}>{i}</span>
            ))}
          </div>
          <span className="text-[15px] font-medium text-ink2">Maya, Sam, Alex and Mum share “Home jobs”</span>
        </div>
      </Copy>
      <Panel k="share" />
    </TwoCol>
  );
}

/* ---------- Notes and voice (dark) ---------- */

const LANGUAGES = ["English", "Spanish", "Portuguese", "Hindi", "Tamil", "Malayalam"];

export function NotesAndVoice() {
  return (
    <section className="px-5 pt-[72px] lg:px-6 lg:pt-[130px] xl:px-0">
      <div className="panel-notes relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] px-6 pt-[30px] lg:flex lg:h-[640px] lg:flex-row-reverse lg:justify-between lg:rounded-[36px] lg:px-[64px] lg:pt-0 xl:px-[120px]">
        <div className="lg:w-[460px] lg:pt-[120px] xl:w-[520px]">
          <Eyebrow label="Notes and voice" color="var(--lime)" light />
          <h2 className="display mt-4 text-[36px] text-white lg:mt-5 lg:text-[58px]">Notes, by voice<br />or by hand.</h2>
          <p className="mt-4 text-[16px] leading-[1.5] text-white/70 lg:mt-5 lg:text-[19px]">
            Write it, or just talk. Lists, links and voice notes, all searchable, in light or dark.
          </p>
          <p className="mt-6 text-[15px] font-medium text-white/60">Talk to Bluto and hear it reply in</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {LANGUAGES.map((l) => (
              <li key={l} className="rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[14.5px] font-medium text-white">{l}</li>
            ))}
          </ul>
        </div>
        <div className="relative mt-6 h-[300px] overflow-hidden lg:mt-20 lg:h-auto lg:overflow-visible">
          <Phone k="notes" className="mx-auto w-[230px] lg:w-[330px]" sizes="(min-width: 1024px) 330px, 230px" />
        </div>
      </div>
    </section>
  );
}

/* ---------- No ads. Never sold. ---------- */

const DATA_CARDS: [IconName, string, string][] = [
  ["ban", "No ads", "Bluto is paid for with credits, not by showing you ads."],
  ["shield", "Never sold", "Your data is never sold, to anyone."],
  ["trash", "Delete it all", "Delete your account and everything in it from Settings, any time."],
];

export function NoAds() {
  return (
    <section className="px-5 pt-[72px] lg:px-6 lg:pt-[130px] xl:px-0">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="display text-[40px] text-ink lg:text-center lg:text-[58px]">No ads. Never sold.</h2>
        <ul className="mt-5 grid gap-3 lg:mt-10 lg:grid-cols-3 lg:gap-4">
          {DATA_CARDS.map(([ic, t, b]) => (
            <li key={t} className="flex gap-4 rounded-[20px] bg-white p-5 lg:block lg:rounded-3xl lg:p-7">
              <Tile name={ic} color="var(--ink)" bg="var(--page)" size={44} />
              <div className="lg:mt-3.5">
                <p className="text-[17px] font-semibold text-ink lg:text-[21px] lg:tracking-[-0.01em]">{t}</p>
                <p className="mt-1 text-[14.5px] leading-[1.45] text-ink2 lg:mt-3.5 lg:text-[16px]">{b}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[14px] leading-[1.5] text-ink2 lg:mx-auto lg:mt-8 lg:max-w-[760px] lg:text-center lg:text-[16px]">
          When Bluto’s AI does something for you, what you asked goes to the AI services that do the work, such as Anthropic’s Claude. The{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</Link> names each one.
        </p>
      </div>
    </section>
  );
}

/* ---------- Pricing teaser ---------- */

const COSTS: [string, string][] = [
  ["Filing something you typed or said", "3 credits"],
  ["Reading a receipt", "5 credits"],
  ["Turning speech into text", "2 credits"],
  ["Building a tool", "3 credits"],
  ["Typing it in yourself", "Free"],
];

export function PricingTeaser() {
  return (
    <section className="px-5 pt-[72px] lg:px-6 lg:pt-[130px] xl:px-0">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 rounded-[28px] bg-white p-6 lg:flex-row lg:items-center lg:gap-16 lg:rounded-[36px] lg:p-16">
        <div className="lg:w-[480px] lg:shrink-0">
          <Eyebrow label="Pricing" color="var(--lime-ring)" />
          <h2 className="display mt-4 text-[34px] text-ink lg:mt-5 lg:text-[54px]">Free to start.<br />No subscription.</h2>
          <p className="mt-4 text-[15.5px] leading-[1.5] text-ink2 lg:mt-5 lg:max-w-[460px] lg:text-[18px]">
            Every account starts with 200 credits. Anything you write down yourself is free. When Bluto’s AI does something for you, it uses a few credits.
          </p>
          <div className="mt-6 hidden items-center gap-4 lg:flex">
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#2a2a2e]">
              See pricing <Icon name="arrow" size={16} />
            </Link>
            <span className="text-[15px] font-medium text-ink3">Credit packs from $2.99</span>
          </div>
        </div>
        <div className="flex-1 rounded-[18px] bg-page px-4 py-3 lg:rounded-3xl lg:px-7 lg:py-6">
          <p className="hidden text-[13px] font-semibold uppercase tracking-[0.08em] text-ink2 lg:block">What uses credits</p>
          <ul>
            {COSTS.map(([a, b], i) => (
              <li key={a} className={`flex items-center justify-between py-[11px] lg:py-4 ${i < COSTS.length - 1 ? "border-b border-line" : ""}`}>
                <span className="text-[15px] text-ink lg:text-[17px]">{a}</span>
                <span className={`text-[15px] font-semibold lg:text-[17px] ${b === "Free" ? "text-lime-ink" : "text-ink"}`}>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <Link href="/pricing" className="inline-flex items-center gap-2 self-start rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white lg:hidden">
          See pricing <Icon name="arrow" size={16} />
        </Link>
      </div>
    </section>
  );
}

/* ---------- Get Bluto ---------- */

export function GetBluto() {
  return (
    <section id="get-bluto" className="scroll-mt-24 px-5 pt-[72px] lg:px-6 lg:pt-[130px] xl:px-0">
      <div className="relative mx-auto flex h-[420px] max-w-[1200px] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#8EE4CB] px-6 text-center lg:h-[480px] lg:rounded-[36px]">
        {/* Mint shapes (Friderike, Unsplash), with a light centre so the words read. */}
        <Image src="/images/web/band-mint.jpg" alt="" fill sizes="(min-width: 1024px) 1200px, 0px" className="hidden object-cover lg:block" />
        <Image src="/images/web/band-mint-tall.jpg" alt="" fill sizes="(min-width: 1024px) 0px, 100vw" className="object-cover lg:hidden" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(241,241,238,0.85) 0%, rgba(241,241,238,0.35) 60%, rgba(241,241,238,0) 100%)" }} />
        <div className="relative">
          <h2 className="display text-[46px] text-ink lg:text-[72px]">Get Bluto.</h2>
          <p className="mx-auto mt-4 max-w-[300px] text-[16px] leading-[1.45] text-ink/80 lg:max-w-none lg:text-[20px]">
            Free on iPhone and Android. 200 credits to start, no subscription.
          </p>
          <StoreBadges className="mt-6 justify-center lg:mt-8" />
        </div>
      </div>
    </section>
  );
}
