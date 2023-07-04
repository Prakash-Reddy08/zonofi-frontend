import {
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TableKey } from '@zonofi/shared';

export const tableConfigSelector = (screen: string) => {
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);

  let loginType = 'customer';
  if (pricipalWorkspaceDetails?.type === 'S') {
    loginType = 'principal';
  }
  if (pricipalWorkspaceDetails.isCfa) {
    loginType = 'cfa';
  }

  let config;
  let configKey: TableKey;

  if (screen === 'schemes') {
    if (loginType === 'principal') {
      configKey = 'principalSchemes';
    } else if (loginType === 'cfa') {
      configKey = 'cfaSchemes';
    } else {
      configKey = 'customerSchemes';
    }
  } else if (screen === 'orders') {
    if (loginType === 'principal') {
      configKey = 'principalOrders';
    } else if (loginType === 'cfa') {
      configKey = 'cfaOrders';
    } else {
      configKey = 'customerOrders';
    }
  }
  // else if (screen === 'customers') {
  //   if (loginType === 'principal') {
  //     configKey = 'principalCustomers';
  //   } else if (loginType === 'cfa') {
  //     configKey = 'cfaCustomers';
  //   }
  // }

  console.log("loginType: ", loginType)
  //@ts-ignore
  console.log("configKey: ", configKey)
  //@ts-ignore
  config = useAppSelector(getConfigByTableKey(configKey));

  return config;
};
