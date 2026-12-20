import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import { BrandMark } from './ui/BrandMark';
import { VF_EASE } from '../lib/motion';

interface NavbarProps {
  onOpenDemo: () => void;
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#000000]/92 backdrop-blur-md border-b border-[#25252B]'
            : 'bg-[#000000]/65 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[#FEFDF5] whitespace-nowrap shrink-0 group focus-visible:rounded-sm"
            aria-label="VoiceFlow AI home"
          >
            <BrandMark className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display-vf text-[24px] font-bold tracking-[0.01em] uppercase">
              VoiceFlow AI
            </span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-[14px] font-medium text-[#A7A7A9] hover:text-[#FEFDF5] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#00E3AA] after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDemo}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-[#000000] bg-[#00E3AA] hover:bg-[#FEFDF5] transition-colors duration-150 rounded-[4px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a Demo
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#FEFDF5] border border-[#3D3D46] rounded-[4px] hover:border-[#00E3AA] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-width navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: VF_EASE }}
            className="fixed inset-x-0 top-[72px] z-40 bg-[#000000] border-b border-[#3D3D46] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="px-5 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-[22px] font-display-vf font-bold uppercase text-[#FEFDF5] border-b border-[#222227] hover:text-[#00E3AA] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="mt-5 w-full py-3.5 px-5 text-[15px] font-semibold text-[#000000] bg-[#00E3AA] rounded-[4px] hover:bg-[#FEFDF5] transition-colors cursor-pointer"
              >
                Book a Demo
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
