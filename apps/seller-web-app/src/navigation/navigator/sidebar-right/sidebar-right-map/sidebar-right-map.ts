import { sidebarRightCustomerMap } from './sidebar-right-customer-map';
import { sidebarRightPrincipalMap } from './sidebar-right-principal-map';
import { sidebarRightCFAMap } from './sidebar-right-cfa-map';
import { LoggedInUserType } from '@zonofi/seller-rtk-store';

export const sidebarRightMap = (loggedInUser: LoggedInUserType) => {
  const sidebarRightSalesMap = { ...sidebarRightCFAMap };
  delete sidebarRightSalesMap.reports;

  return loggedInUser === 'cfa'
    ? sidebarRightCFAMap
    : loggedInUser === 'sales'
    ? Object.fromEntries(
        Object.entries(sidebarRightCFAMap).filter(([k, _]) => k !== 'reports')
      )
    : loggedInUser === 'distributor'
    ? sidebarRightCustomerMap
    : sidebarRightPrincipalMap;
};
