import React from 'react';
import {
  Award,
  FileCheck2,
  GraduationCap,
  Lightbulb,
  Radio,
  Signal,
  Smartphone,
  Wifi,
  Zap,
} from 'lucide-react';
import { SiTiktok } from 'react-icons/si';
import {
  FaFacebookF,
  FaInstagram,
  FaTelegramPlane,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

interface MarqueeItem {
  label: string;
  category: string;
  iconBgClass: string;
  renderIcon: () => React.ReactNode;
}

const MARQUEE_ITEMS: MarqueeItem[] = [
  {
    label: 'MTN VTU & Data',
    category: 'VTU Network',
    iconBgClass: 'bg-[#FFCC00] text-[#111111]',
    renderIcon: () => <Signal className="h-4 w-4" />,
  },
  {
    label: 'Airtel Airtime & Data',
    category: 'VTU Network',
    iconBgClass: 'bg-[#E40000] text-white',
    renderIcon: () => <Wifi className="h-4 w-4" />,
  },
  {
    label: 'Glo & 9mobile VTU',
    category: 'VTU Network',
    iconBgClass: 'bg-[#00A859] text-white',
    renderIcon: () => <Smartphone className="h-4 w-4" />,
  },
  {
    label: 'SME & Gifting Data',
    category: 'VTU Network',
    iconBgClass: 'bg-[#0EA5E9] text-white',
    renderIcon: () => <Radio className="h-4 w-4" />,
  },
  {
    label: 'WAEC Result Pin',
    category: 'Exam Pin',
    iconBgClass: 'bg-[#1D4ED8] text-white',
    renderIcon: () => <GraduationCap className="h-4 w-4" />,
  },
  {
    label: 'NECO Token Pin',
    category: 'Exam Pin',
    iconBgClass: 'bg-[#059669] text-white',
    renderIcon: () => <FileCheck2 className="h-4 w-4" />,
  },
  {
    label: 'JAMB / NABTEB Pin',
    category: 'Exam Pin',
    iconBgClass: 'bg-[#7C3AED] text-white',
    renderIcon: () => <Award className="h-4 w-4" />,
  },
  {
    label: 'Electricity Bills',
    category: 'Power & Utility',
    iconBgClass: 'bg-[#F59E0B] text-[#111111]',
    renderIcon: () => <Zap className="h-4 w-4" />,
  },
  {
    label: 'Prepaid & Postpaid',
    category: 'Power & Utility',
    iconBgClass: 'bg-[#EA580C] text-white',
    renderIcon: () => <Lightbulb className="h-4 w-4" />,
  },
  {
    label: 'TikTok Growth',
    category: 'Social Media',
    iconBgClass: 'bg-black text-white border border-white/15',
    renderIcon: () => <SiTiktok className="h-4 w-4" />,
  },
  {
    label: 'Instagram Boost',
    category: 'Social Media',
    iconBgClass: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
    renderIcon: () => <FaInstagram className="h-4 w-4" />,
  },
  {
    label: 'Facebook',
    category: 'Social Media',
    iconBgClass: 'bg-[#1877F2] text-white',
    renderIcon: () => <FaFacebookF className="h-4 w-4" />,
  },
  {
    label: 'YouTube',
    category: 'Social Media',
    iconBgClass: 'bg-[#FF0000] text-white',
    renderIcon: () => <FaYoutube className="h-4 w-4" />,
  },
  {
    label: 'X (Twitter)',
    category: 'Social Media',
    iconBgClass: 'bg-black text-white border border-white/15',
    renderIcon: () => <FaXTwitter className="h-4 w-4" />,
  },
  {
    label: 'WhatsApp',
    category: 'Social Media',
    iconBgClass: 'bg-[#25D366] text-white',
    renderIcon: () => <FaWhatsapp className="h-4 w-4" />,
  },
  {
    label: 'Telegram',
    category: 'Social Media',
    iconBgClass: 'bg-[#229ED9] text-white',
    renderIcon: () => <FaTelegramPlane className="h-4 w-4" />,
  },
];

export const ServicesMarquee: React.FC = () => {
  return (
    <section
      id="features"
      aria-label="Supported networks, exam pins, electricity, and social media"
      className="mt-4 scroll-mt-24 w-screen relative left-1/2 -translate-x-1/2 overflow-hidden py-5 bg-transparent"
    >
      {/* Motion Graphic Telemetry Rail Behind Marquee */}
      <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 inset-x-0 h-[1px] bg-black/10 dark:bg-white/10">
        <div className="animate-step-flow absolute top-0 h-[2px] -translate-y-[0.5px] w-44 bg-gradient-to-r from-transparent via-brand dark:via-brand to-transparent opacity-80" />
      </div>

      {/* Full-Width Straight-Line Infinite Scroll */}
      <div className="animate-marquee relative z-10 flex items-center gap-4 px-2">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className={`group relative flex items-center gap-3 rounded-xl border border-black/10 dark:border-white/15 bg-white/75 dark:bg-[#09090B]/75 px-4 py-2.5 shrink-0 transition-all duration-300 ${
              idx % 2 === 0 ? 'animate-marquee-wave-even' : 'animate-marquee-wave-odd'
            }`}
          >
            {/* Brand-Colored Icon with Orbital Ring Motion */}
            <span
              className={`relative h-8 w-8 rounded-lg ${item.iconBgClass} flex items-center justify-center shrink-0 shadow-sm transition-transform`}
            >
              <span className="absolute -inset-1 rounded-lg border border-dashed border-black/20 dark:border-white/25 opacity-0 animate-loader-ring pointer-events-none" />
              {item.renderIcon()}
            </span>

            <div className="leading-tight">
              <div className="text-xs font-bold text-[#09090B] dark:text-white whitespace-nowrap">
                {item.label}
              </div>
              <div className="text-[10px] font-semibold text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#09090B]/50 dark:bg-[#D4D4D8]/60" />
                {item.category}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesMarquee;
