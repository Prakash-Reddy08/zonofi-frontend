import { CollectionStackNavProps } from '../../../navigation';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import {
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { fontConfig } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { CollectionList } from '@zonofi/field-collection-collection-stack';
import { getSelectedCustomerGroup } from '@zonofi/store';

export const CollectionScreen: React.FC<
  CollectionStackNavProps<'CollectionScreen'>
> = ({ navigation }) => {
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
      <CollectionList
        onPress={() => {
          navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
            screen: FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN,
          });
        }}
      />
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
