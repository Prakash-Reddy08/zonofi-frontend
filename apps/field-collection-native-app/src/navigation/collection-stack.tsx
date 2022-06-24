import React from 'react';
import { CollectionScreen, InvoiceDetailsScreen } from '../screens';
import { CollectionStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FIELD_COLLECTION_ROUTES } from '@zonofi/helpers';
import { Header } from '@zonofi/field-collection-collection-stack';

const Stack = createNativeStackNavigator<CollectionStackParamList>();
type CollectionStackProps = {};

export const CollectionStack: React.FC<CollectionStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN}
        component={InvoiceDetailsScreen}
        options={{
          header: ({ navigation }) => (
            <Header
              navigation={navigation}
              iconType={'entypo'}
              iconName={'share'}
            />
          ),
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN}
        component={CollectionScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
