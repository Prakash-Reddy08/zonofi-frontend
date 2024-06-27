import { Location, Product } from '@zonofi/seller-rtk-store';
import { Dayjs } from 'dayjs';

export type ActiveView = 'details' | 'products' | 'slabs' | 'configs';

export interface Slab {
  minOrderQty: string;
  maxOrderQty: string;
  freeQty: string;
  discount: string;
}

export interface SchemeDetails {
  id?: number;
  name: string;
  code: string;
  type: 'freeProduct' | 'discount' | '';
  product: Product | null;
  cfas: Location[];
  startDate: string | Dayjs;
  endDate: string | Dayjs;
  slabs: Slab[];
  customerCodes: string[];
  stateCodes: string[];
}
