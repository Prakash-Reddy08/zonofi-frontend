import { Strings } from '../constants';
import { colors } from '../styles';
import { InvoiceStatusEnum } from '../types';

export const getInvoiceStatus = (status: string) => {
  switch (status) {
    case InvoiceStatusEnum.CANCELLED:
      return Strings.CANCELLED;
    case InvoiceStatusEnum.PAID:
      return Strings.PAID;
    case InvoiceStatusEnum.PARTIALLY_PAID:
      return Strings.PARTIALLY_PAID;
    default:
      return Strings.PENDING;
  }
};

export const getInvoiceStyle = (status: string) => {
  switch (status) {
    case InvoiceStatusEnum.PAID:
      return {
        backgroundColor: colors['lightTheme'].mediumAquamarineOpacity10,
        text: colors['lightTheme'].munsellGreen,
      };
    case InvoiceStatusEnum.CANCELLED:
      return {
        backgroundColor: colors['lightTheme'].cherryRedOpacity10,
        text: colors['lightTheme'].cherryRed,
      };
    default:
      return {
        backgroundColor: colors['lightTheme'].tangerineOpacity10,
        text: colors['lightTheme'].tangerine,
      };
  }
};
