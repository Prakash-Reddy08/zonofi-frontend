import React from 'react';
import { CollectionScreen, InvoiceDetailsScreen } from '../screens';
import { CollectionStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  FIELD_COLLECTION_ROUTES,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { Header } from '@zonofi/field-collection-collection-stack';
import { getSelectedCustomerGroup } from '@zonofi/store';

const Stack = createNativeStackNavigator<CollectionStackParamList>();
type CollectionStackProps = {};
const MOCK_DATA = {
  sellerName: 'Amaresh Interiors',
  sellerAddress: 'Banjara Hills Road No.11',
};

export const CollectionStack: React.FC<CollectionStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN}
        component={InvoiceDetailsScreen}
        options={{
          header: ({ navigation }) => (
            <Header
              header={MOCK_DATA.sellerName}
              subHeader={MOCK_DATA.sellerAddress}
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
                changeOnPress={() => {
                  if (navigation.canGoBack) {
                    navigation.goBack();
                  }
                }}
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
