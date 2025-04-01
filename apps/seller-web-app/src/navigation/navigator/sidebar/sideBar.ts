import { cfaSideBarList } from './cfaSideBarList';
import { customerSideBarList } from './customerSideBarList';
import { principalSideBarList } from './principalSideBarList';
import { supportSidebarList } from './supportSideBarList';
import { superAdminSideBarList } from './superAdminSideBarList';
import { LoggedInUserType } from '@zonofi/seller-rtk-store';
import { newMemberChecklist } from './newMemberSidebarList';

export const sideBar = (
  loggedInUser: LoggedInUserType,
  connectedPOD: string
) => {
  const sidebarMap: Record<LoggedInUserType, Array<any>> = {
    sales: principalSideBarList,
    cfa: cfaSideBarList,
    distributor: customerSideBarList(connectedPOD),
    principal: principalSideBarList,
    support: supportSidebarList,
    'super-admin': superAdminSideBarList,
    'new-member': newMemberChecklist,
  };
  return sidebarMap[loggedInUser];
};
