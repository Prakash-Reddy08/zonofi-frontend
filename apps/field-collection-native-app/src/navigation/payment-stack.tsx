import React from 'react';
import {
  CheckinSuccessScreen,
  CollectionScreen,
  InvoiceDetailsScreen,
  InvoiceSettlementScreen,
  ManualPaymentScreen,
  PaymentInputScreen,
  PaymentSuccessScreen,
  QRPaymentScreen,
} from '../screens';
import { PaymentStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  FIELD_COLLECTION_ROUTES,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import { Header } from '@zonofi/field-collection-payment-stack';
import {
  getSelectedCustomerInfo,
  getTeamMember,
} from '@zonofi/zono-money-store';

const Stack = createNativeStackNavigator<PaymentStackParamList>();
type PaymentStackProps = {};

export const PaymentStack: React.FC<PaymentStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.PAYMENT_INPUT_SCREEN}
        component={PaymentInputScreen}
        options={{
          header: ({ navigation }) => {
            const customerDetails = useAppSelector(getSelectedCustomerInfo);
            return (
              <Header
                header={customerDetails?.companyName}
                subHeader={customerDetails?.address}
                navigation={navigation}
                isIcon={false}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.INVOICE_SETTLEMENT_SCREEN}
        component={InvoiceSettlementScreen}
        options={{
          header: ({ navigation }) => (
            <Header
              isChange={false}
              navigation
              isIcon={false}
              isHeader={false}
            />
          ),
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.QR_PAYMENT_SCREEN}
        component={QRPaymentScreen}
        options={{
          header: ({ navigation }) => {
            const teamMember = useAppSelector((state) => getTeamMember(state));
            return (
              <Header
                header={teamMember.senderWorkspace.spaceName}
                navigation={navigation}
                isIcon={false}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.MANUAL_PAYMENT_SCREEN}
        component={ManualPaymentScreen}
        options={{
          header: ({ navigation }) => (
            <Header isHeader={false} isIcon={false} navigation={navigation} />
          ),
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.PAYMENT_SUCCESS_SCREEN}
        component={PaymentSuccessScreen}
        options={{
          header: ({ navigation }) => (
            <Header
              navigation={navigation}
              backButton={false}
              isHeader={false}
              isIcon={true}
            />
          ),
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.CHECKIN_SUCCESS_SCREEN}
        component={CheckinSuccessScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
