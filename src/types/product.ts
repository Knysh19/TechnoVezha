export interface ProductSpecifications {
  engine?: string;
  maxSpeed?: string;
  battery?: string;
  range?: string;
  payload?: string;
  brakes?: string;
  display?: string;
  wheels?: string;
  lighting?: string;
  suspension?: string;
  speedModes?: string;
  additional?: string;
  frame?: string;
  pas?: string;
  transmission?: string;
}

export interface SpecificationItem {
  label: string;
  value: string;
}

export interface ProductFilters {
  motorPowerW: number | null;
  maxSpeedKmh: number | null;
  rangeKm: number | null;
  payloadKg: number | null;
  batteryVoltageV: number | null;
  batteryCapacityAh: number | null;
}

export interface Product {
  id: number;
  name: string;
  url: string;
  category: string;
  price: number | null;
  currency: string;
  description: string;
  specifications: ProductSpecifications;
  specificationsList: SpecificationItem[];
  filters: ProductFilters;
  images: string[];
  youtubeUrl: string | null;
}

export interface DerivedProductFilters {
  motorPowerW: number | null;
  maxSpeedKmh: number | null;
  rangeKm: number | null;
  payloadKg: number | null;
  batteryVoltageV: number | null;
  batteryCapacityAh: number | null;
}
