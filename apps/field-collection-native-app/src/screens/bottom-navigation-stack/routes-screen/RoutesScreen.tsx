import { BottomNavigationStackNavProps } from '../../../navigation';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors, Button } from '@zonofi/field-collection-design-system';
import { fontConfig } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { RouteList } from '@zonofi/field-collection-collection-stack';
import { FIELD_COLLECTION_ROUTES, useAppSelector } from '@zonofi/helpers';
import { getSelectedCustomerGroup } from '@zonofi/store';
import _ from 'lodash';

export const RoutesScreen: React.FC<
  BottomNavigationStackNavProps<'RoutesScreen'>
> = ({ navigation, route }) => {
  const selectedGroup = useAppSelector(getSelectedCustomerGroup);
  const navigateToCollectionScreen = () => {
    setTimeout(() => {
      if (route.params?.screen && route.params?.screen === 'home') {
        //@ts-ignore
        navigation.navigate(FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: FIELD_COLLECTION_ROUTES.HOME_SCREEN,
        });
      } else {
        //@ts-ignore
        navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
          screen: FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN,
        });
      }
    }, 200);
  };

  return (
    <LinearGradient
      colors={Object.values(colors.backgroundLinearGradient)}
      style={styles.container}
    >
      <ScrollView>
        <RouteList />
      </ScrollView>
      <View style={styles.buttonGroup}>
        <Button
          text={'Continue'}
          variant={selectedGroup?.customerGroupId ? 'gradient' : 'plain'}
          disabled={_.isEmpty(selectedGroup?.customerGroupId)}
          onPress={navigateToCollectionScreen}
          outerStyle={{ marginVertical: hp(2) }}
        />
      </View>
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
  buttonGroup: {
    backgroundColor: colors.darkTintedGrey.color,
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
    justifyContent: 'space-between',
  },
});
