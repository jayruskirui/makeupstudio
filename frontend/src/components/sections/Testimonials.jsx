import { FaStar } from "react-icons/fa6";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { testimonials } from "../../data/testimonials";
import { site } from "../../data/site";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-blush py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><SectionHeading eyebrow="Kind words" title="Loved by our" accent="clients." /><Reveal delay={0.1}><p className="text-sm text-muted"><span className="font-serif text-3xl text-ink">{site.rating}</span> average from {site.reviewCount} reviews</p></Reveal></div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-xl bg-white p-7 transition-transform duration-500 hover:-translate-y-1">
                <div className="flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, s) => <FaStar key={s} />)}</div>
                <blockquote className="mt-5 flex-1 font-serif text-lg leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush font-serif text-lg text-wine">{t.name.replace(/[^a-z]/gi, "").charAt(0)}</span><span className="text-xs"><span className="block font-medium uppercase tracking-wider">{t.name}</span><span className="text-muted">{t.detail}</span></span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-xs text-muted">Add real client reviews, photos (with permission) and screenshots of Instagram messages here.</p>
      </div>
    </section>
  );
}
