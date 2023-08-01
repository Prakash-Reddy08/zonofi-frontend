import { loggedInUserType } from '@zonofi/seller-utilities';
import { cfaSideBarList } from './cfaSideBarList';
import { customerSideBarList } from './customerSideBarList';
import { principalSideBarList } from './principalSideBarList';

export const sideBar = (loggedInUser: loggedInUserType) =>
  loggedInUser === 'cfa'
    ? cfaSideBarList
    : loggedInUser === 'distributor'
    ? customerSideBarList
    : principalSideBarList;
