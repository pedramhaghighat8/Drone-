import React from 'react';
import {
  Building2,
  Camera,
  Check,
  Droplets,
  Map,
  Paintbrush,
  SearchCheck,
  Sprout,
} from 'lucide-react';
import { DRONE_STATUS_LABELS, formatCAD } from '../store/skynestStore';
import { DroneRecord, ServiceRecord } from '../types/skynest';

interface ServicesGridProps {
  services: ServiceRecord[];
  drones: DroneRecord[];
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

function getServiceIcon(serviceId: string) {
  switch (serviceId) {
    case 'painting':
      return Paintbrush;
    case 'spraying':
      return Sprout;
    case 'filming':
      return Camera;
    case 'window-cleaning':
      return Droplets;
    case 'inspection':
      return SearchCheck;
    case 'surveying':
      return Map;
    case 'monitoring':
      return Building2;
    default:
      return Building2;
  }
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({
  services,
  drones,
  selectedServiceId,
  onSelectService,
}) => {
  return (
    <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-bold text-sky-700 mb-2">
            ۷ خدمت تخصصی · نرخ نمایشی شفاف
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            انتخاب خدمت موردنظر
          </h2>
          <p className="mt-2 text-base sm:text-lg text-slate-600 max-w-2xl">
            روی هر خدمت کلیک کنید تا فرم محاسبه‌گر کوتیشن بر اساس نرخ و واحد همان خدمت
            تنظیم شود.
          </p>
        </div>

        <div className="text-sm font-bold text-slate-800 bg-sky-50 border border-sky-200 rounded-xl px-4 py-3">
          برآورد اولیه است، قیمت نهایی پس از بررسی محل
        </div>
      </div>

      {/* 7 selectable cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service, index) => {
          const Icon = getServiceIcon(service.id);
          const isSelected = service.id === selectedServiceId;
          const matchingDrones = drones.filter((d) => d.skills.includes(service.id));
          const readyCount = matchingDrones.filter((d) => d.status === 'ready').length;

          return (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.id)}
              aria-pressed={isSelected}
              className={`text-right rounded-2xl p-6 transition-all flex flex-col justify-between gap-5 border ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-lg'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-sky-400 hover:bg-sky-50/30'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-sky-500 text-slate-950' : 'bg-sky-50 text-sky-700'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className={isSelected ? 'text-sky-300' : 'text-sky-700'}>
                      نرخ نمایشی
                    </span>
                    <span aria-hidden="true" className="opacity-40">
                      ·
                    </span>
                    <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold leading-snug">{service.name}</h3>
                  <p
                    className={`mt-2 text-sm sm:text-base leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
              </div>

              <div
                className={`pt-4 border-t flex items-center justify-between gap-3 ${
                  isSelected ? 'border-slate-700' : 'border-slate-100'
                }`}
              >
                <div>
                  <div className="text-lg sm:text-xl font-extrabold font-mono-tabular">
                    {formatCAD(service.rate)}{' '}
                    <span
                      className={`text-sm font-medium ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      / {service.unitLabel}
                    </span>
                  </div>
                  <div
                    className={`text-xs sm:text-sm mt-0.5 font-medium ${
                      isSelected ? 'text-sky-200' : 'text-slate-600'
                    }`}
                  >
                    حداقل مبلغ: <span className="font-mono-tabular">{formatCAD(service.minimum)}</span>
                  </div>
                </div>

                <div className="text-left shrink-0">
                  {isSelected ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-300">
                      <Check className="w-4 h-4" />
                      انتخاب شد
                    </span>
                  ) : (
                    <span className="text-sm font-bold text-sky-700">انتخاب</span>
                  )}
                  <div
                    className={`text-xs mt-1 ${
                      isSelected ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {readyCount > 0
                      ? `${readyCount} درون ${DRONE_STATUS_LABELS.ready}`
                      : matchingDrones.length > 0
                        ? `${matchingDrones.length} درون در ناوگان`
                        : 'استعلام ناوگان'}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Reference rate & fleet transparency summary table */}
      <div className="mt-10 bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            جدول تعرفه خدمات — <span className="text-sky-700">نرخ نمایشی</span>
          </h3>
          <span className="text-xs sm:text-sm font-semibold text-slate-600">
            همه مبالغ به دلار کانادا (CAD) پیش از مالیات ۱۳٪ انتاریو است
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm sm:text-base">
            <thead className="bg-slate-50/60 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-5 font-bold">خدمت</th>
                <th className="py-3 px-5 font-bold">واحد اندازه‌گیری</th>
                <th className="py-3 px-5 font-bold">نرخ نمایشی</th>
                <th className="py-3 px-5 font-bold">حداقل سفارش</th>
                <th className="py-3 px-5 font-bold">ضریب ارتفاع (&gt;۳۰متر)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((srv) => (
                <tr
                  key={srv.id}
                  onClick={() => onSelectService(srv.id)}
                  className={`cursor-pointer transition-colors ${
                    srv.id === selectedServiceId ? 'bg-sky-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="py-3.5 px-5 font-bold text-slate-900">{srv.name}</td>
                  <td className="py-3.5 px-5 text-slate-700">{srv.unitLabel}</td>
                  <td className="py-3.5 px-5 font-mono-tabular font-bold text-sky-800">
                    {formatCAD(srv.rate)}
                  </td>
                  <td className="py-3.5 px-5 font-mono-tabular text-slate-800">
                    {formatCAD(srv.minimum)}
                  </td>
                  <td className="py-3.5 px-5 text-slate-600">
                    {srv.requiresHeight ? '۱۵٪ اضافه بالای ۳۰ متر' : 'ندارد'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
