import { loggedInUserType } from '@zonofi/seller-utilities';
// import { cfaSideBarList } from './sidebar-left-cfa-list';
import { getSidebarLeftCustomerList } from './sidebar-left-customer-list';
import { getSidebarLeftPrincipalList } from './sidebar-left-principal-list';
import { MutableRefObject } from 'react';
import { DtTourSidebarLeftRefs } from '../../base-layout/base-layout-new';
import { getSidebarLeftSupportList } from './sidebar-left-support-list';
// import { principalSideBarList } from './sidebar-left-principal-list';

export const sideBarLeft = (
  loggedInUser: loggedInUserType,
  tourRefs?: DtTourSidebarLeftRefs,
  isPharmConnect?: boolean
) =>
  loggedInUser === 'support'
    ? getSidebarLeftSupportList()
    : loggedInUser === 'cfa'
    ? getSidebarLeftPrincipalList(isPharmConnect)
    : loggedInUser === 'distributor'
    ? getSidebarLeftCustomerList(tourRefs, isPharmConnect)
    : getSidebarLeftPrincipalList(isPharmConnect);
