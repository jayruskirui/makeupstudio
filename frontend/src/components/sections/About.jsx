import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SmartImage from "../ui/SmartImage";
import { images } from "../../data/images";

export default function About() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal x={-30} y={0}>
          <div ref={ref} className="mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl bg-blush-deep">
            <motion.div style={reduceMotion ? { scale: 1.05 } : { y, scale: 1.15 }} className="h-full w-full"><SmartImage src={images.about} alt="Makeup artist at work" className="h-full w-full" /></motion.div>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="About the studio" title="Makeup should feel like you," accent="only more so." />
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <p>Éclat began with one chair and one belief: a good makeup look disappears into the person wearing it. Founded by [ARTIST NAME], the studio has grown from word of mouth, one bride, one birthday and one graduation at a time.</p>
              <p>[ARTIST NAME] trained in [TRAINING / CERTIFICATIONS] and has [X] years of experience across bridal, editorial and everyday glam. Skin prep comes first, products are chosen for your skin type and tone, and the finish is built to survive photos, tears and dancing.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 grid gap-6 border-t border-blush-deep pt-6 sm:grid-cols-2">
              <div><h3 className="font-serif text-xl">Our mission</h3><p className="mt-2 text-sm text-muted">To make every client leave feeling like the most confident version of herself.</p></div>
              <div><h3 className="font-serif text-xl">Beauty philosophy</h3><p className="mt-2 text-sm text-muted">Enhance, never mask. Healthy skin, true shades and finishes that last.</p></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
