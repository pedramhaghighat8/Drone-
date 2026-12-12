import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CustomerRecord } from '../types/skynest';

export type ActivePage = 'home' | 'my-quotes' | 'admin';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, scrollTarget?: string) => void;
  currentUser: CustomerRecord | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: ActivePage, target?: string) => {
    setMobileOpen(false);
    onNavigate(page, target);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home', 'top')}
          className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
        >
          SkyNest | اسکای‌نست
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home', 'services')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              activePage === 'home'
                ? 'border-sky-600 text-slate-950'
                : 'border-transparent hover:text-sky-700 hover:border-sky-300'
            }`}
          >
            خدمات و نرخ‌ها
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('my-quotes')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              activePage === 'my-quotes'
                ? 'border-sky-600 text-slate-950'
                : 'border-transparent hover:text-sky-700 hover:border-sky-300'
            }`}
          >
            کوتیشن‌های من
          </button>

          {currentUser?.role === 'admin' && (
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                activePage === 'admin'
                  ? 'border-sky-600 text-sky-800'
                  : 'border-transparent text-sky-700 hover:text-sky-900 hover:border-sky-400'
              }`}
            >
              پنل مدیریت
            </button>
          )}

          {currentUser ? (
            <div className="flex items-center gap-3 whitespace-nowrap shrink-0 text-slate-600">
              <span className="text-slate-900 font-semibold truncate max-w-[140px]">
                {currentUser.name}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="text-slate-600 hover:text-red-700 transition-colors whitespace-nowrap shrink-0"
              >
                خروج
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-sky-700 hover:border-sky-300 transition-colors"
            >
              ورود / ثبت‌نام
            </button>
          )}
        </nav>

        {/* Zone 3: Single primary CTA + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('home', 'quote-calculator')}
            className="px-4 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
          >
            گرفتن کوتیشن
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('home', 'services')}
            className="w-full text-right px-3 py-3 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
          >
            خدمات و نرخ‌های نمایشی
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('my-quotes')}
            className="w-full text-right px-3 py-3 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-100"
          >
            کوتیشن‌های من
          </button>
          {currentUser?.role === 'admin' && (
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className="w-full text-right px-3 py-3 rounded-lg text-base font-bold text-sky-800 bg-sky-50 hover:bg-sky-100"
            >
              پنل مدیریت
            </button>
          )}
          <div className="pt-2 border-t border-slate-200 flex items-center justify-between px-3">
            {currentUser ? (
              <>
                <span className="text-sm font-semibold text-slate-800">
                  کاربر: {currentUser.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className="px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 rounded-lg"
                >
                  خروج از حساب
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 text-center text-sm font-bold text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                ورود یا ساخت حساب کاربری
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
