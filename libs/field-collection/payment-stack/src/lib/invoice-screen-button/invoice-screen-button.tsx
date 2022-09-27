import React from 'react';
import { Button } from '@zonofi/field-collection-design-system';
import _ from 'lodash';
import {
  ErrorVariants,
  Strings,
  useAppSelector,
  useCreatePayment,
} from '@zonofi/zono-money-helpers';
import {
  getAmountPaid,
  getUnpaidInvoiceItemArray,
  showToast,
} from '@zonofi/zono-money-store';
import { useDispatch } from 'react-redux';

interface ButtonProps {
  navigate: (id: string) => void;
}
export const ButtonInvoiceScreen: React.FC<ButtonProps> = ({ navigate }) => {
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);

  const totalAmount = useAppSelector(getAmountPaid);
  const dispatch = useDispatch();

  const { onCollectPayment, isLoading } = useCreatePayment(navigate);

  return (
    <Button
      variant="gradient"
      text={Strings.COLLECT_PAYMENT}
      onPress={() => {
        if (!_.isEmpty(clearedInvoices))
          onCollectPayment(totalAmount, clearedInvoices, true);
        else
          dispatch(
            showToast({
              canDisplay: true,
              message: 'select invoice to clear',
              responseStatus: 'select Invoice',
              type: ErrorVariants.WARNING,
            })
          );
      }}
      isLoading={isLoading}
    />
  );
};
