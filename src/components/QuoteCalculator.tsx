import React from 'react';
import { BookmarkCheck, Calculator, Info, ShieldCheck } from 'lucide-react';
import { calculateQuote, formatCAD } from '../store/skynestStore';
import { CustomerRecord, QuoteFormInput, ServiceRecord } from '../types/skynest';

interface QuoteCalculatorProps {
  services: ServiceRecord[];
  formInput: QuoteFormInput;
  onChangeInput: (next: QuoteFormInput) => void;
  onSaveQuote: () => void;
  currentUser: CustomerRecord | null;
}

const SUGGESTED_CITIES = [
  'Toronto',
  'Mississauga',
  'Vaughan',
  'Markham',
  'Richmond Hill',
  'Brampton',
  'Oakville',
  'Hamilton',
];

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({
  services,
  formInput,
  onChangeInput,
  onSaveQuote,
  currentUser,
}) => {
  const selectedService =
    services.find((s) => s.id === formInput.serviceId) ?? services[0];

  const calc = calculateQuote(selectedService, formInput);

  const handleServiceChange = (serviceId: string) => {
    const nextService = services.find((s) => s.id === serviceId);
    onChangeInput({
      ...formInput,
      serviceId,
      heightMeters: nextService?.requiresHeight ? formInput.heightMeters || 25 : 0,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formInput.size <= 0) return;
    onSaveQuote();
  };

  return (
    <section
      id="quote-calculator"
      className="bg-slate-100/80 border-y border-slate-200 py-14 sm:py-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold text-sky-700 mb-2">
            محاسبه‌ی زنده و آنی بر اساس جدول نرخ روز
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            فرم دریافت کوتیشن (برآورد قیمت)
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600">
            مشخصات پروژه را وارد کنید تا تمام ردیف‌های قیمت، هزینه ارتفاع، ایاب‌وذهاب و
            مالیات انتاریو به‌صورت زنده محاسبه شود.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Form Column */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-base font-bold text-slate-900 mb-2"
                >
                  ۱. نوع خدمت
                </label>
                <select
                  id="quote-service"
                  value={selectedService.id}
                  onChange={(e) => handleServiceChange(e.target.value)}
                  className="w-full px-4 py-3.5 text-base font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                >
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.name} — {formatCAD(srv.rate)} / {srv.unitLabel} (نرخ نمایشی)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-size"
                    className="block text-base font-bold text-slate-900 mb-2"
                  >
                    ۲. اندازه‌ی کار ({selectedService.unitLabel})
                  </label>
                  <div className="relative">
                    <input
                      id="quote-size"
                      type="number"
                      min={1}
                      step="any"
                      required
                      value={formInput.size || ''}
                      onChange={(e) =>
                        onChangeInput({
                          ...formInput,
                          size: Math.max(0, Number(e.target.value)),
                        })
                      }
                      placeholder={`مثلاً ۲۰۰ ${selectedService.unitLabel}`}
                      className="w-full px-4 py-3.5 text-base font-mono-tabular font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                    />
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500 pointer-events-none">
                      {selectedService.unitLabel}
                    </span>
                  </div>
                </div>

                {selectedService.requiresHeight ? (
                  <div>
                    <label
                      htmlFor="quote-height"
                      className="block text-base font-bold text-slate-900 mb-2"
                    >
                      ۳. ارتفاع ساختمان (متر)
                    </label>
                    <div className="relative">
                      <input
                        id="quote-height"
                        type="number"
                        min={1}
                        step="any"
                        required
                        value={formInput.heightMeters || ''}
                        onChange={(e) =>
                          onChangeInput({
                            ...formInput,
                            heightMeters: Math.max(0, Number(e.target.value)),
                          })
                        }
                        placeholder="مثلاً ۴۰ متر"
                        className="w-full px-4 py-3.5 text-base font-mono-tabular font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                      />
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500 pointer-events-none">
                        متر
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500">
                      بالای ۳۰ متر: ۱۵٪ افزایش هزینه عملیات در ارتفاع
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
                    برای این خدمت نیازی به وارد کردن ارتفاع ساختمان نیست.
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-city"
                    className="block text-base font-bold text-slate-900 mb-2"
                  >
                    ۴. شهر محل پروژه
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    list="gta-cities"
                    required
                    value={formInput.city}
                    onChange={(e) =>
                      onChangeInput({ ...formInput, city: e.target.value })
                    }
                    placeholder="مثلاً Toronto"
                    className="w-full px-4 py-3.5 text-base font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                  />
                  <datalist id="gta-cities">
                    {SUGGESTED_CITIES.map((city) => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label
                    htmlFor="quote-distance"
                    className="block text-base font-bold text-slate-900 mb-2"
                  >
                    ۵. فاصله از تورنتو (کیلومتر)
                  </label>
                  <div className="relative">
                    <input
                      id="quote-distance"
                      type="number"
                      min={0}
                      step="any"
                      required
                      value={formInput.distanceKm}
                      onChange={(e) =>
                        onChangeInput({
                          ...formInput,
                          distanceKm: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className="w-full px-4 py-3.5 text-base font-mono-tabular font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                    />
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500 pointer-events-none">
                      km
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    بالای ۵۰ کیلومتر: ۱۵۰ دلار هزینه ایاب‌وذهاب تیم و تجهیزات
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-date"
                  className="block text-base font-bold text-slate-900 mb-2"
                >
                  ۶. تاریخ موردنظر اجرا
                </label>
                <input
                  id="quote-date"
                  type="date"
                  required
                  value={formInput.preferredDate}
                  onChange={(e) =>
                    onChangeInput({ ...formInput, preferredDate: e.target.value })
                  }
                  className="w-full sm:w-1/2 px-4 py-3.5 text-base font-mono-tabular font-semibold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm text-slate-600">
                {currentUser ? (
                  <span>
                    ذخیره به نام: <strong className="text-slate-900">{currentUser.name}</strong>
                  </span>
                ) : (
                  <span>برای ذخیره کوتیشن، ابتدا ورود یا ثبت‌نام انجام می‌شود.</span>
                )}
              </div>

              <button
                type="submit"
                disabled={formInput.size <= 0}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-extrabold text-white bg-slate-900 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl transition-colors min-h-[52px]"
              >
                <BookmarkCheck className="w-5 h-5" />
                <span>ذخیره کوتیشن در حساب من</span>
              </button>
            </div>
          </form>

          {/* Live Breakdown Column */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-700">
                <div>
                  <div className="flex items-center gap-2 text-sky-300 text-sm font-bold">
                    <Calculator className="w-4 h-4" />
                    <span>خلاصه محاسبه‌ی زنده</span>
                  </div>
                  <h3 className="text-xl font-extrabold mt-1">{selectedService.name}</h3>
                </div>
                <div className="text-left text-xs text-sky-200 font-bold">نرخ نمایشی</div>
              </div>

              {/* Line-by-line calculation */}
              <dl className="space-y-3.5 text-sm sm:text-base">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">
                    نرخ جدول خدمات ({selectedService.unitLabel})
                  </dt>
                  <dd className="font-mono-tabular font-bold text-white">
                    {formatCAD(calc.rateAtIssue)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">
                    مبلغ پایه ({formInput.size || 0} × {calc.rateAtIssue})
                    {calc.appliedMinimum && (
                      <span className="block text-xs text-sky-300 font-semibold mt-0.5">
                        اعمال حداقل خدمت ({formatCAD(calc.minimumAtIssue)})
                      </span>
                    )}
                  </dt>
                  <dd className="font-mono-tabular font-bold text-white">
                    {formatCAD(calc.baseAmount)}
                  </dd>
                </div>

                {selectedService.requiresHeight && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-300">
                      افزوده‌ی ارتفاع ({formInput.heightMeters || 0} متر
                      {calc.heightSurchargeApplied ? ' · بالای ۳۰ متر +۱۵٪' : ' · تا ۳۰ متر'})
                    </dt>
                    <dd className="font-mono-tabular font-bold text-white">
                      {formatCAD(calc.heightSurcharge)}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">
                    هزینه سفر ({formInput.distanceKm} کیلومتر
                    {calc.travelFeeApplied ? ' · بالای ۵۰ کیلومتر' : ' · محدوده تورنتو'})
                  </dt>
                  <dd className="font-mono-tabular font-bold text-white">
                    {formatCAD(calc.travelFee)}
                  </dd>
                </div>

                <div className="pt-3 border-t border-slate-700 flex items-center justify-between gap-4">
                  <dt className="text-slate-200 font-bold">جمع جزء (Subtotal)</dt>
                  <dd className="font-mono-tabular font-extrabold text-white">
                    {formatCAD(calc.subtotal)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">مالیات HST انتاریو (۱۳٪)</dt>
                  <dd className="font-mono-tabular font-bold text-sky-200">
                    {formatCAD(calc.hstAmount)}
                  </dd>
                </div>

                <div className="pt-4 border-t border-slate-700 flex items-baseline justify-between gap-4">
                  <dt className="text-lg font-extrabold text-white">جمع نهایی (CAD)</dt>
                  <dd className="text-2xl sm:text-3xl font-extrabold font-mono-tabular text-sky-300">
                    {formatCAD(calc.total)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Bold honesty & validity notes */}
            <div className="space-y-2.5 pt-4 border-t border-slate-800 text-xs sm:text-sm">
              <div className="flex items-start gap-2 font-bold text-amber-300">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>برآورد اولیه است، قیمت نهایی پس از بررسی محل</span>
              </div>
              <div className="text-sky-200 font-semibold">
                این کوتیشن ۱۴ روز اعتبار دارد · شماره سند پس از ذخیره صادر می‌شود
              </div>
              <div className="flex items-start gap-2 text-slate-300 font-semibold">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  پرواز فقط با اپراتور دارای مجوز و طبق مقررات Transport Canada انجام می‌شود.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
