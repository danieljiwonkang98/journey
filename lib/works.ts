export type Work = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  previewImage: string;
  tags: readonly string[];
};

export function workHref(id: string) {
  return `/works/${id}`;
}

/** Kept in the repo, but not listed or published until ready. */
export const HIDDEN_WORK_IDS = new Set<string>(["deco-my-heart"]);

const ALL_WORKS = [
  {
    id: "sodam",
    title: "소담 · Sodam",
    subtitle: "Clarity for every care journey",
    image: "/images/works/sodam/sodam-card-v3.webp",
    previewImage: "/images/works/sodam/sodam-card-v3.webp",
    tags: ["Healthcare", "Product Design", "Mobile App"],
  },
  {
    id: "deco-my-heart",
    title: "Deco My Heart",
    subtitle: "Decorated by the people you love",
    image: "/images/works/deco-my-heart/deco-my-heart-card.webp",
    previewImage: "/images/works/deco-my-heart/deco-my-heart-card-wide.webp",
    tags: ["Valentine's", "Product Design", "Social"],
  },
  {
    id: "hype",
    title: "Hype",
    subtitle: "Community",
    image: "/images/card_preview/hype_card.png",
    previewImage: "/images/works/what_we_make_previews/hype_preview.png",
    tags: ["UX Design", "Microinteraction", "Flutter Development"],
  },
  {
    id: "kindletters",
    title: "Kindletters",
    subtitle: "Community",
    image: "/images/card_preview/kindletters_card.png",
    previewImage: "/images/works/what_we_make_previews/kindletters_preview.png",
    tags: ["UX Design", "Emotional UI", "Community"],
  },
  {
    id: "razorcode",
    title: "RazorCode",
    subtitle: "Developer Tools",
    image: "/images/card_preview/RazorCode_card.png",
    previewImage: "/images/works/what_we_make_previews/razorcode_preview.png",
    tags: ["AI Tool", "Developer Experience", "Productivity"],
  },
  {
    id: "interviewshield",
    title: "InterviewShield",
    subtitle: "Security",
    image: "/images/card_preview/interviewshield_card.png",
    previewImage:
      "/images/works/what_we_make_previews/interviewshield_preview.png",
    tags: ["Desktop App", "AI", "Security UX"],
  },
  {
    id: "mirai",
    title: "Mirai",
    subtitle: "Habits",
    image: "/images/card_preview/mirai_card.png",
    previewImage: "/images/works/what_we_make_previews/mirai_preview.png",
    tags: ["UX Design", "Habit Design", "Product Design"],
  },
] as const;

export const WORKS: readonly Work[] = ALL_WORKS.filter(
  (work) => !HIDDEN_WORK_IDS.has(work.id),
);
