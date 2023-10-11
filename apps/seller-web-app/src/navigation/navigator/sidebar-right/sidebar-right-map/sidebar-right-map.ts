import { loggedInUserType } from '@zonofi/seller-utilities';
// import { cfaSideBarList } from './sidebar-left-cfa-list';
import { sidebarRightCustomerMap } from './sidebar-right-customer-map';
import { sidebarRightPrincipalMap } from './sidebar-right-principal-map';
import { sidebarRightCFAMap } from './sidebar-right-cfa-map'; 
// import { principalSideBarList } from './sidebar-left-principal-list';

export const sidebarRightMap = (loggedInUser: loggedInUserType) =>
  loggedInUser === 'cfa'
    ? sidebarRightCFAMap
    : loggedInUser === 'distributor'
    ? sidebarRightCustomerMap
    : sidebarRightPrincipalMap;
