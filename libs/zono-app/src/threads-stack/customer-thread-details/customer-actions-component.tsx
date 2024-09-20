import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';

export const CustomerActionsComponent: React.FC = () => {
  const CustomerActionList = [
    {
      leftIcon: <SVGS.CustomerOrders />,
      descText: Strings.ORDERS,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerInvoice />,
      descText: Strings.INVOICES,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerPayments />,
      descText: Strings.PAYMENTS,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerLedger />,
      descText: Strings.LEDGER,
      onPress: () => {},
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerCheckin />,
      descText: 'Check-in List',
      onPress: () => {},
      showRightIcon: true,
    },
  ];

  return <ThreadDetailSection items={CustomerActionList} />;
};
