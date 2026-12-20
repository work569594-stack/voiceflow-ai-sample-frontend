import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { VF_EASE } from '../lib/motion';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  industry: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  industry: 'Hospitality',
  notes: '',
};

const STORAGE_KEY = 'voiceflow_demo_requests';

export function DemoModal({ open, onClose }: DemoModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      setSubmitted(false);
      setError(null);
    }, 250);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError(null);

    // Save locally for this preview so submissions are acknowledged cleanly
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const next = Array.isArray(existing) ? existing : [];
      next.push({ ...form, submittedAt: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }

    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#000000]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: VF_EASE }}
            className="relative w-full max-w-[540px] bg-[#101010] border border-[#3D3D46] text-[#FEFDF5] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#25252B]">
              <div>
                <p className="font-mono-vf text-[12px] text-[#00E3AA]">
                  VoiceFlow AI walkthrough
                </p>
                <h2
                  id="demo-modal-title"
                  className="mt-1 font-display-vf font-extrabold uppercase text-[34px] leading-none text-[#FEFDF5]"
                >
                  Book a Demo
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close demo request modal"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#3D3D46] text-[#A7A7A9] hover:text-[#FEFDF5] hover:border-[#00E3AA] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8">
                <div className="w-11 h-11 bg-[#00E3AA] text-[#000000] flex items-center justify-center mb-5">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display-vf font-bold text-[30px] text-[#FEFDF5]">
                  Demo request recorded.
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A7A7A9]">
                  Thank you for your interest in VoiceFlow AI. Because this site is a
                  frontend preview, your request has been stored locally rather than sent
                  to an external inbox.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 px-6 py-3 bg-[#00E3AA] text-[#000000] text-[14px] font-semibold hover:bg-[#FEFDF5] transition-colors cursor-pointer"
                >
                  Return to site
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="demo-name" className="block text-[12px] font-mono-vf text-[#A7A7A9] mb-1.5">
                      Full name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 bg-[#000000] border border-[#3D3D46] text-[14px] text-[#FEFDF5] placeholder:text-[#525258] focus:border-[#00E3AA] outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-email" className="block text-[12px] font-mono-vf text-[#A7A7A9] mb-1.5">
                      Work email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 bg-[#000000] border border-[#3D3D46] text-[14px] text-[#FEFDF5] placeholder:text-[#525258] focus:border-[#00E3AA] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="demo-company" className="block text-[12px] font-mono-vf text-[#A7A7A9] mb-1.5">
                      Business name
                    </label>
                    <input
                      id="demo-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                      placeholder="Organisation name"
                      className="w-full px-3.5 py-2.5 bg-[#000000] border border-[#3D3D46] text-[14px] text-[#FEFDF5] placeholder:text-[#525258] focus:border-[#00E3AA] outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-industry" className="block text-[12px] font-mono-vf text-[#A7A7A9] mb-1.5">
                      Sector
                    </label>
                    <select
                      id="demo-industry"
                      value={form.industry}
                      onChange={(e) => setForm((f) => ({ ...f, industry: e.target.value }))}
                      className="w-full px-3.5 py-2.5 bg-[#000000] border border-[#3D3D46] text-[14px] text-[#FEFDF5] focus:border-[#00E3AA] outline-none"
                    >
                      <option>Hospitality</option>
                      <option>Healthcare</option>
                      <option>Real Estate</option>
                      <option>Education</option>
                      <option>Professional Offices</option>
                      <option>Customer-Facing Services</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-notes" className="block text-[12px] font-mono-vf text-[#A7A7A9] mb-1.5">
                    What calls would you like help with?
                  </label>
                  <textarea
                    id="demo-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                    placeholder="After-hours enquiries, appointment coordination, FAQs…"
                    className="w-full px-3.5 py-2.5 bg-[#000000] border border-[#3D3D46] text-[14px] text-[#FEFDF5] placeholder:text-[#525258] focus:border-[#00E3AA] outline-none resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13px] text-[#AED3F9]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[12px] text-[#A7A7A9]">
                    Preview mode · Saved locally in your browser.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#00E3AA] text-[#000000] text-[14px] font-semibold hover:bg-[#FEFDF5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
