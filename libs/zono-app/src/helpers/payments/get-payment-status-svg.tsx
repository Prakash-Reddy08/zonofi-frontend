import { PaymentStatusCode } from '@zonofi/common';
import { SVGS } from '../../assets';

export const getPaymentStatusSvg = (status: PaymentStatusCode) => {
  if (status === PaymentStatusCode.CONFIRMED) {
    return <SVGS.PaymentConfirm />;
  }
  return <SVGS.PaymentPaid />;
};
