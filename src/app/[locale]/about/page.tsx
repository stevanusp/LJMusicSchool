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
    title: t.pages.about.title,
    description: t.pages.about.description,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <>
      <PageIntro
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        accent={t.about.accent}
        lede={t.about.lede}
      />

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-[1220px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto max-w-[420px]">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-sand" aria-hidden />
              <div className="relative aspect-square overflow-hidden rounded-[2rem]">
                <img
                  src="/images/founder-jesy.png"
                  alt={t.about.founderName}
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">{t.about.founderEyebrow}</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-h2 mt-4 text-ink">
                {t.about.founderName}
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-terra">
                {t.about.founderRole}
              </p>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                {t.about.founderBio.map((b) => (
                  <p key={b.slice(0, 24)}>{b}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={180}>
              <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {t.about.credentials.map((c) => (
                  <div key={c.label}>
                    <dd className="font-display text-2xl font-semibold text-ink">
                      {c.value}
                    </dd>
                    <dt className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-muted">
                      {c.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 text-center sm:px-8">
          <Reveal>
            <p className="eyebrow on-dark">{t.about.missionTitle}</p>
          </Reveal>
          <Reveal delay={80}>
            <blockquote className="display-h2 mx-auto mt-6 max-w-4xl text-paper">
              “{t.about.missionBody}”
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <h2 className="display-h2 text-ink">{t.about.valuesTitle}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.about.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full rounded-3xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-30px_rgba(23,19,16,0.35)]">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {v.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  );
}