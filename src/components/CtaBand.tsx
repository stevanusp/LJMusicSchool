import type { Dictionary } from "@/lib/types";
import ButtonLink from "./ButtonLink";
import { WhatsAppIcon } from "./icons";

export default function CtaBand({ t }: { t: Dictionary }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-terra-deep via-terra to-terra px-8 py-14 text-center sm:px-16 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-gold/20 blur-3xl" />
          <h2 className="display-h2 mx-auto max-w-2xl text-paper">
            {t.cta.title} <span className="italic text-gold">{t.cta.accent}</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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
      </div>
    </section>
  );
}