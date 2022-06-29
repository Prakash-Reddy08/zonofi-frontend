import {
  BottomNavigationStackNavProps,
  CollectionStackNavProps,
} from '../../../navigation';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { Strings, useAppSelector } from '@zonofi/helpers';
import { fontConfig } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { CollectionList } from '@zonofi/field-collection-collection-stack';
import { getSelectedCustomerGroup } from '@zonofi/store';

export const CollectionScreen: React.FC<
  CollectionStackNavProps<'CollectionScreen'>
> = () => {
  const customerGroup = useAppSelector((state) =>
    getSelectedCustomerGroup(state)
  );

  return (
    <GradientView>
      <Text style={styles.addressText}>
        {Strings.LIST_OF_CUSTOMERS.replace(
          'X',
          customerGroup.customerGroupName
        )}
      </Text>
      <CollectionList />
    </GradientView>
  );
};
const styles = StyleSheet.create({
  addressText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 14,
    marginVertical: hp(2),
  },
});
