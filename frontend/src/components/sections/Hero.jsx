import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Button from "../ui/Button";
import SmartImage from "../ui/SmartImage";
import Reveal from "../ui/Reveal";
import { images } from "../../data/images";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };

export default function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden bg-cocoa text-white">
      <motion.div style={reduceMotion ? undefined : { y: imageY }} className="absolute inset-0">
        <Reveal delay={0} className="absolute inset-y-0 right-0 h-full w-full lg:w-[78%]">
          <SmartImage
            eager
            src={images.hero}
            alt="Client with soft glam makeup"
            className="h-full w-full object-[65%_center]"
          />
        </Reveal>
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#2b1a20_0%,rgba(43,26,32,0.98)_24%,rgba(43,26,32,0.78)_43%,rgba(43,26,32,0.35)_65%,rgba(43,26,32,0.08)_86%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_48%,rgba(192,80,122,0.12),transparent_46%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-16 pt-32 lg:px-10">
        <Reveal delay={0} className="max-w-3xl">
          <motion.div
            style={reduceMotion ? undefined : { y: textY, opacity: textOpacity }}
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.p variants={item} className="text-2xl font-light tracking-wide sm:text-3xl">Welcome to MITCH</motion.p>
            <motion.h1 variants={item} className="mt-4 text-5xl font-bold leading-[0.95] sm:text-7xl xl:text-8xl">Mitch Makeup Studio</motion.h1>
            <motion.p variants={item} className="mt-8 max-w-xl leading-relaxed text-white/90">Bridal, soft glam and full glam, built around your features, your skin and the moment you are dressing for. Makeup that lasts all day.</motion.p>
            <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
              <Button href="#booking">Book an appointment</Button>
              <Button href="#gallery" variant="outline">Explore our work</Button>
            </motion.div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
