import { getDictionary, localize } from "@/lib/i18n";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";
import ProgramCard from "@/components/ProgramCard";
import TeacherCard from "@/components/TeacherCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import { WhatsAppIcon, ArrowUpRight } from "@/components/icons";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const featured = t.teachers.items.filter((x) => x.featured);
  const aboutCta = t.lang === "en" ? "Our story" : "Cerita kami";

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-terra/5 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-1/2 size-[420px] rounded-full bg-gold/10 blur-3xl" />

        <div className="mx-auto grid w-full max-w-[1220px] items-center gap-14 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-40">
          <div>
            <Reveal>
              <p className="eyebrow">{t.hero.eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display-h1 mt-5 text-ink">
                {t.hero.title}{" "}
                <span className="accent">{t.hero.accent}</span> {t.hero.tail}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                {t.hero.subtitle}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href={t.nav.trialHref} external>
                  {t.hero.ctaPrimary}
                </ButtonLink>
                <ButtonLink
                  href={t.nav.whatsappHref}
                  external
                  variant="outline"
                  icon={<WhatsAppIcon />}
                >
                  {t.hero.ctaSecondary}
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
                {t.hero.stats.map((s) => (
                  <div key={s.label}>
                    <dd className="font-display text-3xl font-semibold text-ink">
                      {s.value}
                    </dd>
                    <dd className="mt-1 max-w-[9rem] text-xs font-bold uppercase leading-tight tracking-[0.12em] text-muted">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="relative mx-auto w-full max-w-[440px]">
              <div
                className="absolute -inset-3 rounded-[2.5rem] border border-line"
                aria-hidden
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-2">
                <img
                  src="/images/hero-jesy.png"
                  alt={t.hero.captionName}
                  className="h-full w-full object-cover object-[center_22%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
              </div>

              <div className="absolute -left-6 top-12 hidden items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_24px_48px_-24px_rgba(23,19,16,0.35)] sm:flex">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-green-500" />
                </span>
                <span className="whitespace-nowrap text-sm font-bold text-ink">
                  {t.hero.badge1}
                </span>
              </div>

              <div className="absolute -right-5 bottom-24 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_24px_48px_-24px_rgba(23,19,16,0.35)] sm:block">
                <span className="whitespace-nowrap text-sm font-bold text-ink">
                  {t.hero.badge2}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-semibold">
                    {t.hero.captionName}
                  </p>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    {t.hero.captionRole}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="overflow-hidden border-y border-paper/10 bg-ink py-5">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center">
              {t.marquee.map((m) => (
                <span key={`${k}-${m}`} className="flex items-center">
                  <span className="whitespace-nowrap px-7 font-display text-xl italic text-champagne">
                    {m}
                  </span>
                  <span className="text-terra">♪</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ TRUST ============ */}
      <section className="py-16">
        <div className="mx-auto max-w-[1220px] px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-muted">
              {t.trust.title}
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-ink/70">
              {t.trust.line}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ PROGRAMS ============ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t.programs.eyebrow}
              title={t.programs.title}
              accent={t.programs.accent}
              lede={t.programs.lede}
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.programs.items.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 70}>
                <ProgramCard program={p} locale={locale} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-12 text-center">
              <ButtonLink href={localize(locale, "/programs")} variant="ink">
                {t.programs.cta}
                <ArrowUpRight className="size-4" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FOUNDER ============ */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1220px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative mx-auto max-w-[440px]">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-sand" aria-hidden />
              <div className="relative aspect-square overflow-hidden rounded-[2rem]">
                <img
                  src="/images/founder-jesy.png"
                  alt={t.about.founderName}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">{t.about.eyebrow}</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-h2 mt-4">
                {t.about.title} <span className="accent">{t.about.accent}</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                {t.about.lede}
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-7 font-display text-2xl font-semibold text-ink">
                {t.about.founderName}
              </p>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-terra">
                {t.about.founderRole}
              </p>
              <p className="mt-4 max-w-lg leading-relaxed text-muted">
                {t.about.founderBio[0]}
              </p>
            </Reveal>
            <Reveal delay={280}>
              <dl className="mt-8 flex gap-10">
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
            <Reveal delay={340}>
              <div className="mt-10">
                <ButtonLink href={localize(locale, "/about")} variant="ink">
                  {aboutCta}
                  <ArrowUpRight className="size-4" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ TEACHERS ============ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                eyebrow={t.teachers.eyebrow}
                title={t.teachers.title}
                accent={t.teachers.accent}
                lede={t.teachers.lede}
              />
            </Reveal>
            <Reveal>
              <div className="mb-12 sm:mb-16">
                <ButtonLink
                  href={localize(locale, "/teachers")}
                  variant="outline"
                >
                  {t.common.viewAll}
                  <ArrowUpRight className="size-4" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featured.map((tc, i) => (
              <Reveal key={tc.name} delay={i * 80}>
                <TeacherCard teacher={tc} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t.how.eyebrow}
              title={t.how.title}
              accent={t.how.accent}
              center
            />
          </Reveal>
          <ol className="grid gap-6 md:grid-cols-3">
            {t.how.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <li className="h-full rounded-3xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-30px_rgba(23,19,16,0.35)]">
                  <span className="font-display text-5xl font-semibold text-terra/20">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t.testimonials.eyebrow}
              title={t.testimonials.title}
              accent={t.testimonials.accent}
              lede={t.testimonials.lede}
              center
              onDark
            />
          </Reveal>
          <Reveal>
            <TestimonialSlider items={t.testimonials.items} />
          </Reveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-terra-deep via-terra to-terra px-8 py-16 text-center sm:px-16 sm:py-20">
              <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-gold/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-champagne/15 blur-3xl" />
              <h2 className="display-h2 mx-auto max-w-3xl text-paper">
                {t.cta.title} <span className="italic text-gold">{t.cta.accent}</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-paper/80">
                {t.cta.sub}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <ButtonLink href={t.nav.trialHref} external variant="gold">
                  {t.cta.primary}
                </ButtonLink>
                <ButtonLink
                  href={t.nav.whatsappHref}
                  external
                  variant="ghostDark"
                  icon={<WhatsAppIcon />}
                >
                  {t.cta.secondary}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}