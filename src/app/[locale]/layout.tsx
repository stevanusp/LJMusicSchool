import type { Metadata } from "next";
import { getDictionary, locales } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: { default: t.meta.title, template: `%s — ${t.meta.siteName}` },
    description: t.meta.description,
    icons: { icon: "/images/logo.png" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <html lang={locale}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink">
        <Navbar
          locale={locale}
          links={t.nav.links}
          cta={t.nav.cta}
          trialHref={t.nav.trialHref}
        />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} t={t} />
        <WhatsAppFloat href={t.nav.whatsappHref} />
      </body>
    </html>
  );
}