import Link from "next/link";
import { localize } from "@/lib/i18n";

export default function Logo({
  locale,
  onDark = false,
}: {
  locale: string;
  onDark?: boolean;
}) {
  return (
    <Link
      href={localize(locale, "/")}
      className="group inline-flex items-center gap-2.5"
      aria-label="Lucia Jesy Music School"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-terra font-display text-[0.95rem] font-semibold leading-none text-paper transition-transform duration-300 group-hover:-rotate-6">
        LJ
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-[1.02rem] font-semibold tracking-tight transition-colors ${
            onDark ? "text-paper" : "text-ink"
          }`}
        >
          Lucia Jesy
        </span>
        <span
          className={`block text-[8px] font-extrabold uppercase tracking-[0.3em] ${
            onDark ? "text-gold" : "text-muted"
          }`}
        >
          Music School
        </span>
      </span>
    </Link>
  );
}