import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../assets';
import { ZONOAPPROUTES } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import {
  dispatch,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useChannelDetails } from '../useChannelDetails';
import { Strings } from '../../locales';

export const CustomerActionsComponent: React.FC = () => {
  const navigation = useNavigation();
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === 'distributor';
  const { channel, selectedPrincipalAccount } = useChannelDetails();
  const workspaceId = useAppSelector(getWorkspaceId);
  const {
    sellerWorkspaceId: sId,
    customerId,
    companyName,
    channelName,
  } = channel || {};
  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipalAccount,
        inviteId: customerId,
        principalWorkspaceId: sId || (!isDistributor && workspaceId),
        spaceName: companyName || channelName,
      }),
    );
  };

  const onCampaignPress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN,
    });
  };

  const onSegmentsPress = () => {
    onUpdateSelectedPrincipal();
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
      screen: ZONOAPPROUTES.SEGMENTS_SCREEN,
    });
  };

  const onOrderPress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.ORDERS_SCREEN,
      params: {
        isThread: true,
      },
    });
  };

  const onInvoicePress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.INVOICE_SCREEN,
    });
  };

  const onPaymentPress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PAYMENT_SCREEN,
    });
  };

  const onLedgerPress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.LEDGER_SCREEN,
    });
  };

  const onCheckInPress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.CUSTOMER_CHECKIN_LIST_SCREEN,
    });
  };

  const CustomerActionList = [
    {
      leftIcon: <SVGS.ThreadCampaign />,
      descText: Strings.CAMPAIGN,
      onPress: onCampaignPress,
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.Location />,
      descText: Strings.SEGMENTS_HEADERTEXT,
      onPress: onSegmentsPress,
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerOrders />,
      descText: Strings.ORDERS,
      onPress: onOrderPress,
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerInvoice />,
      descText: Strings.INVOICES,
      onPress: onInvoicePress,
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerPayments />,
      descText: Strings.PAYMENTS,
      onPress: onPaymentPress,
      showRightIcon: true,
    },
    {
      leftIcon: <SVGS.CustomerLedger />,
      descText: Strings.LEDGER,
      onPress: onLedgerPress,
      showRightIcon: true,
    },
    ...(!isDistributor
      ? [
          {
            leftIcon: <SVGS.CustomerCheckin />,
            descText: Strings.CHECKIN_LIST,
            onPress: onCheckInPress,
            showRightIcon: true,
          },
        ]
      : []),
  ];

  return <ThreadDetailSection items={CustomerActionList} showAll={'always'} />;
};
