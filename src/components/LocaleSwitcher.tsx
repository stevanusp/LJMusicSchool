"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales } from "@/lib/i18n";

export default function LocaleSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (next: string) => {
    const segments = pathname.split("/").filter(Boolean);
    segments[0] = next;
    router.push("/" + segments.join("/"));
  };

  return (
    <div className="flex items-center rounded-full border border-ink/10 bg-ink/5 p-0.5">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            onClick={() => switchTo(l)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-widest transition-colors ${
              active ? "bg-ink text-paper" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}