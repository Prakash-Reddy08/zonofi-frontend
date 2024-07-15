import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { UploadInvoiceScreen } from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator();

export const SellerActionStack: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN}
        component={UploadInvoiceScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
