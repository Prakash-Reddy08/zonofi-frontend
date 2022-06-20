import { HomeStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, View } from 'react-native';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/helpers';

export const RoutesScreen: React.FC<HomeStackNavProps<'RoutesScreen'>> = () => {
  return (
    <View>
      <Text>{FIELD_COLLECTION_ROUTES.ROUTES_SCREEN}</Text>
    </View>
  );
};
