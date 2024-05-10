// import { cfaSideBarList } from './sidebar-left-cfa-list';
import { getSidebarLeftCustomerList } from './sidebar-left-customer-list';
import { getSidebarLeftPrincipalList } from './sidebar-left-principal-list';
import { DtTourSidebarLeftRefs } from '../../base-layout/base-layout-new';
import { getSidebarLeftSupportList } from './sidebar-left-support-list';
import { LoggedInUserType } from '@zonofi/seller-rtk-store';
// import { principalSideBarList } from './sidebar-left-principal-list';

export const sideBarLeft = (
  loggedInUser: LoggedInUserType,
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
