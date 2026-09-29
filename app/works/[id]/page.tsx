import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import HeroNav from "@/components/HeroNav";
import WhatWeMakeCorner from "@/components/WhatWeMakeCorner";
import WorkDetailSection from "@/components/WorkDetailSection";
import { getWorkDetail, WORK_DETAILS } from "@/lib/workDetails";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type WorkDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return WORK_DETAILS.map((work) => ({ id: work.id }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const work = getWorkDetail(id);

  if (!work) {
    return { title: "Work — Journey" };
  }

  return {
    title: `${work.title} — Journey`,
    description: work.description,
    ...(id === "sodam" ? {
      alternates: { canonical: "https://startjourney.today/works/sodam" },
      openGraph: {
        title: "소담 · Sodam — Journey",
        description: work.description,
        url: "https://startjourney.today/works/sodam",
        images: [{ url: "https://startjourney.today/images/works/sodam/sodam-hero-v3.webp", alt: "Sodam brand and mobile app screens" }],
      },
    } : id === "deco-my-heart" ? {
      alternates: { canonical: "https://startjourney.today/works/deco-my-heart" },
      openGraph: {
        title: "Deco My Heart — Journey",
        description: work.description,
        url: "https://startjourney.today/works/deco-my-heart",
        images: [{ url: "https://startjourney.today/images/works/deco-my-heart/deco-my-heart-hero.webp", alt: "Deco My Heart plush heart" }],
      },
    } : {}),
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { id } = await params;
  const work = getWorkDetail(id);

  if (!work) {
    notFound();
  }

  return (
    <main className="work-detail relative bg-black">
      <HeroNav />
      <WhatWeMakeCorner headerId="work-detail-header" />
      <WorkDetailSection key={work.id} work={work} />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
