import {
  BottomNavigationStackNavProps,
  CollectionStackNavProps,
} from '../../../navigation';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import { fontConfig } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { CollectionList } from '@zonofi/field-collection-collection-stack';

export const CollectionScreen: React.FC<
  CollectionStackNavProps<'CollectionScreen'>
> = () => {
  const list = [
    {
      name: 'amrish interior',
      lastPaidDate: '15th May',
      dueDate: '5th June',
      amount: '15000',
    },
  ];

  return (
    <GradientView>
      <Text style={styles.addressText}>
        {Strings.LIST_OF_CUSTOMERS.replace('X', 'Banjara Hills Road No.11')}
      </Text>
      <CollectionList list={list} />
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
