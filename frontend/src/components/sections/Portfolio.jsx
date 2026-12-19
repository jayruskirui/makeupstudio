import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SmartImage from "../ui/SmartImage";
import { portfolio, portfolioFilters } from "../../data/portfolio";
import { site } from "../../data/site";

function Half({ src, alt, label }) {
  return <div className="relative h-full"><SmartImage src={src} alt={alt} className="h-full w-full" /><span className="absolute bottom-2 left-2 rounded-full bg-plum/70 px-2.5 py-1 text-[9px] uppercase tracking-widest text-white">{label}</span></div>;
}

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? portfolio : portfolio.filter((p) => p.category === active);
  return (
    <section id="gallery" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Portfolio" title="Real clients." accent="Real skin." />
          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {portfolioFilters.map((filter) => <button key={filter} onClick={() => setActive(filter)} className={`rounded-full border px-4 py-2 text-xs transition-colors duration-300 ${active === filter ? "border-plum bg-plum text-white" : "border-blush-deep text-ink hover:border-plum"}`}>{filter}</button>)}
          </Reveal>
        </div>
        <Reveal className="mt-12">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((item) => (
                <motion.figure key={item.id} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4 }} className="group">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl bg-blush">
                    {item.before ? <div className="grid h-full grid-cols-2"><Half src={item.before} alt={`${item.caption} before`} label="Before" /><Half src={item.after} alt={`${item.caption} after`} label="After" /></div> : <SmartImage src={item.src} alt={item.caption} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />}
                  </div>
                  <figcaption className="mt-3 text-xs text-muted">{item.caption}</figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </div>
        </Reveal>
        <p className="mt-10 text-xs text-muted">See more on <a href={site.instagram.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">Instagram</a>. Client photos are shared with permission.</p>
      </div>
    </section>
  );
}
