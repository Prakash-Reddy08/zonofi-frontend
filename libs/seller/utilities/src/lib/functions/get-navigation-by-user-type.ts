import { CFA_COMMERCE_APP_ROUTES, CUSTOMER_COMMERCE_APP_ROUTES, PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { useCallback } from 'react';


export const useNavigateByUserType = () => {

  const navigateByUserType = useCallback(
    (
      loggedInUserType: 'principal' | 'distributor' | 'cfa',
      selectedPrincipal: string,
      location: any,
      routeKey: string
    ): any => {
      const userTypeToRoutesMap: any = {
        'principal': PRINCIPAL_COMMERCE_APP_ROUTES,
        'distributor': CUSTOMER_COMMERCE_APP_ROUTES,
        'cfa': CFA_COMMERCE_APP_ROUTES,
      };

      const routeObj = userTypeToRoutesMap[loggedInUserType];
      if (!routeObj) return null;

      let route = routeObj[routeKey]?.path;
      if (loggedInUserType === 'distributor') {
        const routeMethod = routeObj[routeKey]?.method;
        if (!routeMethod) return null;

        route = selectedPrincipal ? routeMethod(selectedPrincipal) : routeMethod();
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
