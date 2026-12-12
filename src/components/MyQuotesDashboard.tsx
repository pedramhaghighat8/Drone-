import React from 'react';
import { FileText, LogIn, PlusCircle } from 'lucide-react';
import { formatCAD, formatPersianDate } from '../store/skynestStore';
import { CustomerRecord, QuoteRecord } from '../types/skynest';

interface MyQuotesDashboardProps {
  currentUser: CustomerRecord | null;
  quotes: QuoteRecord[];
  onSelectQuote: (quote: QuoteRecord) => void;
  onOpenAuth: () => void;
  onCreateNewQuote: () => void;
}

export const MyQuotesDashboard: React.FC<MyQuotesDashboardProps> = ({
  currentUser,
  quotes,
  onSelectQuote,
  onOpenAuth,
  onCreateNewQuote,
}) => {
  if (!currentUser) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">
            <LogIn className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            کوتیشن‌های من
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-lg mx-auto">
            برای مشاهده‌ی فهرست کوتیشن‌های ذخیره‌شده و جزئیات کامل آن‌ها، ابتدا وارد حساب
            کاربری خود شوید یا یک حساب نمایشی بسازید.
          </p>
          <p className="text-sm font-bold text-slate-700">
            حساب نمایشی: اطلاعات فقط در همین مرورگر می‌ماند
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-7 py-3.5 text-base font-extrabold text-white bg-slate-900 hover:bg-sky-700 rounded-xl transition-colors"
            >
              ورود یا ثبت‌نام
            </button>
          </div>
        </div>
      </section>
    );
  }

  const userQuotes = quotes
    .filter((q) => q.customerId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-sky-700 mb-1">
            حساب کاربری: {currentUser.name} ({currentUser.email})
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            کوتیشن‌های من
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-600">
            حساب نمایشی: اطلاعات فقط در همین مرورگر می‌ماند · قیمت‌های صادرشده حتی با تغییر
            تعرفه ثابت می‌مانند.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNewQuote}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-extrabold text-white bg-slate-900 hover:bg-sky-700 rounded-xl transition-colors shrink-0 min-h-[46px]"
        >
          <PlusCircle className="w-5 h-5" />
          <span>گرفتن کوتیشن جدید</span>
        </button>
      </div>

      {userQuotes.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 sm:p-14 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <FileText className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            هنوز کوتیشنی در حساب شما ذخیره نشده است
          </h2>
          <p className="text-base text-slate-600 max-w-md mx-auto">
            از محاسبه‌گر کوتیشن استفاده کنید و دکمه‌ی «ذخیره کوتیشن در حساب من» را بزنید تا
            اینجا نمایش داده شود.
          </p>
          <button
            type="button"
            onClick={onCreateNewQuote}
            className="px-6 py-3 text-base font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors"
          >
            محاسبه و ثبت اولین کوتیشن
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm sm:text-base">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-5 font-bold">شماره کوتیشن</th>
                  <th className="py-3.5 px-5 font-bold">خدمت</th>
                  <th className="py-3.5 px-5 font-bold">اندازه / شهر</th>
                  <th className="py-3.5 px-5 font-bold">تاریخ اجرا</th>
                  <th className="py-3.5 px-5 font-bold">جمع نهایی (CAD)</th>
                  <th className="py-3.5 px-5 font-bold">وضعیت</th>
                  <th className="py-3.5 px-5 font-bold">جزئیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userQuotes.map((quote) => (
                  <tr
                    key={quote.id}
                    onClick={() => onSelectQuote(quote)}
                    className="cursor-pointer hover:bg-sky-50/60 transition-colors"
                  >
                    <td className="py-4 px-5 font-mono-tabular font-bold text-slate-900 whitespace-nowrap">
                      {quote.quoteNumber}
                    </td>
                    <td className="py-4 px-5 font-bold text-slate-900">
                      {quote.serviceName}
                    </td>
                    <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                      <span className="font-mono-tabular">{quote.size}</span> {quote.unitLabel}{' '}
                      · {quote.city}
                    </td>
                    <td className="py-4 px-5 text-slate-700 whitespace-nowrap">
                      <span className="font-mono-tabular">{quote.preferredDate}</span>
                      <span className="block text-xs text-slate-500">
                        صدور: {formatPersianDate(quote.createdAt)}
                      </span>
                    </td>
                    <td className="py-4 px-5 font-mono-tabular font-extrabold text-sky-800 whitespace-nowrap">
                      {formatCAD(quote.total)}
                    </td>
                    <td className="py-4 px-5 text-slate-700 font-medium whitespace-nowrap">
                      {quote.status}
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectQuote(quote);
                        }}
                        className="text-sm font-bold text-sky-700 hover:text-sky-900 hover:underline"
                      >
                        مشاهده جزئیات
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
