import React, { useState } from 'react';
import { Check, Copy, Printer, ShieldCheck, X } from 'lucide-react';
import {
  formatCAD,
  formatPersianDate,
  formatQuotePlainText,
} from '../store/skynestStore';
import { QuoteRecord } from '../types/skynest';

interface QuoteDetailModalProps {
  quote: QuoteRecord | null;
  onClose: () => void;
}

export const QuoteDetailModal: React.FC<QuoteDetailModalProps> = ({
  quote,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!quote) return null;

  const handleCopyText = async () => {
    const text = formatQuotePlainText(quote);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-detail-title"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs overflow-y-auto print:static print:bg-white print:p-0"
    >
      <div className="print-only-container w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-4 sm:my-8">
        {/* Top Header */}
        <div className="px-6 sm:px-8 py-6 bg-slate-900 text-white flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-sky-300">
              SkyNest | اسکای‌نست — تورنتو
            </div>
            <h2
              id="quote-detail-title"
              className="text-2xl sm:text-3xl font-extrabold mt-1 font-mono-tabular"
            >
              {quote.quoteNumber}
            </h2>
            <p className="text-sm text-sky-200 font-semibold mt-1">
              این کوتیشن ۱۴ روز اعتبار دارد · تاریخ صدور: {formatPersianDate(quote.createdAt)}
            </p>
          </div>

          <button
            type="button"
            aria-label="بستن جزئیات کوتیشن"
            onClick={onClose}
            className="no-print p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Customer & Job Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-200 text-sm sm:text-base">
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-500">مشخصات مشتری</div>
              <div className="font-extrabold text-slate-900">{quote.customerName}</div>
              <div className="text-slate-700 font-mono-tabular" dir="ltr">
                {quote.customerEmail}
              </div>
              <div className="text-slate-700 font-mono-tabular" dir="ltr">
                {quote.customerPhone}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-500">مشخصات پروژه</div>
              <div className="font-extrabold text-slate-900">{quote.serviceName}</div>
              <div className="text-slate-700">
                اندازه: <strong className="font-mono-tabular">{quote.size}</strong>{' '}
                {quote.unitLabel}
                {quote.heightMeters !== null && (
                  <>
                    {' '}
                    · ارتفاع:{' '}
                    <strong className="font-mono-tabular">{quote.heightMeters}</strong> متر
                  </>
                )}
              </div>
              <div className="text-slate-700">
                محل: {quote.city} (فاصله{' '}
                <span className="font-mono-tabular">{quote.distanceKm}</span> کیلومتر) ·
                تاریخ اجرا: <span className="font-mono-tabular">{quote.preferredDate}</span>
              </div>
            </div>
          </div>

          {/* Calculation Lines */}
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-3">
              جزئیات محاسبه‌ی قیمت (نرخ روز صدور)
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-right text-sm sm:text-base">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-3 px-4 text-slate-700">
                      نرخ خدمت در تاریخ صدور ({quote.unitLabel})
                    </td>
                    <td className="py-3 px-4 text-left font-mono-tabular font-bold text-slate-900">
                      {formatCAD(quote.rateAtIssue)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-slate-700">
                      مبلغ پایه ({quote.size} × {quote.rateAtIssue}
                      {quote.appliedMinimum
                        ? ` — اعمال حداقل خدمت ${formatCAD(quote.minimumAtIssue)}`
                        : ''}
                      )
                    </td>
                    <td className="py-3 px-4 text-left font-mono-tabular font-bold text-slate-900">
                      {formatCAD(quote.baseAmount)}
                    </td>
                  </tr>
                  {quote.heightMeters !== null && (
                    <tr>
                      <td className="py-3 px-4 text-slate-700">
                        افزوده‌ی ارتفاع ({quote.heightMeters} متر
                        {quote.heightSurchargeApplied
                          ? ' — بالای ۳۰ متر (+۱۵٪)'
                          : ' — تا ۳۰ متر'})
                      </td>
                      <td className="py-3 px-4 text-left font-mono-tabular font-bold text-slate-900">
                        {formatCAD(quote.heightSurcharge)}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td className="py-3 px-4 text-slate-700">
                      هزینه‌ی ایاب‌وذهاب ({quote.distanceKm} کیلومتر
                      {quote.travelFeeApplied ? ' — بالای ۵۰ کیلومتر' : ' — بدون هزینه'})
                    </td>
                    <td className="py-3 px-4 text-left font-mono-tabular font-bold text-slate-900">
                      {formatCAD(quote.travelFee)}
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      جمع جزء (Subtotal)
                    </td>
                    <td className="py-3 px-4 text-left font-mono-tabular font-extrabold text-slate-900">
                      {formatCAD(quote.subtotal)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-slate-700">
                      مالیات HST انتاریو (۱۳٪)
                    </td>
                    <td className="py-3 px-4 text-left font-mono-tabular font-bold text-slate-900">
                      {formatCAD(quote.hstAmount)}
                    </td>
                  </tr>
                  <tr className="bg-slate-900 text-white">
                    <td className="py-4 px-4 text-base sm:text-lg font-extrabold">
                      جمع نهایی (CAD)
                    </td>
                    <td className="py-4 px-4 text-left font-mono-tabular text-xl sm:text-2xl font-extrabold text-sky-300">
                      {formatCAD(quote.total)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Honesty & Validity Notes */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
            <div className="font-extrabold text-slate-900">
              برآورد اولیه است، قیمت نهایی پس از بررسی محل
            </div>
            <div className="font-bold text-sky-800">
              این کوتیشن ۱۴ روز اعتبار دارد (تا {formatPersianDate(quote.validUntil)})
            </div>
            <div className="flex items-center gap-2 font-semibold text-slate-700">
              <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
              <span>
                پرواز فقط با اپراتور دارای مجوز و طبق مقررات Transport Canada انجام می‌شود.
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="no-print pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-extrabold text-white bg-slate-900 hover:bg-sky-700 rounded-xl transition-colors min-h-[46px]"
              >
                <Printer className="w-4 h-4" />
                <span>چاپ / PDF</span>
              </button>

              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-slate-900 bg-sky-100 hover:bg-sky-200 border border-sky-300 rounded-xl transition-colors min-h-[46px]"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'متن کوتیشن کپی شد' : 'کپی متن کوتیشن'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors min-h-[46px]"
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
