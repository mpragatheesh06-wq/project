import type { Metadata } from "next";
import Link from "next/link";
import { LoomImage } from "@/components/loom-image";
import { getContentGroup } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our craft",
  description: "Follow the handloom process at the Kodumbu Weavers Cooperative Society, from cotton selection to finished cloth.",
};

export default async function CraftPage() {
  const craft = await getContentGroup("craft");
  const steps = [
    [craft.stepOneTitle, craft.stepOneBody],
    [craft.stepTwoTitle, craft.stepTwoBody],
    [craft.stepThreeTitle, craft.stepThreeBody],
    [craft.stepFourTitle, craft.stepFourBody],
  ];

  return (
    <>
      <section className="mx-auto max-w-[1180px] px-5 pt-16 pb-14 sm:px-8">
        <p className="text-sm font-medium text-deep">{craft.craftPageEyebrow}</p>
        <h1 className="editorial-title font-display mt-4 text-5xl font-semibold sm:text-6xl">
          {craft.craftPageTitle}
        </h1>
        <p className="prose-limited mt-6 text-xl leading-8 text-muted">{craft.craftPageLead}</p>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-sage/40">
          <LoomImage src="/images/weaver-hands.svg" alt="A weaver guiding thread through a handloom" sizes="100vw" priority />
        </div>
      </section>

      <section className="border-y border-line bg-lilac/35">
        <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            {steps.map(([title, body], index) => (
              <div key={title} className="flex gap-5">
                <span className="font-display text-3xl font-semibold text-deep/70">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="font-display text-2xl font-semibold">{title}</h2>
                  <p className="mt-3 leading-7 text-muted">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
        <div className="grid gap-8 rounded-3xl border border-line bg-mist/40 p-8 sm:grid-cols-2 sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold">Meet the cooperative</h2>
            <p className="mt-3 leading-7 text-muted">
              The people behind the cloth are at the centre of the society. Learn how member families work together.
            </p>
          </div>
          <div className="flex gap-3 sm:justify-end">
            <Link href="/about" className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
              About the society
            </Link>
            <Link href="/gallery" className="rounded-full border border-line bg-white/70 px-5 py-3 text-sm font-semibold">
              See the gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
