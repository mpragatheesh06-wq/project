import type { Metadata } from "next";
import Link from "next/link";
import { LoomImage } from "@/components/loom-image";
import { getContentGroup } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the Kodumbu Weavers Cooperative Society and the families behind its handloom cloth.",
};

export default async function AboutPage() {
  const about = await getContentGroup("about");
  const stats = [
    [about.statOneValue, about.statOneLabel],
    [about.statTwoValue, about.statTwoLabel],
    [about.statThreeValue, about.statThreeLabel],
  ];

  return (
    <>
      <section className="mx-auto max-w-[1180px] px-5 pt-16 pb-14 sm:px-8">
        <p className="text-sm font-medium text-deep">{about.aboutEyebrow}</p>
        <h1 className="editorial-title font-display mt-4 max-w-4xl text-5xl font-semibold sm:text-6xl">
          {about.aboutTitle}
        </h1>
        <p className="prose-limited mt-6 text-xl leading-8 text-muted">{about.aboutLead}</p>
      </section>

      <section className="mx-auto grid max-w-[1180px] gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-blush/40">
          <LoomImage src="/images/cooperative.svg" alt="Members of the Kodumbu weaving cooperative" sizes="(max-width: 1024px) 100vw, 45vw" />
        </div>
        <div className="space-y-12">
          <div>
            <h2 className="font-display text-3xl font-semibold">{about.aboutStoryTitle}</h2>
            <p className="prose-limited mt-4 leading-8 text-muted whitespace-pre-line">{about.aboutStory}</p>
          </div>
          <div className="rounded-3xl border border-line bg-lilac/40 p-8">
            <h2 className="font-display text-3xl font-semibold">{about.aboutMissionTitle}</h2>
            <p className="mt-4 leading-8 text-muted whitespace-pre-line">{about.aboutMission}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sage/35">
        <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
          <h2 className="font-display text-3xl font-semibold">{about.aboutStatsTitle}</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {stats.map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-5xl font-semibold text-deep">{value}</p>
                <p className="mt-2 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-deep px-8 py-10 text-white">
          <div>
            <h2 className="font-display text-3xl font-semibold">Have questions or orders?</h2>
            <p className="mt-2 text-white/75">Talk to the society about availability, bulk orders, or visiting the looms.</p>
          </div>
          <Link href="/contact" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-deep">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
