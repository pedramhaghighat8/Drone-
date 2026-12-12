import React, { useState } from 'react';
import { AlertCircle, Lock, LogIn, UserPlus, X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  pendingQuoteMessage: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => string | null;
  onSignup: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => string | null;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  pendingQuoteMessage,
  onClose,
  onLogin,
  onSignup,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      const err = onLogin(email.trim(), password);
      if (err) setError(err);
    } else {
      if (!name.trim() || !email.trim() || !phone.trim() || password.length < 4) {
        setError('لطفاً همه فیلدها را کامل کنید (رمز عبور حداقل ۴ کاراکتر).');
        return;
      }
      const err = onSignup({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });
      if (err) setError(err);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-auto">
        <div className="px-6 py-5 bg-slate-900 text-white flex items-center justify-between gap-4">
          <h2 id="auth-modal-title" className="text-xl font-extrabold">
            {mode === 'signup' ? 'ساخت حساب کاربری' : 'ورود به حساب اسکای‌نست'}
          </h2>
          <button
            type="button"
            aria-label="بستن"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {pendingQuoteMessage && (
            <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-sm font-bold">
              برای ذخیره‌ی این کوتیشن در «کوتیشن‌های من»، ابتدا وارد حساب شوید یا
              ثبت‌نام کنید. پس از ورود، کوتیشن شما خودکار ذخیره می‌شود.
            </div>
          )}

          {/* Segmented mode switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-1.5 ${
                mode === 'signup'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>ثبت‌نام</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`py-2.5 px-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-1.5 ${
                mode === 'login'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>ورود</span>
            </button>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-sm font-bold text-slate-800 mb-1.5"
                >
                  نام و نام خانوادگی
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً سارا احمدی"
                  className="w-full px-3.5 py-3 text-base bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-sm font-bold text-slate-800 mb-1.5"
              >
                ایمیل
              </label>
              <input
                id="auth-email"
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-3 text-base text-left bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-phone"
                  className="block text-sm font-bold text-slate-800 mb-1.5"
                >
                  شماره تلفن
                </label>
                <input
                  id="auth-phone"
                  type="tel"
                  dir="ltr"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="416-555-0199"
                  className="w-full px-3.5 py-3 text-base text-left bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-password"
                className="block text-sm font-bold text-slate-800 mb-1.5"
              >
                رمز عبور
              </label>
              <input
                id="auth-password"
                type="password"
                dir="ltr"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-3 text-base text-left bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 text-base font-extrabold text-white bg-slate-900 hover:bg-sky-700 rounded-xl transition-colors min-h-[48px]"
            >
              {mode === 'signup' ? 'ساخت حساب و ادامه' : 'ورود به حساب'}
            </button>
          </form>

          {/* Demo account transparency notice */}
          <div className="pt-4 border-t border-slate-200 space-y-2 text-xs sm:text-sm text-slate-600">
            <div className="flex items-start gap-2 font-bold text-slate-800">
              <Lock className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
              <span>حساب نمایشی: اطلاعات فقط در همین مرورگر می‌ماند</span>
            </div>
            {mode === 'login' && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-600 flex items-center justify-between gap-2">
                <span>
                  حساب نمایشی مدیر:{' '}
                  <span dir="ltr" className="font-mono-tabular font-semibold text-slate-800">
                    admin@skynest.example / admin123
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('admin@skynest.example');
                    setPassword('admin123');
                  }}
                  className="text-sky-700 font-bold hover:underline shrink-0"
                >
                  پر کردن
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
