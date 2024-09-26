import React, { useEffect } from 'react';
import { Location, NavigateFunction } from 'react-router-dom';
import { PRINCIPAL_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import {
  dispatch,
  getAppliedFiltersByScreen,
  SiftScreenEnum,
  updateAppliedFiltersByScreenAndValue,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
// import { routeSiftMap } from '@zonofi/seller-utilities';

interface RouteSiftMap {
  [
    key: typeof PRINCIPAL_COMMERCE_APP_ROUTES[keyof typeof PRINCIPAL_COMMERCE_APP_ROUTES]
  ]: SiftScreenEnum;
}

const routeSiftMap: RouteSiftMap = {
  [PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMER_PERFORMACE_REPORTS]:
    SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
};


export const useApplySiftFromReduxStore = (
  location: Location,
  navigate: NavigateFunction
) => {
  const currentScreenShiftKey = routeSiftMap[location.pathname];

  const siftParams = {};

  //   useAppSelector(
  //   getAppliedFiltersByScreen(currentScreenShiftKey)
  // );
  const searchParams = new URLSearchParams(location.search);
  useEffect(() => {
    const isCurrentPathInSiftMap = routeSiftMap[location.pathname];
    if (!siftParams && isCurrentPathInSiftMap) {
      const urlParamsObject: Record<string, string[]> = {};

      for (const [key, value] of searchParams.entries()) {
        if (urlParamsObject[key]) {
          urlParamsObject[key].push(value);
        } else {
          urlParamsObject[key] = [value];
        }
      }

      dispatch(
        updateAppliedFiltersByScreenAndValue({
          screen: currentScreenShiftKey,
          value: urlParamsObject,
        })
      );
    }

    if (
      siftParams &&
      typeof siftParams === 'object' &&
      isCurrentPathInSiftMap
    ) {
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
  }, [siftParams, location.pathname]);
};;
