import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  { title: "Product", links: [["Features", "/#built-in"], ["Make a tool", "/#make-a-tool"], ["Sharing", "/#sharing"], ["Pricing", "/pricing"]] },
  { title: "Help", links: [["Support", "/support"], ["Contact", "mailto:support@bluto.co"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"]] },
];

export default function Footer() {
  return (
    <footer className="mt-auto px-5 pb-9 pt-16 lg:px-0 lg:pb-12 lg:pt-[110px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/images/web/logo-mark.png" alt="" width={188} height={202} className="h-[26px] w-auto lg:h-[30px]" />
              <span className="text-[21px] font-bold tracking-[-0.02em] text-ink lg:text-[24px]">Bluto</span>
            </Link>
            <p className="mt-3 text-[15px] text-ink2">Your day, in one place.</p>
          </div>
          <div className="flex gap-7 lg:gap-20">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-ink3">{c.title}</p>
                <ul className="mt-3 space-y-3">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      {href.startsWith("mailto:") ? (
                        <a href={href} className="text-[15px] font-medium text-ink hover:text-ink2">{label}</a>
                      ) : (
                        <Link href={href} className="text-[15px] font-medium text-ink hover:text-ink2">{label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[13.5px] text-ink3 lg:flex-row lg:justify-between">
          <p>&copy; {new Date().getFullYear()} Bluto. All rights reserved.</p>
          <p>AI companion for informational and entertainment purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
