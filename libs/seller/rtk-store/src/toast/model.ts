import { ErrorVariants } from '@zonofi/zono-money-helpers';

export interface Toast {
  message: string;
  type: ErrorVariants;
  canDisplay: boolean;
  responseStatus: string;
}
