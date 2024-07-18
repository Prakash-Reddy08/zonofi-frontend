import { SVGS } from '../assets';
import { Strings } from '../constants';

interface TransactionDetail {
  leftIcon: JSX.Element;
  descText: string;
  onPress: () => void;
  count?: number;
}

type GenerateTransactionDetailsParams = {
  onOrderPress: () => void;
  onInvoicePress: () => void;
  orderCount?: number;
  invoiceCount?: number;
};

export const generateTransactionDetails = ({
  onOrderPress,
  onInvoicePress,
  orderCount,
  invoiceCount,
}: GenerateTransactionDetailsParams): TransactionDetail[] => {
  return [
    {
      leftIcon: <SVGS.OrderIcon />,
      descText: Strings.ORDERS,
      onPress: onOrderPress,
      count: orderCount,
    },
    {
      leftIcon: <SVGS.InovoiceThread />,
      descText: Strings.INVOICES,
      onPress: onInvoicePress,
      count: invoiceCount,
    },
  ];
};
