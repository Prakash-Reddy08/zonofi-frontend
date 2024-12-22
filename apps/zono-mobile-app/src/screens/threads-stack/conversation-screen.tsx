import React, { useEffect } from 'react';
import { Conversation } from '@zonofi/chats-native';
import {
  useCreateIssueThread,
  useGetChannelDetails,
  useGetCurrentChannelData,
} from '@zonofi/chats-common';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getSelectedPrincipalAccount,
  updateCurrentChannel,
  updateSelectedPrincipal,
  useAppSelector,
  getSelectedMessage,
  useGetLoggedInUserType,
  updateSelectedMessage,
  updateShowLoader,
  usePriceListSearchMutation,
  getCurrentChannel,
  store,
  getWorkspaceId,
  updateCheckinCustomer,
  useCartSummaryMutation,
  useLazyGetVisitsQuery,
  getUserData,
  updateIsDistributorFlow,
} from '@zonofi/seller-rtk-store';
import {
  CartCountButton,
  ConversationModalGroup,
  ConversationModalRef,
  InviteUserType,
  Strings,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import moment from 'moment';
import { ChatActionType, MessageEnvelope } from '@zonofi/common';
import { ThreadsStackNavProps } from '@zonofi/zono-app';

export const ConversationScreen: React.FC<
  ThreadsStackNavProps<'ConversationScreen' | 'IssueThreadScreen'>
> = ({ navigation, route }) => {
  const ref = React.useRef<ConversationModalRef>(null);

  // Hooks
  const { type } = useGetCurrentChannelData();
  const loggedInUser = useGetLoggedInUserType();
  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: () => onCloseModal(),
    onError: () => onCloseModal(),
  });

  // Apis
  const [searchPriceListAPI] = usePriceListSearchMutation();
  const [fetchCartSummary] = useCartSummaryMutation();
  const [fetchVisits] = useLazyGetVisitsQuery();

  // Selectors
  const channel = getCurrentChannel(store.getState());
  const chatActions = useAppSelector(getChatActionDrawer);
  const { open, type: actionType, entityId, customerId } = chatActions;
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData)?.inviteId;
  // Derived State
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const isSales = loggedInUser === 'sales';
  const isCustomerThread = type === ChannelTypeEnum.CUSTOMERTHREAD;
  const onCloseModal = () => {
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
    dispatch(updateShowLoader(false));
  };

  const { issueByDistributor } = useCreateIssueThread(
    envelope as MessageEnvelope,
    (id = '') => getChannelDetails(id)
  );

  const onGoBack = () => {
    dispatch(updateIsDistributorFlow(false));
    if (isDistributor || isCustomerThread) {
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: '',
          principalWorkspaceId: '',
          spaceName: '',
        })
      );
    }
    dispatch(closeChatActionDrawer());
    if (route.name === ZONOAPPROUTES.ISSUE_THREAD_SCREEN) {
      navigation.goBack();
    } else {
      dispatch(updateCurrentChannel(''));
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREAD_SCREEN);
    }
  };

  const onCheckin = () => {
    ref.current?.onCheckin();
    dispatch(
      updateCheckinCustomer({
        id: channel?.customerId || '',
        name: String(channel?.channelName),
        physicalAddress: JSON.parse(
          channel?.customerInfo?.physicalAddress || '{}'
        ),
      })
    );
  };

  const onCartPress = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  useEffect(() => {
    if (open) {
      switch (actionType) {
        case ChatActionType.VIEW_ORDER:
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
            screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
            params: {
              orderId: entityId,
              customerId: customerId,
            },
          });
          break;
        case ChatActionType.CREATE_INVOICE:
        case ChatActionType.CREATE_INVOICE_ACTION:
          ref?.current?.onUploadInvoice();
          break;
        case ChatActionType.VIEW_INVOICE:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
            params: { id: entityId },
          });
          break;
        case ChatActionType.SEND_PRICE_LIST:
          searchPriceListAPI({
            customerId: channel?.customerId || '',
            sellerWorkspaceId: channel?.sellerWorkspaceId || workspaceId,
          })
            .unwrap()
            .finally(() => {
              //@ts-ignore
              navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
                screen: ZONOAPPROUTES.PRICE_LIST_SCREEN,
              });
            });
          break;
        case ChatActionType.SEND_INVOICES:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.LIST_SCREEN,
            params: {
              screenName: ZONOAPPROUTES.CONVERSATION_SCREEN,
              type: Strings.INVOICE,
            },
          });
          break;
        case ChatActionType.SEND_PAYMENT_REQUEST:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN,
          });
          break;
        case ChatActionType.SEND_ORDERS:
          ref?.current?.onCreateOrder();
          break;
        case ChatActionType.SEND_LEDGER:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.SEND_LEDGER_SCREEN,
          });
          break;
        case ChatActionType.SEND_CAMPAIGNS:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN,
          });
          break;
        case ChatActionType.COLLECT_PAYMENT:
          ref?.current?.onCollectPayment();
          break;
        case ChatActionType.VIEW_CAMPAIGN:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
            screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
            params: { id: entityId },
          });
          break;
        case ChatActionType.CREATE_ORDER:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
            screen: ZONOAPPROUTES.CAMPAIGN_ORDER_SCREEN,
            params: { id: entityId },
          });
          dispatch(
            updateSelectedPrincipal({
              customerName: channel?.customerName || '',
              id: channel?.id || '',
              inviteId: channel?.customerId,
              principalWorkspaceId:
                channel?.sellerWorkspaceId ||
                channel?.workspaceId ||
                workspaceId,
              spaceName:
                channel?.customerInfo?.spaceName || channel?.customerName,
              workspaceId: channel?.workspaceId || '',
            })
          );
          break;
        default:
          break;
      }
      dispatch(closeChatActionDrawer());
    }
  }, [open, actionType, entityId, customerId]);

  const distributorIssueAction = () => {
    dispatch(updateShowLoader(true));
    issueByDistributor();
  };

  useEffect(() => {
    switch (action) {
      case 'delete':
      case 'confirm_payment':
      case 'reject_payment':
        ref?.current?.openWarningModal();
        break;
      case 'forward':
        ref?.current?.onForwardMessage();
        break;
      case 'issue':
        loggedInUser === InviteUserType.DISTRIBUTOR
          ? distributorIssueAction()
          : ref?.current?.onCreateIssue();
        break;
      case 'download_invoice':
        ref?.current?.onDownloadInvoice();
        break;
      default:
        break;
    }
  }, [action]);

  useEffect(() => {
    if (selectedPrincipal?.principalWorkspaceId && selectedPrincipal?.inviteId)
      fetchCartSummary({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
      });
  }, [selectedPrincipal]);

  useEffect(() => {
    const isCustomerThread = channel?.type === ChannelTypeEnum.CUSTOMERTHREAD;
    if (
      isCustomerThread &&
      loggedInUser === 'sales' &&
      channel?.sellerWorkspaceId &&
      teamMemberId
    ) {
      fetchVisits({
        sellerWorkspaceId: channel?.sellerWorkspaceId || '',
        isSeller: false,
        startDate: moment().format('YYYY-MM-DD').toString(),
        endDate: moment().format('YYYY-MM-DD').toString(),
        teamMemberId: teamMemberId,
      });
    }
  }, [channel]);

  useEffect(() => {
    return () => {
      onGoBack();
    };
  }, []);

  return (
    <>
      <Conversation
        onGoBack={() => navigation.canGoBack() && navigation.goBack()}
        onOpenDetails={() => {
          dispatch(closeChatActionDrawer());
          navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS);
        }}
        onCheckin={isSales && onCheckin}
        navigateToIssueThread={(threadId) =>
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
            screen: ZONOAPPROUTES.ISSUE_THREAD_SCREEN,
            params: {
              id: threadId,
            },
          })
        }
        issueThreadId={route.params?.id}
        headerRightSection={[
          ...(isCustomerThread
            ? [<CartCountButton onCartPress={onCartPress} />]
            : []),
        ]}
      />
      <ConversationModalGroup
        ref={ref}
        action={action}
        envelope={envelope as MessageEnvelope}
        navigation={navigation}
      />
    </>
  );
};
