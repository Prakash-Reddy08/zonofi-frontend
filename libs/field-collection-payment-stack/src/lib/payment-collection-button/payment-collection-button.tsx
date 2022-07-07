import { Button } from '@zonofi/field-collection-design-system';
import {
  ErrorVariants,
  PaymentProvider,
  Strings,
  useCreatePayment,
} from '@zonofi/helpers';
import {
  getCustomerInvite,
  store,
  useCreatePaymentWithOutTokenMutation,
  addQRImage,
  showToast,
} from '@zonofi/store';
import _ from 'lodash';
import React from 'react';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface PaymentCollectionButtonProps {
  navigate: () => void;
}

export const PaymentCollectionButton: React.FC<
  PaymentCollectionButtonProps
> = ({ navigate }) => {
  return (
    <Button
      variant="gradient"
      text={Strings.COLLECT_PAYMENT}
      onPress={() => {
        // onCollectPayment(true);
        navigate();
      }}
    />
  );
};

export default PaymentCollectionButton;
