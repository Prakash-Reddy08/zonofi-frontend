import { IssueTransactionType } from '@zonofi/seller-rtk-store';
import { colors } from '../../styles';
import { SVGS } from '../../assets';

export const getIssueThreadAvatarStyle = (threadType: IssueTransactionType) => {
  switch (threadType) {
    case IssueTransactionType.ORDER:
      return { bg: colors['lightTheme'].champagne, icon: SVGS['OrderBrown'] };
    case IssueTransactionType.INVOICE:
      return { icon: SVGS['InvoiceBlue'], bg: colors['lightTheme'].cerulean };

    case IssueTransactionType.DISPATCH:
      return {
        icon: SVGS['TruckSaffron'],
        bg: colors['lightTheme'].purpleOpacity50,
      };
    case IssueTransactionType.PAYMENT:
      return { icon: SVGS['PaymentGreen'], bg: colors['lightTheme'].green10 };
    default:
      return { icon: SVGS['ChatNavy'], bg: colors['lightTheme'].cloudedPearl };
  }
};
