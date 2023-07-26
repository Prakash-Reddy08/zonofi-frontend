import { pharmaCfaScreens } from './pharmaCfaScreens';
import { pharmaCustomerScreens } from './pharmaCustomerScreens';

export const screens = (isCfa: boolean) =>
  isCfa ? pharmaCfaScreens : pharmaCustomerScreens;
