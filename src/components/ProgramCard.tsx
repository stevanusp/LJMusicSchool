import Link from "next/link";
import { localize } from "@/lib/i18n";
import type { Program } from "@/lib/types";
import { ArrowUpRight } from "./icons";

export default function ProgramCard({
  program,
  locale,
}: {
  program: Program;
  locale: string;
}) {
  return (
    <Link
      href={localize(locale, "/programs")}
      className="group block overflow-hidden rounded-3xl border border-line bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-34px_rgba(23,19,16,0.45)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={`/images/${program.image}`}
          alt={program.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
          <div>
            <h3 className="font-display text-2xl font-semibold text-paper">
              {program.name}
            </h3>
            <p className="mt-1 text-sm text-paper/70">{program.tagline}</p>
          </div>
          <span className="grid size-10 shrink-0 translate-y-2 place-items-center rounded-full bg-paper text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}