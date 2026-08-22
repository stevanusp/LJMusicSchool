export default function PageIntro({
  eyebrow,
  title,
  accent,
  lede,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: string;
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44">
      <div className="pointer-events-none absolute -right-40 -top-24 size-[460px] rounded-full bg-terra/5 blur-3xl" />
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-h1 mt-5 max-w-3xl text-ink">
          {title}
          {accent ? <> <span className="accent">{accent}</span></> : null}
        </h1>
        {lede ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {lede}
          </p>
        ) : null}
      </div>
    </section>
  );
}