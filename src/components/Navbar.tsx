"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localize } from "@/lib/i18n";
import type { NavLink } from "@/lib/types";
import Logo from "./Logo";
import LocaleSwitcher from "./LocaleSwitcher";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={`absolute left-0 top-0 block h-[2px] w-full rounded-full bg-ink transition-all duration-300 ${
          open ? "top-1.5 rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-1.5 block h-[2px] w-full rounded-full bg-ink transition-all duration-300 ${
          open ? "opacity-0" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-3 block h-[2px] w-full rounded-full bg-ink transition-all duration-300 ${
          open ? "top-1.5 -rotate-45" : ""
        }`}
      />
    </span>
  );
}

type NavbarProps = {
  locale: string;
  links: NavLink[];
  cta: string;
  trialHref: string;
};

export default function Navbar(props: NavbarProps) {
  const pathname = usePathname();

  return <NavbarForPath key={pathname} pathname={pathname} {...props} />;
}

function NavbarForPath({
  locale,
  links,
  cta,
  trialHref,
  pathname,
}: NavbarProps & { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1220px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo locale={locale} />

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => {
            const href = localize(locale, l.href);
            const active = pathname === href;
            return (
              <Link
                key={l.href}
                href={href}
                className={`relative text-[0.95rem] font-semibold transition-colors ${
                  active ? "text-terra" : "text-ink/70 hover:text-ink"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-terra transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher locale={locale} />
          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center rounded-full bg-terra px-5 py-2.5 text-sm font-bold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-terra-deep md:inline-flex"
          >
            {cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-ink/10 bg-paper/60 lg:hidden"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-line bg-paper px-5 pb-8 pt-4 lg:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={localize(locale, l.href)}
                className="border-b border-line py-4 text-lg font-semibold text-ink"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={trialHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-terra px-6 py-3.5 text-base font-bold text-paper"
            >
              {cta}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}