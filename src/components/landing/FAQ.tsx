import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Plus } from 'lucide-react';
import { FAQS } from '../../data/faqs';

export const FAQ: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="questions"
      className="mt-24 scroll-mt-24 relative grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-14 items-start"
    >
      {/* Left Column */}
      <div
        className={`lg:sticky lg:top-24 transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#52525B] dark:text-[#A1A1AA] mb-3">
          FAQ
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#09090B] dark:text-white">
          Got <span className="text-silver-shimmer">Questions?</span>
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-md">
          Quick answers to what people ask most about boosting, accounts, virtual numbers, and
          instant wallet payments.
        </p>

      </div>

      {/* Right Column: Individual Animated Accordion Cards */}
      <div className="space-y-3.5">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const stepNumber = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={faq.question}
              style={{ transitionDelay: `${idx * 80}ms` }}
              className={`relative rounded-2xl border overflow-hidden transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              } ${
                isOpen
                  ? 'border-[#09090B]/35 dark:border-white/35 bg-white dark:bg-[#18181D] shadow-lg shadow-black/5 dark:shadow-[0_14px_35px_-15px_rgba(255,255,255,0.1)]'
                  : 'border-black/10 dark:border-white/10 bg-[#F4F4F5] dark:bg-[#141417]'
              }`}
            >
              {/* Active Top Silver Highlight */}
              <div
                className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brand dark:via-brand to-transparent transition-opacity duration-300 ${
                  isOpen ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`font-mono text-xs font-bold px-2 py-1 rounded-lg border transition-colors shrink-0 ${
                      isOpen
                        ? 'bg-brand text-white border-brand dark:bg-brand dark:text-white dark:border-brand'
                        : 'bg-white dark:bg-[#09090B] text-[#52525B] dark:text-[#A1A1AA] border-black/10 dark:border-white/10'
                    }`}
                  >
                    {stepNumber}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-[#09090B] dark:text-white">
                    {faq.question}
                  </span>
                </div>

                <span
                  className={`h-8 w-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen
                      ? 'bg-brand text-white border-brand dark:bg-brand dark:text-white dark:border-brand rotate-45'
                      : 'bg-white dark:bg-[#09090B] text-[#52525B] dark:text-[#A1A1AA] border-black/10 dark:border-white/10 rotate-0'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 sm:px-6 pb-5 pl-[3.75rem] sm:pl-[4.25rem] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
