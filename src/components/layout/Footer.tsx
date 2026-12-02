import Link from "next/link";
import { brand } from "@/lib/brand";
import { footerLinks } from "@/lib/navigation";
import { Instagram } from "@/components/ui/Icons";
import { NewsletterForm } from "./NewsletterForm";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}) {
  return (
    <div>
      <h2 className="eyebrow mb-4 text-paper/45">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${title}-${link.href}`}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-[12px] text-paper/70 transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="text-[12px] text-paper/70 transition-colors hover:text-paper"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="shell">
        <div className="grid gap-10 border-b border-paper/12 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block text-[22px] font-bold tracking-[0.3em]">
              {brand.wordmark}
            </Link>
            <p className="mt-4 max-w-xs text-[12px] leading-[1.8] text-paper/60">
              {brand.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Kairo on Instagram"
                className="flex h-9 w-9 items-center justify-center border border-paper/25 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="text-[11px] text-paper/60 transition-colors hover:text-paper"
              >
                {brand.email}
              </a>
            </div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.16em] text-paper/35">
              Made in India · Est. {brand.founded}
            </p>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Shop" links={footerLinks.shop} />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="Help" links={footerLinks.help} />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="Company" links={footerLinks.company} />
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <h2 className="eyebrow mb-4 text-paper/45">Newsletter</h2>
            <p className="mb-3 text-[12px] leading-relaxed text-paper/60">
              Early access to drops and restocks.
            </p>
            <NewsletterForm variant="dark" compact />
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-[10px] text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="uppercase tracking-[0.14em]">
            UPI · Cards · Cash on delivery
          </p>
        </div>
      </div>
    </footer>
  );
}
