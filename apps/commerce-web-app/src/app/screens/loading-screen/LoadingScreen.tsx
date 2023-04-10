import { dispatch, getActiveOrder, updateAppParams, useAppSelector } from '@zonofi/seller-rtk-store';
import React from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';

export const LoadingScreen: React.FC = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const activeOrder = useAppSelector(getActiveOrder);

  React.useEffect(() => {
    dispatch(
      updateAppParams({
        route: location?.pathname?.split('/').pop(),
        queryParams: searchParams.get('oid'),
        cartCount: activeOrder?.totalQuantity || 0
      })
    );
  }, [location, activeOrder?.totalQuantity]);

  return null;
};
