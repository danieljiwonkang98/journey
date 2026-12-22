import Image from "next/image";

type SodamCoverProps = {
  /** Wide matches the What We Make grid. Portrait matches the home carousel. */
  layout?: "portrait" | "wide";
};

export default function SodamCover({ layout = "portrait" }: SodamCoverProps) {
  const wide = layout === "wide";

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#FFE9D9]" aria-hidden="true">
      <Image
        src={
          wide
            ? "/images/works/sodam/sodam-card-wide.webp"
            : "/images/works/sodam/sodam-card-v3.webp"
        }
        alt=""
        fill
        sizes={wide ? "50vw" : "(max-width: 1920px) 36vw, 700px"}
        className={`object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] ${
          // Below desktop: drop the art so the logo clears the card's tags. The
          // backdrop is the art's own flat colour, so no seam shows.
          wide ? "" : "max-lg:translate-y-[23%] max-lg:object-top"
        }`}
      />
    </div>
  );
}
