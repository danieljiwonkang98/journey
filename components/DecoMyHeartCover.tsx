import Image from "next/image";

type DecoMyHeartCoverProps = {
  /** Wide matches the What We Make grid. Portrait matches the home carousel. */
  layout?: "portrait" | "wide";
};

export default function DecoMyHeartCover({ layout = "portrait" }: DecoMyHeartCoverProps) {
  const wide = layout === "wide";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#FBC6DA]" aria-hidden="true">
      <Image
        src={
          wide
            ? "/images/works/deco-my-heart/deco-my-heart-card-wide.webp"
            : "/images/works/deco-my-heart/deco-my-heart-card.webp"
        }
        alt=""
        fill
        sizes={wide ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 1920px) 36vw, 700px"}
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}
