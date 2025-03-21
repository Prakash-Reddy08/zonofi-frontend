import { camelCase, startCase } from 'lodash';
import { Strings } from '../constants';
import { colors } from '../styles';
import { InvoiceStatusEnum } from '../types';

export const getInvoiceStatus = (status: string) => {
  switch (status) {
    case InvoiceStatusEnum.PAID:
      return Strings.PAID;
    case InvoiceStatusEnum.PARTIALLY_PAID:
      return Strings.PARTIALLY_PAID;
    case InvoiceStatusEnum.CANCELLED:
      return Strings.CANCELLED;
    case InvoiceStatusEnum.UNPAID:
      return Strings.UNPAID;
    case InvoiceStatusEnum.OVER_DUE:
      return Strings.OVERDUE;
    case InvoiceStatusEnum.PAYMENT_PENDING:
      return Strings.PENDING;
    default:
      return startCase(camelCase(status || ''));
  }
};

export const getInvoiceStyle = (status: string) => {
  switch (status) {
    case InvoiceStatusEnum.PAID:
      return {
        backgroundColor: colors['lightTheme'].roseQuartz,
        text: colors['lightTheme'].limeGreen,
      };
    case InvoiceStatusEnum.OVER_DUE:
    case InvoiceStatusEnum.CANCELLED:
      return {
        backgroundColor: colors['lightTheme'].cherryRedOpacity10,
        text: colors['lightTheme'].cherryRed,
      };
    case InvoiceStatusEnum.PAYMENT_PENDING:
      return {
        backgroundColor: colors['lightTheme'].buttercream,
        text: colors['lightTheme'].goldenBrown,
      };
    default:
      return {
        backgroundColor: colors['lightTheme'].tangerineOpacity10,
        text: colors['lightTheme'].tangerine,
      };
  }
};
