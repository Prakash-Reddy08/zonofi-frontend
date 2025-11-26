import { PaymentStatusCode } from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';

export const getPaymentStatusSvg = (status: PaymentStatusCode) => {
  if (status === PaymentStatusCode.CONFIRMED) {
    return <SVGS.PaymentConfirm />;
  }
  return <SVGS.PaymentPaid />;
};
