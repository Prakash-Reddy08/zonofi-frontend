import React from 'react';
import { Button } from '@zonofi/field-collection-design-system';
import _ from 'lodash';
import { Strings, useAppSelector, useCreatePayment } from '@zonofi/helpers';
import { getUnpaidInvoiceItemArray } from '@zonofi/store';

interface ButtonProps {
  navigate: (id: string) => void;
}
export const ButtonInvoiceScreen: React.FC<ButtonProps> = ({ navigate }) => {
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);

  const totalAmount = !_.isEmpty(clearedInvoices)
    ? clearedInvoices.map((val) => val.invoiceAmount).reduce((p, c) => p + c)
    : 0;

  const { onCollectPayment, isLoading } = useCreatePayment(navigate);

  return (
    <Button
      variant="gradient"
      text={Strings.COLLECT_PAYMENT}
      onPress={() => {
        onCollectPayment(totalAmount, clearedInvoices, true);
      }}
      isLoading={isLoading}
    />
  );
};
