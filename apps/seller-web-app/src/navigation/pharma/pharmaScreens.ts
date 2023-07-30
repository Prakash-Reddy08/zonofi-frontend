import { loggedInUserType } from '@zonofi/seller-utilities';
import { pharmaCfaScreens } from './pharmaCfaScreens';
import { pharmaCustomerScreens } from './pharmaCustomerScreens';
import { pharmaPrincipalScreens } from './pharmaPrincipalScreens';

export const screens = (loggedInUser: loggedInUserType) =>
  loggedInUser === 'cfa'
    ? pharmaCfaScreens
    : loggedInUser === 'distributor'
    ? pharmaCustomerScreens
    : pharmaPrincipalScreens;
