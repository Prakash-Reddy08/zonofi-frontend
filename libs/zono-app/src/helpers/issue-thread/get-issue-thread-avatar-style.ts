import { IssueTransactionType } from '@zonofi/seller-rtk-store';
import { colors } from '../../styles';
import { SVGS } from '../../assets';
import { isUndefined } from 'lodash';

export const getIssueThreadAvatarStyle = (type?: IssueTransactionType) => {
  if (isUndefined(type)) {
    return {
      icon: SVGS['ChatNavy'],
      backgroundColor: colors['lightTheme'].cloudedPearl,
    };
  }
  const avatarIconMap: Record<IssueTransactionType, string> = {
    [IssueTransactionType.DISPATCH]: SVGS['TruckSaffron'],
    [IssueTransactionType.INVOICE]: SVGS['InvoiceBlue'],
    [IssueTransactionType.ORDER]: SVGS['OrderBrown'],
    [IssueTransactionType.PAYMENT]: SVGS['PaymentGreen'],
  };

  const avatarColorMap: Record<IssueTransactionType, string> = {
    [IssueTransactionType.DISPATCH]: colors['lightTheme'].purpleOpacity50,
    [IssueTransactionType.INVOICE]: colors['lightTheme'].cerulean,
    [IssueTransactionType.ORDER]: colors['lightTheme'].champagne,
    [IssueTransactionType.PAYMENT]: colors['lightTheme'].green10,
  };

  return {
    icon: avatarIconMap[type] || SVGS['ChatNavy'],
    backgroundColor: avatarColorMap[type] || colors['lightTheme'].cloudedPearl,
  };
};
