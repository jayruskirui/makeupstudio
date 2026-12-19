import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SmartImage from "../ui/SmartImage";
import { images } from "../../data/images";
import { site } from "../../data/site";

export default function Studio() {
  return (
    <section id="studio" className="bg-blush py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading eyebrow="The studio" title="A quiet room," accent="flattering light." />
        <Reveal delay={0.1}><p className="mt-6 max-w-md text-sm leading-relaxed text-muted">Soft daylight, a comfortable chair and no rush. Bring a friend, bring your dress, bring a playlist.</p></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {images.studio.map((src, i) => <Reveal key={src} delay={i * 0.12}><div className="group overflow-hidden rounded-xl"><SmartImage src={src} alt="Éclat studio interior" className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-105" /></div></Reveal>)}
        </div>
        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          <Reveal><h3 className="font-serif text-2xl">Find us</h3><address className="mt-4 space-y-1 text-sm not-italic text-muted">{site.address.map((line) => <p key={line}>{line}</p>)}</address></Reveal>
          <Reveal delay={0.1}><h3 className="font-serif text-2xl">Working hours</h3><dl className="mt-4 space-y-2 text-sm text-muted">{site.hours.map((h) => <div key={h.day} className="flex justify-between gap-6 border-b border-blush-deep pb-2"><dt>{h.day}</dt><dd>{h.time}</dd></div>)}</dl></Reveal>
        </div>
      </div>
    </section>
  );
}
