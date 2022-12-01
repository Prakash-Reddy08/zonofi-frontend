import {
  PaymentStackNavProps,
  RecordPaymentStackNavProps,
} from '../../../navigation';
import React from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { CustomerPaymentDetailsCard } from '@zonofi/seller-payment-stack';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';

export const PaymentReceiptScreen: React.FC<
  RecordPaymentStackNavProps<'PaymentReceiptScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <CustomerPaymentDetailsCard />
      <Button
        variant={'gradient'}
        text={Strings.DONE}
        onPress={() => {
          //@ts-ignore
          navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
            screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
          });
        }}
      />
    </GradientView>
  );
};
