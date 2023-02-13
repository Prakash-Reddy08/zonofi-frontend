import {
  LinearGradientCard,
  LoadingSpinner,
  SharedDataContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { View } from 'react-native';
import { ROUTES } from '../../navigation';

export const LoadingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { sharedContext } = useContext(SharedDataContext);

  // React.useEffect(() => {
  //   navigateToRoute(sharedContext?.route);
  // }, [sharedContext?.route]);

  // const navigateToRoute = (route: string) => {
  //   switch (route) {
  //     case ROUTES.ORDER_DETAILS_SCREEN:
  //       navigate(`${ROUTES.ORDER_DETAILS_SCREEN}?${sharedContext?.orderId}`);
  //       break;
  //     case ROUTES.EMPTY_ORDERS_SCREEN:
  //       navigate(`${ROUTES.EMPTY_ORDERS_SCREEN}`);
  //       break;
  //     case ROUTES.SCHEMES_SCREEN:
  //       navigate(`${ROUTES.SCHEMES_SCREEN}`);
  //       break;
  //     case ROUTES.CREATE_SCHEMES_SCREEN:
  //       navigate(`${ROUTES.CREATE_SCHEMES_SCREEN}`);
  //       break;
  //     case ROUTES.LEDGER_SCREEN:
  //       navigate(`${ROUTES.LEDGER_SCREEN}`);
  //       break;
  //     case ROUTES.PRODUCTS_SCREEN:
  //       navigate(`${ROUTES.PRODUCTS_SCREEN}`);
  //       break;
  //     default:
  //       navigate(`${ROUTES.ORDER_LIST}`);
  //   }
  // };

  return (
    <LinearGradientCard>
      <View style={{ height: '100vh' }}>
        <LoadingSpinner size={'large'} />
      </View>
    </LinearGradientCard>
  );
};
