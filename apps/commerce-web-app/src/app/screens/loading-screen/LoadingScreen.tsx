import { dispatch, updateAppParams } from '@zonofi/seller-rtk-store';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import { useLocation, useSearchParams } from 'react-router-dom';

export const LoadingScreen: React.FC = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  React.useEffect(() => {
    dispatch(
      updateAppParams({
        route: location?.pathname.split('/').pop(),
        queryParams: searchParams.get('oid'),
      })
    );
  }, [location]);

  return null;
};
