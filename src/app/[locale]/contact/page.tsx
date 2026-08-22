import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import Reveal from "@/components/Reveal";
import PageIntro from "@/components/PageIntro";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon, InstagramIcon, MailIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.pages.contact.title,
    description: t.pages.contact.description,
  };
}

const LINK_META: {
  href: (t: string) => string;
  icon: (cls: string) => React.ReactNode;
}[] = [
  {
    href: () => "https://wa.me/6281387222268",
    icon: (cls) => <WhatsAppIcon className={cls} />,
  },
  {
    href: () => "mailto:LJ.musicschool@gmail.com",
    icon: (cls) => <MailIcon className={cls} />,
  },
  {
    href: () => "https://www.instagram.com/luciajesymusicschool/",
    icon: (cls) => <InstagramIcon className={cls} />,
  },
  { href: () => "", icon: () => <span className="size-4" /> },
];

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const subjectPlaceholder =
    t.lang === "en" ? "e.g. Piano, Vocal, Guitar…" : "mis. Piano, Vokal, Gitar…";

  return (
    <>
      <PageIntro
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        accent={t.contact.accent}
        lede={t.contact.lede}
      />

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-[1220px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal>
            <ContactForm
              labels={t.contact.form}
              whatsappHref={t.nav.whatsappHref}
              subjectPlaceholder={subjectPlaceholder}
            />
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-xl font-semibold text-ink">
                {t.contact.infoTitle}
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <ul className="mt-6 space-y-3">
                {t.contact.links.map((l, i) => {
                  const meta = LINK_META[i] ?? LINK_META[3];
                  const content = (
                    <>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-terra">
                        {meta.icon("size-4")}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">
                          {l.label}
                        </span>
                        <span className="block truncate font-semibold text-ink">
                          {l.value}
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <li key={l.label}>
                      {meta.href("") ? (
                        <a
                          href={meta.href("")}
                          target={l.label === "Email" || l.label === "Home visit" ? undefined : "_blank"}
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-terra/40"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4">
                          {content}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}