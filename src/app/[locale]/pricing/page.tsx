import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import Reveal from "@/components/Reveal";
import PageIntro from "@/components/PageIntro";
import Pricing from "@/components/Pricing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.pages.pricing.title,
    description: t.pages.pricing.description,
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const choose = t.lang === "en" ? "Choose plan" : "Pilih paket";
  const popular = t.lang === "en" ? "Most chosen" : "Paling diminati";

  return (
    <>
      <PageIntro
        eyebrow={t.pricing.eyebrow}
        title={t.pricing.title}
        accent={t.pricing.accent}
        lede={t.pricing.lede}
      />
      <section className="pb-8">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <Reveal>
            <Pricing
              pricing={t.pricing}
              choose={choose}
              popular={popular}
              trialHref={t.nav.trialHref}
              defaultTab={t.lang === "id" ? "idr" : "intl"}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}