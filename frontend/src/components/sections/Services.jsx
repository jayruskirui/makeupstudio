import { FiArrowRight } from "react-icons/fi";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { services } from "../../data/services";

export default function Services({ onBook }) {
  return (
    <section id="services" className="bg-plum py-24 text-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading light eyebrow="Services" title="A look for every" accent="occasion." />
        <div className="mt-14 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 0.08} className="group flex flex-col border-b border-r border-white/10 p-7 transition-colors duration-500 hover:bg-white/5">
              <div className="flex items-start justify-between gap-3"><h3 className="font-serif text-2xl leading-tight">{service.title}</h3><span className="shrink-0 text-[10px] uppercase tracking-widest text-blush/60">{service.price}</span></div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-cream/70">{service.description}</p>
              <button onClick={() => onBook(service.title)} className="mt-6 flex items-center gap-2 self-start text-[11px] uppercase tracking-[0.2em] text-cream transition-colors hover:text-rose">Book this look <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" /></button>
            </Reveal>
          ))}
          <div className="hidden border-b border-r border-white/10 bg-white/[0.03] sm:block" />
        </div>
      </div>
    </section>
  );
}
