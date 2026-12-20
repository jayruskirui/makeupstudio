import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "../../data/site";
import useScrolled from "../../hooks/useScrolled";

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  return (
    <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-300 ${scrolled || open ? "bg-cocoa/95 py-3 shadow-lg backdrop-blur-md" : "bg-transparent py-6"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#home" className="font-serif text-2xl text-white">MITCH MAKEUP <span className="text-blush">STUDIO</span></a>
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => <li key={link.href}><a href={link.href} className="group relative text-[11px] font-medium uppercase tracking-[0.18em] text-white/90 transition-colors hover:text-white">{link.label}<span className="absolute -bottom-1 left-0 h-px w-0 bg-rose transition-all duration-300 group-hover:w-full" /></a></li>)}
        </ul>
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="text-2xl text-white lg:hidden">{open ? <FiX /> : <FiMenu />}</button>
      </nav>
      <AnimatePresence>{open && (
        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-6 lg:hidden">
          {navLinks.map((link) => <li key={link.href}><a href={link.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-xs uppercase tracking-[0.2em] text-white">{link.label}</a></li>)}
        </motion.ul>
      )}</AnimatePresence>
    </motion.header>
  );
}
