export interface NavLink {
  id: string;
  label: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  priceFrequency?: string;
  features: string[];
  isLimitedTime: boolean;
  validMonths?: number[]; // 0 for Jan, ..., 6 for July
  highlight?: boolean;
  ctaText?: string;
}

export interface ScheduleEntry {
  day: string;
  time: string;
  className: string; // 'className' instead of 'class' to avoid conflict
  instructor: string;
}
