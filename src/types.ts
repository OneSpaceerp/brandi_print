export type PrintFinish =
  | 'Matte Cotton'
  | 'Solar Gold Foil'
  | 'Cobalt Edge-Paint'
  | 'Raised Spot UV'
  | 'Soft-Touch Velvet';

export interface PrintProduct {
  id: string;
  slug: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  dimensionsMm: string;
  bleedMm: number;
  minDpi: number;
  baseUnitPrice: number;
  setupFee: number;
  standardDays: number;
  rushDays: number;
  supportedGsm: number[];
  supportedFinishes: PrintFinish[];
  quantityTiers: number[];
  featured: boolean;
}

export interface QuoteBreakdown {
  quantity: number;
  gsm: number;
  finish: PrintFinish;
  turnaroundMode: 'standard' | 'rush';
  setupFee: number;
  subtotalPrint: number;
  unitPrice: number;
  totalPrice: number;
  volumeSavingsPercent: number;
  estimatedDays: number;
  estimatedShipDate: string;
}

export interface PreflightCheckItem {
  id: string;
  label: string;
  value: string;
  status: 'pass' | 'advisory' | 'needs-attention';
  plainExplanation: string;
}

export interface PreflightReport {
  fileName: string;
  effectiveDpi: number;
  overall: 'pass' | 'advisory' | 'needs-attention';
  visorMood: 'delighted' | 'calibrating';
  summary: string;
  checks: PreflightCheckItem[];
}

export interface PortfolioCase {
  id: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  paperStock: string;
  finishSpec: string;
  colorSystem: string;
  turnaround: string;
  impactMetric: string;
  palette: string[];
}

export interface PressOrder {
  id: number;
  reference: string;
  customer_name: string;
  customer_email: string;
  organization: string;
  product_id: string;
  product_name: string;
  quantity: number;
  gsm: number;
  finish: string;
  turnaround_mode: string;
  artwork_title: string;
  preflight_dpi: number;
  preflight_status: string;
  notes: string;
  unit_price: number;
  total_price: number;
  press_stage: string;
  estimated_ship_date: string;
  created_at: string;
}

export interface StudioAccount {
  email: string;
  displayName: string;
  backupCodes: string[];
}
