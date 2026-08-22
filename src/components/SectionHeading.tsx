export default function SectionHeading({
  eyebrow,
  title,
  accent,
  lede,
  center = false,
  onDark = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: string;
  center?: boolean;
  onDark?: boolean;
}) {
  return (
    <div className={`mb-12 sm:mb-16 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className={`eyebrow ${onDark ? "on-dark" : ""}`}>{eyebrow}</p>
      <h2
        className={`display-h2 mt-4 ${onDark ? "text-paper" : "text-ink"}`}
      >
        {title}
        {accent ? (
          <> <span className={onDark ? "italic text-gold" : "accent"}>{accent}</span></>
        ) : null}
      </h2>
      {lede ? (
        <p
          className={`mt-5 max-w-xl text-lg leading-relaxed ${
            onDark ? "text-paper/60" : "text-muted"
          } ${center ? "mx-auto" : ""}`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}