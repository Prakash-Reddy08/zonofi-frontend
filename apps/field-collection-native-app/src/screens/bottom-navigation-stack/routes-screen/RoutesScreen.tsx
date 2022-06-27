import { HomeStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '@zonofi/field-collection-design-system';
import { fontConfig } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { RouteList } from '@zonofi/field-collection-collection-stack';

export const RoutesScreen: React.FC<HomeStackNavProps<'RoutesScreen'>> = () => {
  let routesList = [
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
    { address: 'Banjara Hills Road No.11', id: `1-${Math.random() * 100}` },
  ];

  return (
    <LinearGradient
      colors={Object.values(colors.backgroundLinearGradient)}
      style={styles.container}
    >
      <RouteList routesList={routesList} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'column', paddingHorizontal: wp(3) },
  addressText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 14,
    marginVertical: hp(2),
  },
});
