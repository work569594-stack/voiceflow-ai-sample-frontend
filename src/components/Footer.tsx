import { NAV_LINKS } from '../data/siteData';
import { BrandMark } from './ui/BrandMark';

interface FooterProps {
  onOpenDemo: () => void;
}

export function Footer({ onOpenDemo }: FooterProps) {
  return (
    <footer className="bg-[#000000] text-[#A7A7A9] border-t border-[#25252B] pt-16 pb-12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#222227]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[#FEFDF5]"
            >
              <BrandMark className="w-5 h-5" />
              <span className="font-display-vf font-bold text-[24px] uppercase tracking-[0.01em]">
                VoiceFlow AI
              </span>
            </a>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A7A7A9] max-w-[38ch]">
              An AI-powered virtual receptionist platform for managing incoming customer
              conversations with clarity and care.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-vf text-[12px] text-[#FEFDF5] mb-4">Navigation</p>
            <ul className="space-y-2.5 text-[14px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#00E3AA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-vf text-[12px] text-[#FEFDF5] mb-4">Contact</p>
            <p className="text-[14px] leading-relaxed text-[#A7A7A9]">
              Contact email placeholder: <span className="text-[#FEFDF5]">hello@your-domain.com</span>
            </p>
            <p className="mt-2 text-[13px] text-[#A7A7A9]">
              Replace with your official business email, phone line, and social links before launch.
            </p>
            <button
              type="button"
              onClick={onOpenDemo}
              className="mt-5 inline-flex items-center text-[14px] font-medium text-[#00E3AA] border-b border-[#00E3AA]/60 hover:text-[#FEFDF5] hover:border-[#FEFDF5] transition-colors cursor-pointer"
            >
              Request a walkthrough
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#A7A7A9]">
          <p>© {new Date().getFullYear()} VoiceFlow AI. All rights reserved.</p>
          <p className="font-mono-vf text-[12px]">
            Interactive conversations and workspace previews use sample data.
          </p>
        </div>
      </div>
    </footer>
  );
}
