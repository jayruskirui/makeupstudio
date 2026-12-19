import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, accent, light = false, className = "" }) {
  return (
    <Reveal className={className}>
      <p className={`text-[11px] uppercase tracking-[0.3em] ${light ? "text-blush/60" : "text-muted"}`}>{eyebrow}</p>
      <h2 className={`mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl ${light ? "text-cream" : "text-ink"}`}>{title} <em className="font-normal text-rose">{accent}</em></h2>
    </Reveal>
  );
}
