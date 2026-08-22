import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import Reveal from "@/components/Reveal";
import PageIntro from "@/components/PageIntro";
import FAQAccordion from "@/components/FAQAccordion";
import ButtonLink from "@/components/ButtonLink";
import { WhatsAppIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.pages.faq.title,
    description: t.pages.faq.description,
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <>
      <PageIntro
        eyebrow={t.faq.eyebrow}
        title={t.faq.title}
        accent={t.faq.accent}
        lede={t.faq.lede}
      />

      <section className="pb-8">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <Reveal>
            <FAQAccordion items={t.faq.items} />
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[820px] px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-lg text-muted">{t.faq.lede}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink
                href={t.nav.whatsappHref}
                external
                icon={<WhatsAppIcon />}
              >
                {t.cta.secondary}
              </ButtonLink>
              <ButtonLink
                href={`mailto:${t.common.email}`}
                variant="outline"
              >
                {t.common.email}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}