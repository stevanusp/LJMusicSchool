import type { Teacher } from "@/lib/types";

export default function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-gradient-to-b from-ink-2 via-ink to-ink transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_64px_-30px_rgba(23,19,16,0.6)]">
      <div className="relative aspect-[9/16] overflow-hidden">
        <img
          src={`/images/${teacher.image}`}
          alt={teacher.name}
          loading="lazy"
          className="h-full w-full object-cover object-[center_15%] transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-champagne">
          {teacher.name}
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-paper/50">
          {teacher.role}
        </p>
        {teacher.note ? (
          <p className="mt-2.5 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-bronze">
            {teacher.note}
          </p>
        ) : null}
      </div>
    </article>
  );
}