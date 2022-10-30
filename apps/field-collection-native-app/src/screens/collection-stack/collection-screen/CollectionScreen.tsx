import { CollectionStackNavProps } from '../../../navigation';
import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, GradientView } from '@zonofi/field-collection-design-system';
import {
  FIELD_COLLECTION_ROUTES,
} from '@zonofi/zono-money-helpers';

import { CollectionList } from '@zonofi/field-collection-collection-stack';
export const CollectionScreen: React.FC<
  CollectionStackNavProps<'CollectionScreen'>
> = ({ navigation }) => {

  return (
    <GradientView>
      <CollectionList
        onPress={() => {
          //@ts-ignore
          navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
            screen: FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN,
          });
        }}
      />
    </GradientView>
  );
};

