import { SVGS } from '../assets';
import { Strings } from '../constants';

interface TransactionDetail {
  leftIcon: JSX.Element;
  descText: string;
  onPress: () => void;
}

type GenerateTransactionDetailsParams = {
  onOrderPress: () => void;
  onInvoicePress: () => void;
};

export const generateTransactionDetails = ({
  onOrderPress,
  onInvoicePress,
}: GenerateTransactionDetailsParams): TransactionDetail[] => {
  return [
    {
      leftIcon: <SVGS.OrderIcon />,
      descText: Strings.ORDERS,
      onPress: onOrderPress,
    },
    {
      leftIcon: <SVGS.InovoiceThread />,
      descText: Strings.INVOICES,
      onPress: onInvoicePress,
    },
    // {
    //   leftIcon: <SVGS.PaymentsThread />,
    //   descText: Strings.PAYMENTS,
    //   onPress: () => console.log('Payments Pressed'),
    // },
  ];
};
