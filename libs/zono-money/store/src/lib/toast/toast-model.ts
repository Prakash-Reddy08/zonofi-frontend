import { ErrorVariants } from '@zonofi/shared';

export interface Toast {
  message: string;
  type: ErrorVariants;
  canDisplay: boolean;
  responseStatus: string;
}
