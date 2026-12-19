import Reveal from "../ui/Reveal";
import { site } from "../../data/site";

export default function Stats() {
  return (
    <div className="bg-blush">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 text-center lg:grid-cols-4 lg:px-10">
        {site.stats.map((stat, i) => <Reveal key={stat} delay={i * 0.1} y={16}><p className="text-[11px] uppercase tracking-[0.2em] text-muted">{stat}</p></Reveal>)}
      </div>
    </div>
  );
}
