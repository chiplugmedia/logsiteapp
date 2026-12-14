import React, { useEffect, useState } from 'react';
import { useSiteName } from '../brand/BrandLogo';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  LayoutDashboard,
  UserPlus,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { FaInstagram, FaTiktok } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { useAuth, getRoleHomePath } from '../../context/AuthContext';

interface StatConfig {
  target: number;
  suffix?: string;
  label: string;
}

const STATS: StatConfig[] = [
  { target: 1944, label: 'AVAILABLE SLOTS' },
  { target: 14534, label: 'REGISTERED MEMBERS' },
  { target: 73, suffix: '%', label: 'AVERAGE SAVINGS' },
  { target: 11029, label: 'COMPLETED OFFICIAL ORDERS' },
];

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return value;
}

const StatCard: React.FC<{ stat: StatConfig; index: number }> = ({ stat, index }) => {
  const count = useCountUp(stat.target, 1300 + index * 180);

  return (
    <div
      style={{ animationDelay: `${260 + index * 80}ms` }}
      className="animate-fade-up group rounded-2xl border border-black/10 dark:border-white/10 bg-[#F4F4F5]/90 dark:bg-[#141417]/85 px-5 py-6 text-center shadow-sm dark:shadow-none transition-all duration-300"
    >
      <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#09090B] dark:text-white tabular-nums">
        {count.toLocaleString()}
        {stat.suffix ?? ''}
      </div>
      <div className="mt-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
        {stat.label}
      </div>
    </div>
  );
};

export const Hero: React.FC = () => {
  const site = useSiteName();
  const { isAuthenticated, user } = useAuth();
  const dashboardPath = getRoleHomePath(user?.role);

  return (
    <section className="relative pt-32 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      {/* Motion Graphics Background Layer */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Radial Silver Spotlight */}

        {/* Subtle Perspective Grid */}
        <div
          className="absolute inset-0 opacity-35 dark:opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(161,161,170,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(161,161,170,0.14) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />

        {/* Rotating Concentric Orbital Rings */}
        <div className="animate-spin-orbit absolute left-1/2 top-[44%] w-[480px] h-[480px] sm:w-[680px] sm:h-[680px] rounded-full border border-dashed border-black/10 dark:border-white/10">
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-brand dark:bg-brand shadow-[0_0_12px_rgba(255,255,255,0.6)]" />
        </div>

        <div className="animate-spin-orbit-reverse absolute left-1/2 top-[44%] w-[640px] h-[640px] sm:w-[920px] sm:h-[920px] rounded-full border border-black/[0.06] dark:border-white/[0.06]">
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-[#71717A] dark:bg-[#A1A1AA]" />
        </div>

        {/* Floating Glassmorphic Motion Badges (Desktop) */}
        <div className="hidden xl:flex animate-float-bob absolute left-4 top-36 items-center gap-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#141417]/85 px-3.5 py-2.5 shadow-lg">
          <span className="h-8 w-8 rounded-xl bg-black flex items-center justify-center text-white">
            <FaTiktok className="h-4 w-4" />
          </span>
          <div className="text-left">
            <div className="text-xs font-bold text-[#09090B] dark:text-white">+12,400 Views</div>
            <div className="text-[10px] text-[#52525B] dark:text-[#A1A1AA]">Delivered in 3m</div>
          </div>
        </div>

        <div className="hidden xl:flex animate-float-bob-reverse absolute right-4 top-40 items-center gap-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#141417]/85 px-3.5 py-2.5 shadow-lg">
          <span className="h-8 w-8 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center text-white">
            <FaInstagram className="h-4 w-4" />
          </span>
          <div className="text-left">
            <div className="text-xs font-bold text-[#09090B] dark:text-white">PVA Account</div>
            <div className="text-[10px] text-[#52525B] dark:text-[#A1A1AA]">Auto-log ready</div>
          </div>
        </div>

        <div className="hidden xl:flex animate-float-bob-reverse absolute left-10 bottom-24 items-center gap-2 rounded-full border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#141417]/85 px-3.5 py-2 shadow-lg">
          <FaXTwitter className="h-3.5 w-3.5 text-[#09090B] dark:text-white" />
          <span className="text-[11px] font-semibold text-[#09090B] dark:text-[#E4E4E7]">
            SMS &amp; Email Verified
          </span>
        </div>

        <div className="hidden xl:flex animate-float-bob absolute right-10 bottom-24 items-center gap-2 rounded-full border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#141417]/85 px-3.5 py-2 shadow-lg">
          <Sparkles className="h-3.5 w-3.5 text-[#09090B] dark:text-[#E4E4E7]" />
          <span className="text-[11px] font-semibold text-[#09090B] dark:text-[#E4E4E7]">
            Instant Wallet Delivery
          </span>
        </div>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Top Live Status Pill */}
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/15 bg-[#F4F4F5]/90 dark:bg-[#141417]/90 px-4 py-1.5 shadow-sm mb-7">
         
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#09090B] dark:text-[#E4E4E7]">
           Boosting · Premium Accounts · Numbers · Pay Bills
          </span>
        </div>
{/* 2-Line Centered Headline */}
        <h1
          style={{ animationDelay: '70ms' }}
          className="animate-fade-up font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.08] tracking-tight text-[#09090B] dark:text-white"
        >
          Boost, verify &amp; pay bills
          <br />
          <span className="text-silver-shimmer">all from one naira wallet</span>
        </h1>

        {/* Centered Subtitle */}
        <p
          style={{ animationDelay: '140ms' }}
          className="animate-fade-up mt-6 text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed"
        >
          Instant social boosting, virtual numbers, premium accounts, and everyday bill payments. 
          Get direct {site} deals or shop from trusted P2P vendors at a fraction of the regular price.
        </p>

        {/* Centered Action Buttons */}
        <div
          style={{ animationDelay: '210ms' }}
          className="animate-fade-up mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <Link
            to="/services"
            className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-13 px-7 rounded-xl bg-brand text-white dark:bg-brand dark:text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg shadow-black/15 dark:shadow-white/10 transition-all group"
          >
            <span>EXPLORE THE MARKETPLACE</span>
            <ArrowRight className="h-4 w-4 transition-transform" />
          </Link>

          <Link
            to={isAuthenticated ? dashboardPath : '/register'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-13 px-6 rounded-xl border border-black/15 dark:border-white/15 bg-white/80 dark:bg-[#141417]/80 text-[#09090B] dark:text-[#E4E4E7] text-xs sm:text-sm font-bold uppercase tracking-wider transition-all"
          >
            {isAuthenticated ? <LayoutDashboard className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
            <span>{isAuthenticated ? 'DASHBOARD' : 'REGISTER'}</span>
          </Link>
        </div>

        {/* Trusted Members Line */}
        <div
          style={{ animationDelay: '250ms' }}
          className="animate-fade-up mt-7 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#52525B] dark:text-[#D4D4D8]"
        >
          <Users className="h-4 w-4 text-[#09090B] dark:text-[#E4E4E7]" />
          <span>Trusted by 150,634 registered members</span>
        </div>

      

        {/* Bottom 3 Trust Pills */}
        <div
          style={{ animationDelay: '520ms' }}
          className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#09090B] dark:text-[#E4E4E7]" />
            Verified Sellers Only
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[#09090B] dark:text-[#E4E4E7]" />
            Escrow-Protected Payments
          </span>
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5 text-[#09090B] dark:text-[#E4E4E7]" />
            Easy Cancellation
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
