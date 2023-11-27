import { loggedInUserType } from '@zonofi/seller-utilities';
import { getSidebarLeftCustomerList } from './sidebar-left-customer-list';
import { sidebarLeftPrincipalList } from './sidebar-left-principal-list';
import React from 'react';
import { DtTourSidebarLeftRefs } from '../../base-layout/base-layout-new';
import { getSidebarLeftSupportList } from './sidebar-left-support-list';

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
