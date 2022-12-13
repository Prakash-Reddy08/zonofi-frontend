import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Orders } from '@zonofi/seller-apps-web-view';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { StyleSheet, View } from 'react-native';

export const OrdersScreen: React.FC<HomeStackNavProps<'OrdersScreen'>> = ({
  navigation,
  route,
}) => {
  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
    });
  };

  return (
    <View style={styles.webview}>
      <Orders
        orderId={route?.params?.orderId}
        channelId={route?.params?.channelId}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  webview: {
    backgroundColor: 'black',
    flex: 1,
  },
});
