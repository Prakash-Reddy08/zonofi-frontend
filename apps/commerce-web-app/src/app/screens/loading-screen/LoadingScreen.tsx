import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { View } from 'react-native';
import { ROUTES } from '../../navigation';
import { getAppParams, useAppSelector } from '@zonofi/seller-rtk-store';

export const LoadingScreen: React.FC = () => {
  const navigate = useNavigate();
  const appParams = useAppSelector(getAppParams);

  React.useEffect(() => {
    navigateToRoute(appParams?.route, appParams.queryParams);
  }, [appParams]);

  const navigateToRoute = (route: string, queryParams) => {
    switch (route) {
      case ROUTES.ORDER_DETAILS_SCREEN:
        navigate(`${ROUTES.ORDER_DETAILS_SCREEN}?${queryParams}`);
        break;
      case ROUTES.EMPTY_ORDERS_SCREEN:
        navigate(`${ROUTES.EMPTY_ORDERS_SCREEN}?${queryParams}`);
        break;
      case ROUTES.SCHEMES_SCREEN:
        navigate(`${ROUTES.SCHEMES_SCREEN}`);
        break;
      case ROUTES.CREATE_SCHEMES_SCREEN:
        navigate(`${ROUTES.CREATE_SCHEMES_SCREEN}`);
        break;
      case ROUTES.LEDGER_SCREEN:
        navigate(`${ROUTES.LEDGER_SCREEN}`);
        break;
      case ROUTES.PRODUCTS_SCREEN:
        navigate(`${ROUTES.PRODUCTS_SCREEN}`);
        break;
      default:
        navigate(`${ROUTES.ORDER_LIST}`);
    }
  };

  return (
    <LinearGradientCard>
      <View style={{ height: '100vh' }}>
        <LoadingSpinner size={'large'} />
      </View>
    </LinearGradientCard>
  );
};
