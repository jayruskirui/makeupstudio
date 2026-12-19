import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-plum text-cream/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs sm:flex-row lg:px-10">
        <span className="font-serif text-xl text-cream">Éclat <em className="text-blush">Studio</em></span>
        <p>© {new Date().getFullYear()} Éclat Makeup Studio. All rights reserved.</p>
        <a href="#home" className="flex items-center gap-2 transition-colors hover:text-white">Back to top <FiArrowUp /></a>
      </div>
    </footer>
  );
}
