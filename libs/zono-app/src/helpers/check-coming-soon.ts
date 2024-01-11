import { getUserData, store } from '@zonofi/seller-rtk-store';
import { getConfigValue } from './get-config-value';

export const checkComingSoon = () => {
  if (getConfigValue('ENV') === 'uat') {
    const userId = getUserData(store.getState())?.id;
    const activeUserIds = getConfigValue('ACTIVE_USER_IDS').split(',');
    return !activeUserIds.includes(userId);
  }
  return true;
};
