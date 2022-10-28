import { PaymentStackNavProps } from '../../../navigation';
import React from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { CustomerPaymentDetailsCard } from '@zonofi/seller-payment-stack';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { ScrollView } from 'react-native';

export const PaymentReceiptScreen: React.FC<
  PaymentStackNavProps<'PaymentReceiptScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <ScrollView>
        <CustomerPaymentDetailsCard />
        <Button
          variant={'gradient'}
          text={Strings.DONE}
          onPress={() => {
            //@ts-ignore
            navigation.navigate(
              SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
              {
                screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
              }
            );
          }}
        />
      </ScrollView>
    </GradientView>
  );
};
