import { PaymentStatusCode } from '@zonofi/seller-rtk-store';
import { Strings } from '../../locales';
import { colors } from '../../styles';

export const getPaymentStatusName = (status: string) => {
  switch (status) {
    case PaymentStatusCode.PAID:
      return Strings.PAID;
    case PaymentStatusCode.Settled:
      return Strings.SETTLED;
    case PaymentStatusCode.CONFIRMED:
      return Strings.CONFIRMED;
    case PaymentStatusCode.CREATED:
      return Strings.CREATED;
    case PaymentStatusCode.SENT:
      return Strings.SENT;
    case PaymentStatusCode.FAILED:
      return Strings.FAILED;
    case PaymentStatusCode.Cancelled:
      return Strings.CANCELLED;
    case PaymentStatusCode.Settlment_Initiated:
      return Strings.SETTLEMENT_INITIATED;
    default:
      return '';
  }
};

export const getPaymentStatus = (status: string) => {
  switch (status) {
    case PaymentStatusCode.PAID:
    case PaymentStatusCode.Settled:
    case PaymentStatusCode.CONFIRMED:
    case PaymentStatusCode.SENT:
    case PaymentStatusCode.CREATED:
      return {
        color: colors['lightTheme'].limeGreen,
        text: getPaymentStatusName(status),
        background: colors['lightTheme'].roseQuartz,
      };
    case PaymentStatusCode.Settlment_Initiated:
      return {
        color: colors['lightTheme'].goldenBrown,
        text: Strings.SETTLEMENT_INITIATED,
        background: colors['lightTheme'].buttercream,
      };
    case PaymentStatusCode.Cancelled:
    case PaymentStatusCode.FAILED:
      return {
        color: colors['lightTheme'].cherryRed,
        text: getPaymentStatusName(status),
        background: colors['lightTheme'].cherryRedOpacity10,
      };
    default:
      return {
        color: colors['lightTheme'].cherryRed,
        text: Strings.NOT_AVAILABLE,
        background: colors['lightTheme'].cherryRedOpacity10,
      };
  }
};
