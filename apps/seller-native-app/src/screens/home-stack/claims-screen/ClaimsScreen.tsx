import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Claims } from '@zonofi/seller-apps-web-view';
import { StyleSheet, View } from 'react-native';

export const ClaimsScreen: React.FC<HomeStackNavProps<'ClaimsScreen'>> = ({
  navigation,
  route,
}) => {
  return (
    <View style={styles.webview}>
      <Claims
        claimId={route?.params?.claimId}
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
