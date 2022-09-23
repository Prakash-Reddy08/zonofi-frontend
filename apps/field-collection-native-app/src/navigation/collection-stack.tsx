import React from 'react';
import {
  CollectionScreen,
  InvoiceDetailsScreen,
  RoutesScreen,
} from '../screens';
import { CollectionStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  FIELD_COLLECTION_ROUTES,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import {
  CollectionHeader,
  Header,
  RouteHeader,
} from '@zonofi/field-collection-collection-stack';
import { getSelectedCustomerInfo } from '@zonofi/zono-money-store';

const Stack = createNativeStackNavigator<CollectionStackParamList>();
type CollectionStackProps = {};

export const CollectionStack: React.FC<CollectionStackProps> = () => {
  const customerDetails = useAppSelector(getSelectedCustomerInfo);
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN}
        component={InvoiceDetailsScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <Header
                header={customerDetails?.companyName}
                subHeader={customerDetails?.address}
                navigation={navigation}
                isIcon={true}
                iconType={'entypo'}
                iconName={'share'}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.ROUTES_SCREEN}
        component={RoutesScreen}
        options={{
          header: ({ navigation }) => <RouteHeader navigation={navigation} />,
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN}
        component={CollectionScreen}
        options={{
          header: ({ navigation }) => {
            return <CollectionHeader navigation={navigation} />;
          },
        }}
      />
    </Stack.Navigator>
  );
};
