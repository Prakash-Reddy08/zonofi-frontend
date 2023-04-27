import { dispatch, updateAppParams } from '@zonofi/seller-rtk-store';
import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRoute } from '@react-navigation/native';

export const LoadingScreen: React.FC = () => {
  const Route = useRoute()

  const [searchParams] = useSearchParams();
  React.useEffect(() => {
    dispatch(
      updateAppParams({
        route: Route.name,
        queryParams: searchParams.get('oid'),
      })
    );
  }, [Route.name]);

  return null;
};
