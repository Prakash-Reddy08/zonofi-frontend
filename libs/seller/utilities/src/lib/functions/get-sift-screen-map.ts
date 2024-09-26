import { SiftScreenEnum } from '@zonofi/seller-rtk-store';
import { PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';

interface RouteSiftMap {
  [
    key: typeof PRINCIPAL_COMMERCE_APP_ROUTES[keyof typeof PRINCIPAL_COMMERCE_APP_ROUTES]
  ]: SiftScreenEnum;
}

export const routeSiftMap: RouteSiftMap = {
  [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS]:
    SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
};

export const getSiftKey = (pathname: keyof RouteSiftMap): SiftScreenEnum => {
  const currentScreenKey = routeSiftMap[pathname];
  return currentScreenKey;
};
