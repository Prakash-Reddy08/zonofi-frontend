import { loggedInUserType } from '@zonofi/seller-utilities';
// import { cfaSideBarList } from './sidebar-left-cfa-list';
import { sidebarLeftCustomerList } from './sidebar-left-customer-list';
import { sidebarLeftPrincipalList } from './sidebar-left-principal-list';
// import { principalSideBarList } from './sidebar-left-principal-list';

export const sideBarLeft = (loggedInUser: loggedInUserType) =>
  loggedInUser === 'cfa'
    ? sidebarLeftPrincipalList
    : loggedInUser === 'distributor'
    ? sidebarLeftCustomerList
    : sidebarLeftPrincipalList;
