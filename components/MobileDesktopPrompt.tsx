import DecoMyHeartCover from "@/components/DecoMyHeartCover";
import SodamCover from "@/components/SodamCover";
import { WORKS, workHref } from "@/lib/works";
import Image from "next/image";
import Link from "next/link";

/** A lightweight portfolio for phones, without the desktop canvas loops. */
export default function MobileDesktopPrompt() {
  return (
    <main className="min-h-dvh bg-[#111110] px-6 text-[#f4f1ea]">
      <header className="flex items-center justify-between border-b border-white/20 py-6">
        <Link href="/" className="text-3xl font-semibold tracking-[-0.05em]">Journey</Link>
        <a href="mailto:daniel@startjourney.today" className="text-sm">Let’s talk ↗</a>
      </header>
      <section className="pb-12 pt-16">
        <p className="text-xs uppercase tracking-[0.16em] text-white/60">Independent product studio</p>
        <h1 className="mt-6 text-[clamp(42px,12vw,72px)] leading-[1.04] font-medium tracking-[-0.05em]">Thoughtfully made.<br />Built for real life.</h1>
        <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/65">We’re a two-person studio designing and building digital products, from first sketch to final ship.</p>
      </section>
      <section aria-labelledby="mobile-work-title" className="pb-14">
        <div className="mb-6 flex items-center justify-between border-t border-white/20 pt-6"><h2 id="mobile-work-title" className="text-sm">Selected work</h2><span className="text-xs text-white/50">01 — 0{WORKS.length}</span></div>
        <div className="grid gap-9">{WORKS.map((work) => (
          <Link href={workHref(work.id)} key={work.id} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">{work.id === "sodam" ? <SodamCover /> : work.id === "deco-my-heart" ? <DecoMyHeartCover /> : <Image src={work.previewImage} alt="" fill sizes="100vw" className="object-cover" />}</div>
            <div className="mt-4 flex items-center justify-between"><h3 className="text-2xl tracking-tight">{work.title}</h3><span aria-hidden="true">↗</span></div><p className="mt-1 text-sm text-white/60">{work.subtitle}</p>
          </Link>
        ))}</div>
      </section>
      <section id="studio" className="border-t border-white/20 py-12"><h2 className="text-3xl tracking-tight">Small studio. Full journey.</h2><p className="mt-4 text-base leading-relaxed text-white/65">Strategy, design, and development, brought together with care.</p><a href="mailto:daniel@startjourney.today" className="mt-6 inline-block border-b border-white/60 pb-1">daniel@startjourney.today ↗</a></section>
    </main>
  );
}
