import React from 'react';
import { Mail, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print bg-slate-950 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="text-xl font-extrabold text-white">SkyNest | اسکای‌نست</div>
            <p className="mt-1 text-sm sm:text-base text-sky-300 font-semibold">
              کار در ارتفاع، بدون داربست و خطر · تورنتو، انتاریو
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm sm:text-base">
            <Mail className="w-4 h-4 text-sky-400 shrink-0" />
            <span>تماس:</span>
            <a
              href="mailto:hello@skynest.example"
              className="text-white font-mono-tabular hover:text-sky-300 underline"
            >
              hello@skynest.example
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <div className="flex items-center gap-2 font-bold text-slate-200">
            <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
            <span>
              پرواز فقط با اپراتور دارای مجوز و طبق مقررات Transport Canada انجام می‌شود.
            </span>
          </div>
          <div className="font-bold text-amber-300">
            برآورد اولیه است، قیمت نهایی پس از بررسی محل
          </div>
        </div>
      </div>
    </footer>
  );
};
