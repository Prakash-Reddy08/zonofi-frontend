import React, { useEffect } from 'react';
import { useAppSelector } from '../root';
import { Location, NavigateFunction } from 'react-router-dom';
import { ALL_ROUTES, PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import { getAppliedFiltersByScreen, SiftScreenEnum } from '../filter';

export const routeSiftMap = {
  [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS]:
    SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
};

export const useApplySiftFromReduxStore = (
  location: Location,
  navigate: NavigateFunction
) => {
  const currentScreenShiftKey = routeSiftMap[location.pathname];

  const siftParams = useAppSelector(
    getAppliedFiltersByScreen(currentScreenShiftKey)
  );

  useEffect(() => {
    if (siftParams && typeof siftParams === 'object') {
      const searchParams = new URLSearchParams(location.search);

      Object.entries(siftParams).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            // Clear existing values for this key
            searchParams.delete(key);
            // Add each item individually
            value.forEach((item) => {
              searchParams.append(key, item.toString());
            });
          } else if (typeof value === 'object') {
            // For non-array objects, still use JSON.stringify
            searchParams.set(key, JSON.stringify(value));
          } else {
            searchParams.set(key, value.toString());
          }
        } else {
          searchParams.delete(key);
        }
      });

      const newSearch = searchParams.toString();
      if (newSearch !== location.search.slice(1)) {
        navigate(`${location.pathname}?${newSearch}`, { replace: true });
      }
    }
  }, [siftParams, location.pathname, navigate]);
};
