export type ServiceUnit = 'm2' | 'hectare' | 'hour';

export interface ServiceRecord {
  id: string;
  name: string;
  nameEn: string;
  unit: ServiceUnit;
  unitLabel: string;
  rate: number;
  minimum: number;
  requiresHeight: boolean;
  description: string;
}

export type DroneStatus = 'ready' | 'on_mission' | 'in_repair';

export interface DroneRecord {
  id: string;
  model: string;
  skills: string[]; // service IDs
  status: DroneStatus;
}

export type UserRole = 'customer' | 'admin';

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

export interface QuoteFormInput {
  serviceId: string;
  size: number;
  heightMeters: number;
  city: string;
  distanceKm: number;
  preferredDate: string;
}

export interface QuoteCalculation {
  rateAtIssue: number;
  minimumAtIssue: number;
  rawBase: number;
  appliedMinimum: boolean;
  baseAmount: number;
  heightSurchargeApplied: boolean;
  heightSurcharge: number;
  travelFeeApplied: boolean;
  travelFee: number;
  subtotal: number;
  hstRate: number;
  hstAmount: number;
  total: number;
}

export interface QuoteRecord extends QuoteCalculation {
  id: string;
  quoteNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  unitLabel: string;
  size: number;
  heightMeters: number | null;
  city: string;
  distanceKm: number;
  preferredDate: string;
  status: string;
  createdAt: string;
  validUntil: string;
}
