import { IssueTransactionType } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Avatar } from '../common';

const avatarIconMap: Record<IssueTransactionType, string> = {
  [IssueTransactionType.DISPATCH]: SVGS['TruckSaffron'],
  [IssueTransactionType.INVOICE]: SVGS['InvoiceBlue'],
  [IssueTransactionType.ORDER]: SVGS['OrderBrown'],
  [IssueTransactionType.PAYMENT]: SVGS['PaymentGreen'],
  [IssueTransactionType.UNKNOWN]: SVGS['ChatNavy'],
};

const avatarColorMap: Record<IssueTransactionType, string> = {
  [IssueTransactionType.DISPATCH]: colors['lightTheme'].purpleOpacity50,
  [IssueTransactionType.INVOICE]: colors['lightTheme'].cerulean,
  [IssueTransactionType.ORDER]: colors['lightTheme'].champagne,
  [IssueTransactionType.PAYMENT]: colors['lightTheme'].green10,
  [IssueTransactionType.UNKNOWN]: colors['lightTheme'].cloudedPearl,
};

interface IssueThreadAvatarProps {
  type: IssueTransactionType;
}
export const IssueThreadAvatar: React.FC<IssueThreadAvatarProps> = ({
  type,
}) => {
  return (
    <Avatar
      icon={avatarIconMap[type]}
      styles={[
        globalStyles.mL16,
        globalStyles.alignSelfCenter,
        {
          backgroundColor: avatarColorMap[type],
        },
      ]}
    />
  );
};
