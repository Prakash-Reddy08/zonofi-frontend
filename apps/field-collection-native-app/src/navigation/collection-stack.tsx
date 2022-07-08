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
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { Header, RouteHeader } from '@zonofi/field-collection-collection-stack';
import {
  getSelectedCustomerGroup,
  getSelectedCustomerInfo,
} from '@zonofi/store';

const Stack = createNativeStackNavigator<CollectionStackParamList>();
type CollectionStackProps = {};

export const CollectionStack: React.FC<CollectionStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN}
        component={InvoiceDetailsScreen}
        options={{
          header: ({ navigation }) => {
            const customerDetails = useAppSelector(getSelectedCustomerInfo);
            return (
              <Header
                header={customerDetails?.companyName}
                subHeader={customerDetails?.address}
                navigation={navigation}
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
          header: ({ navigation }) => <RouteHeader />,
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN}
        component={CollectionScreen}
        options={{
          header: ({ navigation }) => {
            const customerGroup = useAppSelector((state) =>
              getSelectedCustomerGroup(state)
            );

            return (
              <Header
                header={Strings.COLLECT}
                subHeader={customerGroup.customerGroupName}
                navigation={navigation}
                iconType={'antdesign'}
                iconName={'search1'}
                isChange={true}
                onBackPress={() => {
                  navigation.navigate(
                    FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK,
                    {
                      screen: FIELD_COLLECTION_ROUTES.HOME_SCREEN,
                    }
                  );
                }}
                changeOnPress={() => {
                  navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
                    screen: FIELD_COLLECTION_ROUTES.ROUTES_SCREEN,
                  });
                }}
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
