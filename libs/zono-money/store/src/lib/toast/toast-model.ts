import { ErrorVariants } from '@zonofi/zono-money-helpers';
import { store } from '../root/ReduxStore.store';

export interface Toast {
  message: string;
  type: ErrorVariants;
  canDisplay: boolean;
  responseStatus: string;
}
