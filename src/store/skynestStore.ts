import {
  CustomerRecord,
  DroneRecord,
  DroneStatus,
  QuoteCalculation,
  QuoteFormInput,
  QuoteRecord,
  ServiceRecord,
} from '../types/skynest';

const STORAGE_KEYS = {
  SERVICES: 'skynest_services_v1',
  DRONES: 'skynest_drones_v1',
  CUSTOMERS: 'skynest_customers_v1',
  QUOTES: 'skynest_quotes_v1',
  SESSION_USER_ID: 'skynest_session_user_id_v1',
};

export const INITIAL_SERVICES: ServiceRecord[] = [
  {
    id: 'painting',
    name: 'نقاشی ساختمان بلند',
    nameEn: 'Building Painting',
    unit: 'm2',
    unitLabel: 'مترمربع',
    rate: 15,
    minimum: 800,
    requiresHeight: true,
    description: 'پوشش و رنگ‌آمیزی دقیق نمای برج‌ها و ساختمان‌های مرتفع بدون نیاز به داربست.',
  },
  {
    id: 'spraying',
    name: 'سم‌پاشی باغ و مزرعه',
    nameEn: 'Crop Spraying',
    unit: 'hectare',
    unitLabel: 'هکتار',
    rate: 120,
    minimum: 300,
    requiresHeight: false,
    description: 'سم‌پاشی و محلول‌پاشی یکنواخت مزارع و باغات انتاریو با حداقل مصرف آب و سم.',
  },
  {
    id: 'filming',
    name: 'فیلمبرداری مراسم خاص',
    nameEn: 'Event Filming',
    unit: 'hour',
    unitLabel: 'ساعت',
    rate: 250,
    minimum: 500,
    requiresHeight: false,
    description: 'تصویربرداری هوایی سینمایی 4K/8K برای رویدادها، پروژه‌های عمرانی و مراسم.',
  },
  {
    id: 'window-cleaning',
    name: 'شست‌وشوی شیشه‌ی ساختمان بلند',
    nameEn: 'Window Cleaning',
    unit: 'm2',
    unitLabel: 'مترمربع',
    rate: 6,
    minimum: 400,
    requiresHeight: true,
    description: 'شست‌وشوی پرفشار نمای شیشه‌ای برج‌های مسکونی و اداری با آب تصفیه‌شده.',
  },
  {
    id: 'inspection',
    name: 'بازرسی نما و سقف ساختمان',
    nameEn: 'Facade Inspection',
    unit: 'm2',
    unitLabel: 'مترمربع',
    rate: 3,
    minimum: 350,
    requiresHeight: true,
    description: 'تصویربرداری حرارتی و دقیق از ترک‌ها، درزها و سقف بدون ریسک نیروی انسانی.',
  },
  {
    id: 'surveying',
    name: 'نقشه‌برداری زمین و مزرعه',
    nameEn: 'Land Surveying',
    unit: 'hectare',
    unitLabel: 'هکتار',
    rate: 90,
    minimum: 400,
    requiresHeight: false,
    description: 'فتوگرامتری و مدل‌سازی سه‌بعدی RTK با دقت سانتی‌متری برای پروژه‌ها و اراضی.',
  },
  {
    id: 'monitoring',
    name: 'پایش سلامت محصول کشاورزی',
    nameEn: 'Crop Monitoring',
    unit: 'hectare',
    unitLabel: 'هکتار',
    rate: 75,
    minimum: 250,
    requiresHeight: false,
    description: 'اسکن چندطیفی (NDVI) برای تشخیص تنش آبی، آفات و وضعیت رشد محصولات.',
  },
];

export const INITIAL_DRONES: DroneRecord[] = [
  {
    id: 'drone-1',
    model: 'SkyWash Heavy X8',
    skills: ['window-cleaning', 'painting'],
    status: 'ready',
  },
  {
    id: 'drone-2',
    model: 'DJI Matrice 350 RTK',
    skills: ['inspection', 'surveying'],
    status: 'ready',
  },
  {
    id: 'drone-3',
    model: 'DJI Agras T40',
    skills: ['spraying', 'monitoring'],
    status: 'on_mission',
  },
  {
    id: 'drone-4',
    model: 'DJI Inspire 3 Cinema',
    skills: ['filming'],
    status: 'ready',
  },
  {
    id: 'drone-5',
    model: 'SkyCoat Pro M600',
    skills: ['painting', 'inspection'],
    status: 'in_repair',
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'admin-skynest',
    name: 'مدیر اسکای‌نست',
    email: 'admin@skynest.example',
    phone: '416-555-0100',
    password: 'admin123',
    role: 'admin',
    createdAt: '2026-01-01T09:00:00.000Z',
  },
];

export const DRONE_STATUS_LABELS: Record<DroneStatus, string> = {
  ready: 'آماده',
  on_mission: 'در مأموریت',
  in_repair: 'در تعمیر',
};

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCAD(amount: number): string {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPersianDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return isoString;
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return isoString;
  }
}

export function calculateQuote(
  service: ServiceRecord,
  input: QuoteFormInput
): QuoteCalculation {
  const safeSize = Number.isFinite(input.size) && input.size > 0 ? input.size : 0;
  const safeHeight =
    Number.isFinite(input.heightMeters) && input.heightMeters > 0 ? input.heightMeters : 0;
  const safeDistance =
    Number.isFinite(input.distanceKm) && input.distanceKm >= 0 ? input.distanceKm : 0;

  if (safeSize === 0) {
    return {
      rateAtIssue: service.rate,
      minimumAtIssue: service.minimum,
      rawBase: 0,
      appliedMinimum: false,
      baseAmount: 0,
      heightSurchargeApplied: false,
      heightSurcharge: 0,
      travelFeeApplied: false,
      travelFee: 0,
      subtotal: 0,
      hstRate: 0.13,
      hstAmount: 0,
      total: 0,
    };
  }

  // 1. Base = size * rate, never below service minimum (read from Services table)
  const rawBase = round2(safeSize * service.rate);
  const appliedMinimum = rawBase < service.minimum;
  const baseAmount = Math.max(rawBase, service.minimum);

  // 2. Building height over 30 m (for painting, window cleaning, inspection): +15%
  const heightSurchargeApplied = service.requiresHeight && safeHeight > 30;
  const heightSurcharge = heightSurchargeApplied ? round2(baseAmount * 0.15) : 0;

  // 3. Distance over 50 km: +$150 travel fee
  const travelFeeApplied = safeDistance > 50;
  const travelFee = travelFeeApplied ? 150 : 0;

  // 4. Subtotal, Ontario HST 13%, Grand Total
  const subtotal = round2(baseAmount + heightSurcharge + travelFee);
  const hstRate = 0.13;
  const hstAmount = round2(subtotal * hstRate);
  const total = round2(subtotal + hstAmount);

  return {
    rateAtIssue: service.rate,
    minimumAtIssue: service.minimum,
    rawBase,
    appliedMinimum,
    baseAmount,
    heightSurchargeApplied,
    heightSurcharge,
    travelFeeApplied,
    travelFee,
    subtotal,
    hstRate,
    hstAmount,
    total,
  };
}

function readTable<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeTable<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadServices(): ServiceRecord[] {
  return readTable<ServiceRecord>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
}

export function saveServices(services: ServiceRecord[]): void {
  writeTable(STORAGE_KEYS.SERVICES, services);
}

export function loadDrones(): DroneRecord[] {
  return readTable<DroneRecord>(STORAGE_KEYS.DRONES, INITIAL_DRONES);
}

export function saveDrones(drones: DroneRecord[]): void {
  writeTable(STORAGE_KEYS.DRONES, drones);
}

export function loadCustomers(): CustomerRecord[] {
  const customers = readTable<CustomerRecord>(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
  // Ensure seeded demo admin always exists even if cleared or migrated
  const hasAdmin = customers.some(
    (c) => c.email.toLowerCase() === 'admin@skynest.example'
  );
  if (!hasAdmin) {
    const updated = [INITIAL_CUSTOMERS[0], ...customers];
    writeTable(STORAGE_KEYS.CUSTOMERS, updated);
    return updated;
  }
  return customers;
}

export function saveCustomers(customers: CustomerRecord[]): void {
  writeTable(STORAGE_KEYS.CUSTOMERS, customers);
}

export function loadQuotes(): QuoteRecord[] {
  return readTable<QuoteRecord>(STORAGE_KEYS.QUOTES, []);
}

export function saveQuotes(quotes: QuoteRecord[]): void {
  writeTable(STORAGE_KEYS.QUOTES, quotes);
}

export function loadSessionUserId(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.SESSION_USER_ID);
  } catch {
    return null;
  }
}

export function saveSessionUserId(userId: string | null): void {
  try {
    if (userId) {
      localStorage.setItem(STORAGE_KEYS.SESSION_USER_ID, userId);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION_USER_ID);
    }
  } catch {
    // Ignore storage issues
  }
}

export function generateQuoteNumber(existingQuotes: QuoteRecord[]): string {
  const year = 2026;
  const used = new Set(existingQuotes.map((q) => q.quoteNumber));
  let candidate = '';
  for (let i = 0; i < 30; i++) {
    const num = Math.floor(1000 + Math.random() * 9000);
    candidate = `SN-${year}-${num}`;
    if (!used.has(candidate)) return candidate;
  }
  return `SN-${year}-${Date.now().toString().slice(-4)}`;
}

export function formatQuotePlainText(quote: QuoteRecord): string {
  const lines = [
    `اسکای‌نست (SkyNest) — برآورد قیمت خدمات درون`,
    `شماره کوتیشن: ${quote.quoteNumber}`,
    `تاریخ صدور: ${formatPersianDate(quote.createdAt)}`,
    `اعتبار: این کوتیشن ۱۴ روز اعتبار دارد (تا ${formatPersianDate(quote.validUntil)})`,
    `----------------------------------------`,
    `مشتری: ${quote.customerName} (${quote.customerEmail})`,
    `خدمت: ${quote.serviceName}`,
    `اندازه کار: ${quote.size} ${quote.unitLabel}`,
    ...(quote.heightMeters !== null ? [`ارتفاع ساختمان: ${quote.heightMeters} متر`] : []),
    `شهر و فاصله از تورنتو: ${quote.city} (${quote.distanceKm} کیلومتر)`,
    `تاریخ پیشنهادی اجرا: ${quote.preferredDate}`,
    `----------------------------------------`,
    `نرخ پایه در زمان صدور: ${formatCAD(quote.rateAtIssue)} / ${quote.unitLabel} (حداقل ${formatCAD(quote.minimumAtIssue)})`,
    `مبلغ پایه (${quote.size} × ${quote.rateAtIssue}${quote.appliedMinimum ? ' — اعمال حداقل خدمت' : ''}): ${formatCAD(quote.baseAmount)}`,
    ...(quote.heightSurchargeApplied
      ? [`افزایش ارتفاع بالای ۳۰ متر (+۱۵٪): ${formatCAD(quote.heightSurcharge)}`]
      : []),
    ...(quote.travelFeeApplied
      ? [`هزینه ایاب‌وذهاب بالای ۵۰ کیلومتر: ${formatCAD(quote.travelFee)}`]
      : []),
    `جمع جزء (Subtotal): ${formatCAD(quote.subtotal)}`,
    `مالیات HST انتاریو (۱۳٪): ${formatCAD(quote.hstAmount)}`,
    `جمع نهایی (CAD): ${formatCAD(quote.total)}`,
    `----------------------------------------`,
    `تذکر مهم: برآورد اولیه است، قیمت نهایی پس از بررسی محل تعیین می‌شود.`,
    `پرواز فقط با اپراتور دارای مجوز و طبق مقررات Transport Canada انجام می‌شود.`,
    `تماس: hello@skynest.example`,
  ];
  return lines.join('\n');
}
