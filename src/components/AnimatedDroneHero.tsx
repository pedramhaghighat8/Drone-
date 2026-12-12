import React, { useState } from 'react';
import { ArrowDownLeft, ShieldCheck } from 'lucide-react';

interface AnimatedDroneHeroProps {
  onGetQuoteClick: () => void;
  onExploreServicesClick: () => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/toronto_skyline_hero_1797037095310.jpg';

export const AnimatedDroneHero: React.FC<AnimatedDroneHeroProps> = ({
  onGetQuoteClick,
  onExploreServicesClick,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800"
    >
      {/* Background image with fallback & measured dark-navy scrim */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={HERO_IMAGE_SRC}
            alt="نمای افق شهر تورنتو و برج‌های تجاری"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-55"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-slate-950/95 via-slate-950/80 to-sky-950/65"
        />
      </div>

      {/* Animated SVG Drone cruising smoothly across the open sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 sm:top-10 left-0 right-0 h-28 sm:h-36 overflow-hidden"
      >
        <div className="animate-drone-cruise inline-block">
          <div className="animate-drone-bob">
            <svg
              width="190"
              height="88"
              viewBox="0 0 190 88"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-36 sm:w-48 h-auto drop-shadow-[0_10px_18px_rgba(14,165,233,0.28)]"
            >
              {/* Rear and front arms */}
              <path
                d="M34 36L74 44M156 36L116 44M48 48L76 48M142 48L114 48"
                stroke="#BAE6FD"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Landing skids */}
              <path
                d="M68 54L60 72M122 54L130 72M52 72H74M116 72H138"
                stroke="#7DD3FC"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Main aerodynamic chassis */}
              <rect
                x="68"
                y="34"
                width="54"
                height="20"
                rx="9"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="2.2"
              />
              <path
                d="M78 39H112"
                stroke="#0EA5E9"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Gimbal payload & optical sensor */}
              <rect
                x="86"
                y="54"
                width="18"
                height="13"
                rx="4"
                fill="#1E293B"
                stroke="#7DD3FC"
                strokeWidth="1.6"
              />
              <circle cx="95" cy="61" r="3.8" fill="#38BDF8" />
              <circle cx="95" cy="61" r="1.4" fill="#0F172A" />

              {/* Left outer motor + spinning propeller */}
              <rect x="29" y="29" width="10" height="9" rx="2.5" fill="#E0F2FE" />
              <g className="animate-rotor">
                <ellipse cx="34" cy="27" rx="26" ry="3.2" fill="#E0F2FE" fillOpacity="0.88" />
                <line x1="8" y1="27" x2="60" y2="27" stroke="#38BDF8" strokeWidth="1.5" />
              </g>

              {/* Left inner motor + spinning propeller */}
              <rect x="44" y="42" width="8" height="8" rx="2" fill="#BAE6FD" />
              <g className="animate-rotor">
                <ellipse cx="48" cy="40" rx="18" ry="2.5" fill="#BAE6FD" fillOpacity="0.82" />
              </g>

              {/* Right inner motor + spinning propeller */}
              <rect x="138" y="42" width="8" height="8" rx="2" fill="#BAE6FD" />
              <g className="animate-rotor">
                <ellipse cx="142" cy="40" rx="18" ry="2.5" fill="#BAE6FD" fillOpacity="0.82" />
              </g>

              {/* Right outer motor + spinning propeller */}
              <rect x="151" y="29" width="10" height="9" rx="2.5" fill="#E0F2FE" />
              <g className="animate-rotor">
                <ellipse cx="156" cy="27" rx="26" ry="3.2" fill="#E0F2FE" fillOpacity="0.88" />
                <line x1="130" y1="27" x2="182" y2="27" stroke="#38BDF8" strokeWidth="1.5" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Hero foreground content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-sky-300">
            <span>تورنتو و حومه (GTA)</span>
            <span aria-hidden="true">·</span>
            <span>کرایه‌ی درون تخصصی با اپراتور مجاز</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-balance">
            اسکای‌نست (SkyNest)
            <span className="block mt-3 text-sky-300 text-2xl sm:text-4xl font-bold">
              «کار در ارتفاع، بدون داربست و خطر»
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
            اجاره‌ی ناوگان درون‌های صنعتی برای شست‌وشوی نما، نقاشی برج‌ها، بازرسی سقف،
            سم‌پاشی و نقشه‌برداری در تورنتو. نوع کار را انتخاب کنید و همین لحظه کوتیشن دقیق
            بگیرید.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onGetQuoteClick}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-base sm:text-lg font-extrabold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl shadow-lg transition-colors min-h-[52px]"
            >
              <span>گرفتن کوتیشن</span>
              <ArrowDownLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onExploreServicesClick}
              className="inline-flex items-center gap-2 px-6 py-4 text-base font-bold text-white border border-slate-500 hover:border-sky-300 hover:text-sky-200 rounded-xl transition-colors min-h-[52px]"
            >
              مشاهده ۷ خدمت و نرخ‌ها
            </button>
          </div>
        </div>

        {/* Honesty & regulatory compliance banner inside hero */}
        <div className="mt-12 pt-6 border-t border-slate-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm sm:text-base text-slate-200">
          <div className="flex items-center gap-2.5 font-bold text-sky-200">
            <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
            <span>
              پرواز فقط با اپراتور دارای مجوز و طبق مقررات Transport Canada انجام می‌شود.
            </span>
          </div>
          <div className="text-slate-300 font-medium">
            تماس مستقیم:{' '}
            <a
              href="mailto:hello@skynest.example"
              className="text-sky-300 hover:underline font-mono-tabular"
            >
              hello@skynest.example
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
