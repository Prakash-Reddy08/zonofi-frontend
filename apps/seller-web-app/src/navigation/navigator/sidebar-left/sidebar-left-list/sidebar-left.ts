import { SidebarLeftCustomerList } from './sidebar-left-customer-list';
import { SidebarLeftPrincipalList } from './sidebar-left-principal-list';
import { getSidebarLeftSupportList } from './sidebar-left-support-list';
import { LoggedInUserType } from '@zonofi/seller-rtk-store';

export const sideBarLeft = (loggedInUser: LoggedInUserType) =>
  loggedInUser === 'support'
    ? getSidebarLeftSupportList()
    : loggedInUser === 'cfa'
    ? SidebarLeftPrincipalList
    : loggedInUser === 'sales'
    ? SidebarLeftPrincipalList.filter(({ key }) => key !== 'reports')
    : loggedInUser === 'distributor'
    ? SidebarLeftCustomerList
    : SidebarLeftPrincipalList;
