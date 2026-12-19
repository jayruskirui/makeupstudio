import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { site } from "../../data/site";

const links = [
  { icon: FiPhone, label: site.phone, href: `tel:${site.phone}` },
  { icon: FiMail, label: site.email, href: `mailto:${site.email}` },
  { icon: FaInstagram, label: `Instagram · ${site.instagram.label}`, href: site.instagram.url },
  { icon: FaTiktok, label: `TikTok · ${site.tiktok.label}`, href: site.tiktok.url },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <SectionHeading eyebrow="Contact" title="Let us" accent="talk." />
          <Reveal delay={0.1}><p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">Questions about a bridal party, a trial or a product? Message us and we will reply the same day.</p><Button variant="whatsapp" className="mt-6" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><FaWhatsapp className="text-base" /> Chat on WhatsApp</Button>
            <ul className="mt-8 space-y-4">{links.map(({ icon: Icon, label, href }) => <li key={label}><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-3 text-sm transition-colors hover:text-rose"><Icon className="text-base text-wine" /> {label}</a></li>)}</ul>
          </Reveal>
        </div>
        <Reveal delay={0.15} x={30} y={0}>
          {site.mapEmbed ? <iframe title="Éclat Makeup Studio location" src={site.mapEmbed} loading="lazy" className="h-full min-h-[320px] w-full rounded-xl border-0" /> : <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-xl bg-blush-deep/60 p-8 text-center"><FiMapPin className="text-2xl text-wine" /><p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">[Google Maps location]</p><p className="mt-2 max-w-[220px] text-xs text-muted">Paste your Google Maps embed link in data/site.js so clients can get directions in one tap.</p></div>}
        </Reveal>
      </div>
    </section>
  );
}
