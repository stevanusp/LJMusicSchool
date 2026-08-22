import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import Reveal from "@/components/Reveal";
import PageIntro from "@/components/PageIntro";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.pages.programs.title,
    description: t.pages.programs.description,
  };
}

export default async function ProgramsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <>
      <PageIntro
        eyebrow={t.programs.eyebrow}
        title={t.programs.title}
        accent={t.programs.accent}
        lede={t.programs.lede}
      />

      <section className="pb-8 sm:pb-12">
        <div className="mx-auto flex max-w-[1220px] flex-col gap-6 px-5 sm:px-8">
          {t.programs.items.map((p, i) => (
            <Reveal key={p.slug}>
              <article className="grid overflow-hidden rounded-[2rem] border border-line bg-white lg:grid-cols-2">
                <div
                  className={`relative h-64 lg:h-auto ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={`/images/${p.image}`}
                    alt={p.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div
                  className={`p-8 sm:p-10 ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="font-display text-sm font-semibold text-terra">
                    0{i + 1}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
                    {p.name}
                  </h2>
                  <p className="mt-1.5 font-medium text-bronze">{p.tagline}</p>
                  <p className="mt-4 leading-relaxed text-muted">{p.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3 text-[0.95rem] font-medium text-ink/80"
                      >
                        <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-terra" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[2rem] bg-cream p-8 sm:p-12">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                {t.programs.includedTitle}
              </h2>
              <ul className="mt-8 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
                {t.programs.included.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-3 font-medium text-ink/80"
                  >
                    <span className="text-bronze">♪</span>
                    {inc}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  );
}