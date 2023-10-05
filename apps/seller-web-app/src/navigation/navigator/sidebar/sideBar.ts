import { loggedInUserType } from '@zonofi/seller-utilities';
import { cfaSideBarList } from './cfaSideBarList';
import { customerSideBarList } from './customerSideBarList';
import { principalSideBarList } from './principalSideBarList';
import { supportSidebarList } from './supportSideBarList';
// import { superAdminSideBarList } from './superAdminSideBarList';

export const sideBar = (
  loggedInUser: loggedInUserType,
  connectedPOD: string
) => {
  const sidebarMap: Record<loggedInUserType, Array<any>> = {
    cfa: cfaSideBarList,
    distributor: customerSideBarList(connectedPOD),
    principal: principalSideBarList,
    support: supportSidebarList,
    'super-admin': null,
    // "super-admin": superAdminSideBarList,
  };
  return sidebarMap[loggedInUser];
};
