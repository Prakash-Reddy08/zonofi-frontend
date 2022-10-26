import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Claims } from '@zonofi/seller-apps-web-view';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const ClaimsScreen: React.FC<HomeStackNavProps<'ClaimsScreen'>> = ({
  navigation,
  route,
}) => {
  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
    });
  };

  return <Claims claimId={route?.params?.claimId} />;
};
