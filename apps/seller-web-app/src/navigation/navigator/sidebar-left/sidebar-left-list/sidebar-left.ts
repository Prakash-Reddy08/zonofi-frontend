import { loggedInUserType } from '@zonofi/seller-utilities';
// import { cfaSideBarList } from './sidebar-left-cfa-list';
import { getSidebarLeftCustomerList } from './sidebar-left-customer-list';
import { sidebarLeftPrincipalList } from './sidebar-left-principal-list';
import { MutableRefObject } from 'react';
import { DtTourSidebarLeftRefs } from '../../base-layout/base-layout-new';
import { getSidebarLeftSupportList } from './sidebar-left-support-list';
// import { principalSideBarList } from './sidebar-left-principal-list';

export const sideBarLeft = (
  loggedInUser: loggedInUserType,
  tourRefs?: DtTourSidebarLeftRefs
) =>
  loggedInUser === 'support'
    ? getSidebarLeftSupportList()
    : loggedInUser === 'cfa'
    ? sidebarLeftPrincipalList
    : loggedInUser === 'distributor'
    ? getSidebarLeftCustomerList(tourRefs)
    : sidebarLeftPrincipalList;
