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
  [PRINCIPAL_COMMERCE_APP_ROUTES.INVOICE_REPORTS]:
    SiftScreenEnum.INVOICE_REPORTS,
  [PRINCIPAL_COMMERCE_APP_ROUTES.SALES_TEAM_CHECKIN_REPORTS]:
    SiftScreenEnum.SALES_TEAM_CHECKINS_REPORT,
  [PRINCIPAL_COMMERCE_APP_ROUTES.PRODUCT_PERFORMACE_REPORTS]:
    SiftScreenEnum.PRODUCT_PERFORMANCE_REPORTS,
  [PRINCIPAL_COMMERCE_APP_ROUTES.PAYMENT_REPORTS]:
    SiftScreenEnum.PAYMENTS_REPORT,
  [PRINCIPAL_COMMERCE_APP_ROUTES.CFA_REPORTS]: SiftScreenEnum.SUPPLY_TRACKER,
  [PRINCIPAL_COMMERCE_APP_ROUTES.ORDER_REPORTS]: SiftScreenEnum.ORDER_DETAILS_REPORT,
};

export const getSiftKey = (pathname: keyof RouteSiftMap): SiftScreenEnum => {
  const currentScreenKey = routeSiftMap[pathname];
  return currentScreenKey;
};
