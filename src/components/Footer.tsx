import Link from "next/link";
import { localize } from "@/lib/i18n";
import type { Dictionary } from "@/lib/types";
import Logo from "./Logo";
import LocaleSwitcher from "./LocaleSwitcher";
import { WhatsAppIcon, InstagramIcon, MailIcon } from "./icons";

export default function Footer({
  locale,
  t,
}: {
  locale: string;
  t: Dictionary;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-[#b6a48f]">
      <div className="mx-auto w-full max-w-[1220px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo locale={locale} onDark />
            <p className="mt-6 max-w-sm leading-relaxed">{t.footer.tagline}</p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.instagram.com/luciajesymusicschool/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full border border-paper/15 text-[#d8c6ae] transition-colors hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="size-[18px]" />
              </a>
              <a
                href={t.nav.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid size-11 place-items-center rounded-full border border-paper/15 text-[#d8c6ae] transition-colors hover:border-gold hover:text-gold"
              >
                <WhatsAppIcon className="size-[18px]" />
              </a>
              <a
                href={`mailto:${t.common.email}`}
                aria-label="Email"
                className="grid size-11 place-items-center rounded-full border border-paper/15 text-[#d8c6ae] transition-colors hover:border-gold hover:text-gold"
              >
                <MailIcon className="size-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-paper">
              {t.footer.explore}
            </h4>
            <ul className="mt-6 space-y-3">
              {t.nav.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={localize(locale, l.href)}
                    className="transition-colors hover:text-champagne"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-paper">
              {t.footer.contactLabel}
            </h4>
            <ul className="mt-6 space-y-3">
              <li>
                <a
                  href={t.nav.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-champagne"
                >
                  {t.common.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${t.common.email}`}
                  className="transition-colors hover:text-champagne"
                >
                  {t.common.email}
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/luciajesymusicschool/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-champagne"
                >
                  {t.common.instagram}
                </a>
              </li>
              <li className="text-[#8f7d68]">{t.common.homeVisitCities}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-paper">
              {t.footer.hours}
            </h4>
            <p className="mt-6 leading-relaxed">{t.footer.hoursText}</p>
            <h4 className="mt-8 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-paper">
              {t.footer.language}
            </h4>
            <div className="mt-4">
              <LocaleSwitcher locale={locale} />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-[1220px] flex-col gap-2 px-5 py-6 text-sm text-[#8f7d68] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {t.meta.siteName}. {t.footer.rights}
          </p>
          <p>Online &amp; Home-Visit Music School · {t.common.homeVisitCities}</p>
        </div>
      </div>
    </footer>
  );
}