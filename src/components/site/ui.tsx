/**
 * Small shared parts of the refreshed site (Figma "Bluto · Website"):
 * icons (Lucide paths), the dot-and-caps eyebrow, a phone from the App Store
 * screenshots, the store buttons and a ticked line.
 */

import Image from "next/image";

const ICONS = {
  tasks: '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  note: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  sparkle: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  send: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 20, className = "", strokeWidth = 2 }: { name: IconName; size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}

/** A coloured square with an icon, as on the app's tool tiles. */
export function Tile({ name, color, bg, size = 48 }: { name: IconName; color: string; bg?: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.3), background: bg ?? `color-mix(in srgb, ${color} 12%, transparent)`, color }}
    >
      <Icon name={name} size={Math.round(size * 0.5)} />
    </span>
  );
}

export function Eyebrow({ label, color = "var(--ink)", light = false }: { label: string; color?: string; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] ${light ? "text-white/60" : "text-ink2"}`}>
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </p>
  );
}

export type PhoneKey = "day" | "say" | "tools" | "share" | "money" | "renew" | "workouts" | "notes";

const PHONE_ALT: Record<PhoneKey, string> = {
  day: "Bluto Home: today's date strip, a good-morning card and the day's timeline",
  say: "Tell Bluto: sentences filed as a reminder and a task, with Undo",
  tools: "Tools: Make a tool, your own tools and ideas to start from",
  share: "A shared Chores list showing whose turn it is and who did what",
  money: "Expenses: November spending against the budget",
  renew: "Subscriptions: what you pay a month and the next renewals",
  workouts: "Workouts: today's session and this week",
  notes: "Notes in dark mode: pinned notes, a checklist and a voice note",
};

/**
 * A phone from the App Store screenshots (590 x 1282 artwork). Its width
 * comes from `className` (e.g. "w-[240px] lg:w-[330px]"), so it can differ
 * by screen size; `sizes` should say the largest of those widths.
 */
export function Phone({ k, className = "", sizes = "330px", priority = false }: { k: PhoneKey; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <Image
      src={`/images/web/phone-${k}.png`}
      alt={PHONE_ALT[k]}
      width={590}
      height={1282}
      priority={priority}
      sizes={sizes}
      className={`h-auto max-w-none select-none ${className}`}
    />
  );
}

export const APP_STORE_URL = "https://apps.apple.com/app/id6792257689";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=co.bluto.app";

export function StoreBadges({ stack = false, className = "" }: { stack?: boolean; className?: string }) {
  // Both buttons are the same width (160 on phones, 180 on desktop), content centred.
  const base = "inline-flex w-[160px] items-center justify-center gap-2 rounded-xl border border-[#A6A6A6] bg-black px-2.5 py-2 text-white transition hover:bg-[#1c1c1e] lg:w-[180px] lg:gap-2.5";
  return (
    <div className={`flex ${stack ? "flex-col items-center" : "flex-wrap"} gap-3 ${className}`}>
      <a href={APP_STORE_URL} className={base} aria-label="Download on the App Store">
        <svg width="22" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <span className="flex flex-col leading-none">
          <span className="text-[10px] font-medium lg:text-[10.5px]">Download on the</span>
          <span className="text-[17px] font-semibold tracking-[-0.01em] lg:text-[19px]">App Store</span>
        </span>
      </a>
      <a href={PLAY_STORE_URL} className={base} aria-label="Get it on Google Play">
        <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
          <path d="M1 1.5 12.6 12 1 22.5c-.4-.2-.6-.6-.6-1.1V2.6c0-.5.2-.9.6-1.1z" fill="#00D7FE" />
          <path d="M16.5 8.2 12.6 12 1 1.5c.3-.2.8-.2 1.2 0z" fill="#00F076" />
          <path d="M16.5 15.8 2.2 22.5c-.4.2-.9.2-1.2 0L12.6 12z" fill="#F83B54" />
          <path d="m16.5 8.2 4 2.3c1.2.7 1.2 2.3 0 3l-4 2.3-3.9-3.8z" fill="#FFD400" />
        </svg>
        <span className="flex flex-col leading-none">
          <span className="text-[10px] font-medium tracking-[0.06em] lg:text-[10.5px]">GET IT ON</span>
          <span className="text-[17px] font-semibold tracking-[-0.01em] lg:text-[19px]">Google Play</span>
        </span>
      </a>
    </div>
  );
}

export function CheckRow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dark ? "bg-ink text-lime" : "bg-lime text-ink"}`}>
        <Icon name="check" size={14} strokeWidth={2.6} />
      </span>
      <span className="text-[16px] leading-[1.45] text-ink lg:text-[17px]">{children}</span>
    </li>
  );
}
