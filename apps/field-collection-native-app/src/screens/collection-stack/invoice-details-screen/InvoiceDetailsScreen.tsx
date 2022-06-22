import React from 'react';
import { Text, View } from 'react-native';
import { CollectionStackNavProps } from '../../../navigation';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/helpers';

export const InvoiceDetailsScreen: React.FC<
  CollectionStackNavProps<'InvoiceDetailsScreen'>
> = ({ route, navigation }) => {
  return (
    <View>
      <Text>{FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN}</Text>
    </View>
  );
};
