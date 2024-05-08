import { LoggedInUserType } from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { useCallback } from 'react';

export const useNavigateByUserType = () => {
  const navigateByUserType = useCallback(
    (
      loggedInUserType: LoggedInUserType,
      params: any[],
      location: any,
      routeKey: string
    ): any => {
      const userTypeToRoutesMap: any = {
        principal: PRINCIPAL_COMMERCE_APP_ROUTES,
        distributor: CUSTOMER_COMMERCE_APP_ROUTES,
        cfa: CFA_COMMERCE_APP_ROUTES,
      };

      const routeObj = userTypeToRoutesMap[loggedInUserType];

      if (!routeObj) return null;

      let route =
        loggedInUserType === 'distributor'
          ? routeObj[routeKey]?.path
          : routeObj[routeKey];
      if (loggedInUserType === 'distributor') {
        const routeMethod = routeObj[routeKey]?.method;
        if (!routeMethod) return null;
        const cleanedParams = params?.filter(
          (param) => param !== undefined && param !== ''
        );
        route = routeMethod(...cleanedParams);
      }

      if (!route) return null;

      return {
        route,
        state: { ...location.state, parentPath: location.pathname },
      };
    },
    []
  );

  return navigateByUserType;
};
