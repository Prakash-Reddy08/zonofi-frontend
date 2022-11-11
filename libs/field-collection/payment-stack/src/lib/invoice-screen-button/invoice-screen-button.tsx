import React from 'react';
import { Button } from '@zonofi/field-collection-design-system';
import _ from 'lodash';
import {
  ErrorVariants,
  Strings,
  useCreatePayment,
} from '@zonofi/zono-money-helpers';
import {
  getAmountPaid,
  getUnpaidInvoiceItemArray,
  showToast,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useDispatch } from 'react-redux';

interface ButtonProps {
  navigate: () => void;
  editPayment?: boolean;
}
export const ButtonInvoiceScreen: React.FC<ButtonProps> = ({
  navigate,
  editPayment,
}) => {
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);
  const totalAmount = useAppSelector(getAmountPaid);
  const dispatch = useDispatch();

  const { onCollectPayment, isLoading, isError } = useCreatePayment(navigate);

  return (
    <Button
      variant="gradient"
      text={Strings.COLLECT_PAYMENT}
      onPress={() => {
        if (editPayment) {
          navigate();
        } else {
          if (!_.isEmpty(clearedInvoices)) {
            onCollectPayment(totalAmount, clearedInvoices, true);
          } else
            dispatch(
              showToast({
                canDisplay: true,
                message: 'select invoice to clear',
                responseStatus: 'select Invoice',
                type: ErrorVariants.WARNING,
              })
            );
          if (isError) {
            dispatch(
              showToast({
                canDisplay: true,
                message: 'Something went wrong, please try again...',
                responseStatus: 'ERROR',
                type: ErrorVariants.DANGER,
              })
            );
          }
        }
      }}
      isLoading={isLoading}
    />
  );
};
