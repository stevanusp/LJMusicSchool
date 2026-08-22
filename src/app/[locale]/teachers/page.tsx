import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import Reveal from "@/components/Reveal";
import PageIntro from "@/components/PageIntro";
import TeacherCard from "@/components/TeacherCard";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.pages.teachers.title,
    description: t.pages.teachers.description,
  };
}

export default async function TeachersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getDictionary(locale);

  return (
    <>
      <PageIntro
        eyebrow={t.teachers.eyebrow}
        title={t.teachers.title}
        accent={t.teachers.accent}
        lede={t.teachers.lede}
      />

      <section className="pb-8">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {t.teachers.items.map((tc, i) => (
              <Reveal key={tc.name} delay={(i % 4) * 70}>
                <TeacherCard teacher={tc} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  );
}