import React, { useEffect, useState } from 'react';
import { CheckCircle2, Database, Plus, Save, ShieldAlert } from 'lucide-react';
import { DRONE_STATUS_LABELS, formatCAD, formatPersianDate } from '../store/skynestStore';
import {
  CustomerRecord,
  DroneRecord,
  DroneStatus,
  QuoteRecord,
  ServiceRecord,
} from '../types/skynest';

interface AdminPanelProps {
  services: ServiceRecord[];
  drones: DroneRecord[];
  customers: CustomerRecord[];
  quotes: QuoteRecord[];
  onSaveServices: (updated: ServiceRecord[]) => void;
  onSaveDrones: (updated: DroneRecord[]) => void;
  onInspectQuote: (quote: QuoteRecord) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  services,
  drones,
  customers,
  quotes,
  onSaveServices,
  onSaveDrones,
  onInspectQuote,
}) => {
  const [draftServices, setDraftServices] = useState<ServiceRecord[]>(services);
  const [draftDrones, setDraftDronesState] = useState<DroneRecord[]>(drones);
  const [servicesSavedMsg, setServicesSavedMsg] = useState(false);
  const [dronesSavedMsg, setDronesSavedMsg] = useState(false);

  // New drone form state
  const [newDroneModel, setNewDroneModel] = useState('');
  const [newDroneSkills, setNewDroneSkills] = useState<string[]>(['window-cleaning']);
  const [newDroneStatus, setNewDroneStatus] = useState<DroneStatus>('ready');
  const [droneFormError, setDroneFormError] = useState<string | null>(null);

  useEffect(() => {
    setDraftServices(services);
  }, [services]);

  useEffect(() => {
    setDraftDronesState(drones);
  }, [drones]);

  const handleServiceFieldChange = (
    id: string,
    field: 'rate' | 'minimum',
    value: number
  ) => {
    const safeVal = Number.isFinite(value) && value >= 0 ? value : 0;
    setDraftServices((prev) =>
      prev.map((srv) => (srv.id === id ? { ...srv, [field]: safeVal } : srv))
    );
    setServicesSavedMsg(false);
  };

  const handleSaveRates = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveServices(draftServices);
    setServicesSavedMsg(true);
    setTimeout(() => setServicesSavedMsg(false), 4000);
  };

  const handleDroneStatusChange = (droneId: string, status: DroneStatus) => {
    setDraftDronesState((prev) =>
      prev.map((d) => (d.id === droneId ? { ...d, status } : d))
    );
    setDronesSavedMsg(false);
  };

  const handleSaveFleet = () => {
    onSaveDrones(draftDrones);
    setDronesSavedMsg(true);
    setTimeout(() => setDronesSavedMsg(false), 3500);
  };

  const toggleNewDroneSkill = (serviceId: string) => {
    setNewDroneSkills((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleAddDrone = (e: React.FormEvent) => {
    e.preventDefault();
    setDroneFormError(null);
    if (!newDroneModel.trim()) {
      setDroneFormError('لطفاً نام و مدل درون را وارد کنید.');
      return;
    }
    if (newDroneSkills.length === 0) {
      setDroneFormError('حداقل یک مهارت خدماتی برای درون انتخاب کنید.');
      return;
    }
    const newDrone: DroneRecord = {
      id: `drone-${Date.now()}`,
      model: newDroneModel.trim(),
      skills: newDroneSkills,
      status: newDroneStatus,
    };
    const updated = [...draftDrones, newDrone];
    setDraftDronesState(updated);
    onSaveDrones(updated);
    setNewDroneModel('');
    setNewDroneSkills(['window-cleaning']);
    setNewDroneStatus('ready');
    setDronesSavedMsg(true);
    setTimeout(() => setDronesSavedMsg(false), 3500);
  };

  const serviceNameMap = new Map(services.map((s) => [s.id, s.name]));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header & Storage Transparency Warning */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-sky-700 mb-1">
              مدیریت تعرفه‌ها، ناوگان و گزارش‌ها (حساب نمایشی مدیر)
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              پنل مدیریت اسکای‌نست
            </h1>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-amber-950">
          <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-sm sm:text-base font-bold leading-relaxed">
            ذخیره‌سازی نمایشی در حافظه‌ی مرورگر (localStorage) انجام می‌شود؛ نسخه‌ی واقعی
            دیتابیس واقعی و دسترسی فقط برای مدیر می‌خواهد.
          </div>
        </div>
      </div>

      {/* 1. Services Rate Table */}
      <form
        onSubmit={handleSaveRates}
        className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
      >
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              جدول خدمات و نرخ‌ها — <span className="text-sky-700">نرخ نمایشی</span>
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              با ذخیره‌ی نرخ جدید، کوتیشن‌های تازه فوری با قیمت جدید محاسبه می‌شوند؛
              کوتیشن‌های قبلی مشتریان قیمت روز صدورشان را حفظ می‌کنند.
            </p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-extrabold text-white bg-slate-900 hover:bg-sky-700 rounded-xl transition-colors shrink-0 min-h-[46px]"
          >
            <Save className="w-4 h-4" />
            <span>ذخیره نرخ‌های خدمات</span>
          </button>
        </div>

        {servicesSavedMsg && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>
              تغییرات نرخ خدمات ذخیره شد. محاسبه‌گر کوتیشن از این لحظه از نرخ جدید استفاده
              می‌کند.
            </span>
          </div>
        )}

        <div className="overflow-x-auto mt-2">
          <table className="w-full text-right text-sm sm:text-base">
            <thead className="bg-slate-50/70 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5 font-bold">نام خدمت</th>
                <th className="py-3.5 px-5 font-bold">واحد</th>
                <th className="py-3.5 px-5 font-bold">نرخ واحد (CAD)</th>
                <th className="py-3.5 px-5 font-bold">حداقل مبلغ (CAD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {draftServices.map((srv) => (
                <tr key={srv.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-5 font-bold text-slate-900">{srv.name}</td>
                  <td className="py-3.5 px-5 text-slate-600">{srv.unitLabel}</td>
                  <td className="py-3 px-5">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      aria-label={`نرخ ${srv.name}`}
                      value={srv.rate}
                      onChange={(e) =>
                        handleServiceFieldChange(srv.id, 'rate', Number(e.target.value))
                      }
                      className="w-32 px-3 py-2 font-mono-tabular font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:bg-white"
                    />
                  </td>
                  <td className="py-3 px-5">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      aria-label={`حداقل ${srv.name}`}
                      value={srv.minimum}
                      onChange={(e) =>
                        handleServiceFieldChange(srv.id, 'minimum', Number(e.target.value))
                      }
                      className="w-36 px-3 py-2 font-mono-tabular font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:bg-white"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </form>

      {/* 2. Drones Table & Add New Drone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Drones Table */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">جدول درون‌ها (ناوگان)</h2>
              <p className="text-sm text-slate-600 mt-0.5">
                تغییر وضعیت عملیاتی درون‌ها و ذخیره
              </p>
            </div>
            <button
              type="button"
              onClick={handleSaveFleet}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-extrabold text-white bg-slate-900 hover:bg-sky-700 rounded-xl transition-colors min-h-[42px]"
            >
              <Save className="w-4 h-4" />
              <span>ذخیره وضعیت ناوگان</span>
            </button>
          </div>

          {dronesSavedMsg && (
            <div className="mx-6 mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>تغییرات جدول درون‌ها ذخیره شد.</span>
            </div>
          )}

          <div className="overflow-x-auto mt-2">
            <table className="w-full text-right text-sm sm:text-base">
              <thead className="bg-slate-50/70 text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-5 font-bold">نام و مدل</th>
                  <th className="py-3 px-5 font-bold">مهارت‌ها</th>
                  <th className="py-3 px-5 font-bold">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {draftDrones.map((drone) => (
                  <tr key={drone.id}>
                    <td className="py-3.5 px-5 font-bold text-slate-900" dir="ltr">
                      <span className="block text-right">{drone.model}</span>
                    </td>
                    <td className="py-3.5 px-5 text-xs sm:text-sm text-slate-700">
                      {drone.skills
                        .map((skillId) => serviceNameMap.get(skillId) ?? skillId)
                        .join(' · ')}
                    </td>
                    <td className="py-3 px-5">
                      <select
                        aria-label={`وضعیت ${drone.model}`}
                        value={drone.status}
                        onChange={(e) =>
                          handleDroneStatusChange(drone.id, e.target.value as DroneStatus)
                        }
                        className="px-3 py-2 text-sm font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600"
                      >
                        <option value="ready">{DRONE_STATUS_LABELS.ready}</option>
                        <option value="on_mission">{DRONE_STATUS_LABELS.on_mission}</option>
                        <option value="in_repair">{DRONE_STATUS_LABELS.in_repair}</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add New Drone Form */}
        <form
          onSubmit={handleAddDrone}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
        >
          <h3 className="text-lg font-extrabold text-slate-900">افزودن درون جدید</h3>

          {droneFormError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-semibold">
              {droneFormError}
            </div>
          )}

          <div>
            <label
              htmlFor="new-drone-model"
              className="block text-sm font-bold text-slate-800 mb-1.5"
            >
              نام و مدل درون
            </label>
            <input
              id="new-drone-model"
              type="text"
              value={newDroneModel}
              onChange={(e) => setNewDroneModel(e.target.value)}
              placeholder="مثلاً SkySpray Heavy M30"
              className="w-full px-3.5 py-3 text-base bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:bg-white"
            />
          </div>

          <div>
            <span className="block text-sm font-bold text-slate-800 mb-2">
              مهارت‌ها (خدمات قابل انجام)
            </span>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {services.map((srv) => (
                <label
                  key={srv.id}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-800 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={newDroneSkills.includes(srv.id)}
                    onChange={() => toggleNewDroneSkill(srv.id)}
                    className="w-4 h-4 accent-sky-600 rounded"
                  />
                  <span>{srv.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="new-drone-status"
              className="block text-sm font-bold text-slate-800 mb-1.5"
            >
              وضعیت اولیه
            </label>
            <select
              id="new-drone-status"
              value={newDroneStatus}
              onChange={(e) => setNewDroneStatus(e.target.value as DroneStatus)}
              className="w-full px-3.5 py-3 text-base font-bold bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600"
            >
              <option value="ready">{DRONE_STATUS_LABELS.ready}</option>
              <option value="on_mission">{DRONE_STATUS_LABELS.on_mission}</option>
              <option value="in_repair">{DRONE_STATUS_LABELS.in_repair}</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 text-base font-extrabold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors min-h-[48px]"
          >
            <Plus className="w-5 h-5" />
            <span>افزودن به جدول درون‌ها و ذخیره</span>
          </button>
        </form>
      </div>

      {/* 3. Customers & Quotes Data Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <Database className="w-4 h-4 text-sky-700" />
            <h2 className="text-lg font-extrabold text-slate-900">
              جدول مشتریان ({customers.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="bg-slate-50/70 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-bold">نام</th>
                  <th className="py-3 px-4 font-bold">ایمیل</th>
                  <th className="py-3 px-4 font-bold">نقش</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 px-4 font-bold text-slate-900">{c.name}</td>
                    <td className="py-3 px-4 font-mono-tabular text-slate-600" dir="ltr">
                      <span className="block text-right">{c.email}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {c.role === 'admin' ? 'مدیر' : 'مشتری'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <Database className="w-4 h-4 text-sky-700" />
            <h2 className="text-lg font-extrabold text-slate-900">
              جدول کل کوتیشن‌های صادرشده ({quotes.length})
            </h2>
          </div>
          {quotes.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              هنوز کوتیشنی ثبت نشده است.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead className="bg-slate-50/70 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold">شماره</th>
                    <th className="py-3 px-4 font-bold">مشتری</th>
                    <th className="py-3 px-4 font-bold">خدمت</th>
                    <th className="py-3 px-4 font-bold">تاریخ</th>
                    <th className="py-3 px-4 font-bold">مبلغ صادرشده</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quotes.map((q) => (
                    <tr
                      key={q.id}
                      onClick={() => onInspectQuote(q)}
                      className="cursor-pointer hover:bg-sky-50/60 transition-colors"
                    >
                      <td className="py-3 px-4 font-mono-tabular font-bold text-slate-900">
                        {q.quoteNumber}
                      </td>
                      <td className="py-3 px-4 text-slate-800">{q.customerName}</td>
                      <td className="py-3 px-4 text-slate-700">{q.serviceName}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {formatPersianDate(q.createdAt)}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular font-bold text-sky-800">
                        {formatCAD(q.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
