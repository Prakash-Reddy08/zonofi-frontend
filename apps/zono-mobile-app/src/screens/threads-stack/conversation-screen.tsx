import React, { useCallback, useEffect } from 'react';
import { Conversation } from '@zonofi/chats-native';
import {
  useCreateIssueThread,
  useGetChannelDetails,
  useGetCurrentChannelData,
  useUpdateLastVisitedTime,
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
  updateShowLoader,
  getWorkspaceId,
  updateIsDistributorFlow,
  useLazyGetCartQuery,
  getActiveVisitCustomer,
  getFieldAutomationConfig,
} from '@zonofi/seller-rtk-store';
import {
  CartCountButton,
  colors,
  ConversationModalGroup,
  ConversationModalRef,
  InviteUserType,
  ScreenWrapper,
  UploadActionType,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { ChatActionType, MessageEnvelope } from '@zonofi/common';
import { ThreadsStackNavProps } from '@zonofi/zono-app';
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { isUndefined } from 'lodash';

export const ConversationScreen: React.FC<
  ThreadsStackNavProps<'ConversationScreen' | 'IssueThreadScreen'>
> = ({ navigation, route }) => {
  const ref = React.useRef<ConversationModalRef>(null);
  const prevChannelIdRef = React.useRef<string | null>(null);
  const { updateLastVisit } = useUpdateLastVisitedTime();
  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: () => {},
    onError: () => {},
  });

  // Hooks
  const {
    type,
    channelId,
    customerId,
    sellerWorkspaceId,
    customerName,
    channelName,
    customerDetails,
  } = useGetCurrentChannelData();
  const loggedInUser = useGetLoggedInUserType();

  // Apis
  const [fetchCart] = useLazyGetCartQuery();

  // Selectors
  const chatActions = useAppSelector(getChatActionDrawer);
  const {
    open,
    type: actionType,
    entityId,
    msgEnvolope,
    suggestions,
  } = chatActions;
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { disableRetailingWithoutCheckIn } =
    useAppSelector(getFieldAutomationConfig) || {};
  const activeVisitCustomer = useAppSelector(getActiveVisitCustomer);
  const isCheckedIn =
    !isUndefined(activeVisitCustomer) && activeVisitCustomer?.id === customerId;

  // Derived State
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const isSales = loggedInUser === 'sales';
  const isCustomerThread = type === ChannelTypeEnum.CUSTOMERTHREAD;

  const onIssueThreadCreateSuccess = React.useCallback(
    (id: string = '') => {
      prevChannelIdRef.current = channelId;
      dispatch(updateCurrentChannel(id));
    },
    [channelId]
  );

  const { issueByDistributor } = useCreateIssueThread(
    envelope as MessageEnvelope,
    onIssueThreadCreateSuccess
  );

  const onCheckInOrOut = React.useCallback(
    (fromBack?: boolean, isDirect?: boolean) => {
      ref.current?.onCheckInOrOut(fromBack, isDirect);
    },
    []
  );

  const onGoBack = React.useCallback(() => {
    if (isSales && isCustomerThread && isCheckedIn) {
      onCheckInOrOut(true);
      return true;
    } else {
      if (prevChannelIdRef.current) {
        dispatch(updateCurrentChannel(prevChannelIdRef.current));
        prevChannelIdRef.current = null;
        return true;
      }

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
      updateLastVisit({ channelId, isCustomerThread });
      if (route.name === ZONOAPPROUTES.CONVERSATION_SCREEN) {
        dispatch(updateCurrentChannel(''));
      }
      if (route.params?.fromRoutes) {
        navigation.goBack();
      } else {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.THREAD_SCREEN,
        });
      }
      return true;
    }
  }, [
    channelId,
    isCheckedIn,
    isCustomerThread,
    isDistributor,
    isSales,
    route.name,
    selectedPrincipal,
  ]);

  const onCartPress = () => {
    onUpdateSelectedPrincipal();
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const onUpdateSelectedPrincipal = React.useCallback(() => {
    dispatch(
      updateSelectedPrincipal({
        customerName: customerName || channelName || '',
        id: customerId || '',
        inviteId: customerId,
        principalWorkspaceId: sellerWorkspaceId || workspaceId,
        spaceName: customerDetails?.spaceName || customerName,
        workspaceId: sellerWorkspaceId || '',
      })
    );
  }, [
    customerId,
    channelName,
    customerName,
    sellerWorkspaceId,
    workspaceId,
    customerDetails?.spaceName,
  ]);

  const checkCheckinForAction = useCallback(
    (action: () => void) => {
      if (isSales && disableRetailingWithoutCheckIn && !isCheckedIn) {
        onCheckInOrOut();
        const checkInTimeout = setTimeout(() => {
          if (isCheckedIn) action();
        }, 400);

        return () => clearTimeout(checkInTimeout);
      }

      action();
    },
    [disableRetailingWithoutCheckIn, isCheckedIn, isSales, onCheckInOrOut]
  );

  const handleChatAction = useCallback(() => {
    switch (actionType) {
      case ChatActionType.VIEW_ORDER:
        onUpdateSelectedPrincipal();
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
        if (type === ChannelTypeEnum.GROUPTHREAD) {
          ref?.current?.onCustomerSelection();
        } else {
          ref?.current?.onUploadAction(UploadActionType.INVOICE);
        }
        break;
      case ChatActionType.VIEW_INVOICE:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
          params: { id: entityId },
        });
        break;
      case ChatActionType.SEND_INVOICES:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.LIST_SCREEN,
        });
        break;
      case ChatActionType.SEND_PAYMENT_REQUEST:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN,
        });
        break;
      case ChatActionType.SEND_ORDERS:
        checkCheckinForAction(() => {
          if (type === ChannelTypeEnum.GROUPTHREAD) {
            ref?.current?.onCustomerSelection();
          } else {
            ref?.current?.onCreateOrder();
          }
        });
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

      case ChatActionType.UPLOAD_PAYMENT:
        checkCheckinForAction(() => {
          if (type === ChannelTypeEnum.GROUPTHREAD) {
            ref?.current?.onCustomerSelection?.();
          } else {
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
              screen: ZONOAPPROUTES.COLLECT_PAYMENT_SCREEN,
            });
          }
        });
        break;
      case ChatActionType.VIEW_CAMPAIGN:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
          params: { id: entityId, fromScreen: ZONOAPPROUTES.THREAD_SCREEN },
        });
        break;
      case ChatActionType.CREATE_ORDER:
        onUpdateSelectedPrincipal();
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_ORDER_SCREEN,
          params: { id: entityId },
        });
        break;
      case ChatActionType.MESSAGE_INFO:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.MESSAGE_INFO_SCREEN,
          params: {
            msgEnvolope,
          },
        });
        break;
      case ChatActionType.CREATE_DISPATCH_NOTES:
        if (type === ChannelTypeEnum.GROUPTHREAD) {
          ref?.current?.onCustomerSelection();
        } else {
          ref?.current?.onUploadAction(UploadActionType.DISPATCH);
        }
        break;
      case ChatActionType.VIEW_DISPATCH_NOTE:
        onUpdateSelectedPrincipal();
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.DISPATCH_DETAILS_SCREEN,
          params: {
            id: entityId,
          },
        });
        break;
      case ChatActionType.REVIEW_AND_ACCEPT_PAYMENT:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN,
          params: {
            id: entityId,
          },
        });
        break;
      case ChatActionType.REVIEW_PAYMENT_INVOICE:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.REVIEW_INVOICE,
          params: {
            customerId: customerId,
            invoiceIds: suggestions,
          },
        });
        break;
      case ChatActionType.SEND_ORDER_RECEIPT:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.SEND_ORDER_RECEIPT_SCREEN,
        });
        break;
      case ChatActionType.SEND_PAYMENT_RECEIPT:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.SEND_PAYMENT_RECEIPT_SCREEN,
        });
        break;
      case ChatActionType.SEND_DISPATCH_NOTES:
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          screen: ZONOAPPROUTES.SEND_DISPATCH_NOTE_SCREEN,
        });
        break;
      default:
        break;
    }
    setTimeout(() => {
      if (
        isCheckedIn ||
        !(
          disableRetailingWithoutCheckIn &&
          [ChatActionType.SEND_ORDERS, ChatActionType.UPLOAD_PAYMENT].includes(
            actionType as ChatActionType
          )
        )
      )
        dispatch(closeChatActionDrawer());
    }, 400);
  }, [
    actionType,
    onUpdateSelectedPrincipal,
    entityId,
    customerId,
    disableRetailingWithoutCheckIn,
    isCheckedIn,
    msgEnvolope,
    suggestions,
  ]);

  const distributorIssueAction = useCallback(() => {
    dispatch(updateShowLoader(true));
    issueByDistributor();
  }, [issueByDistributor]);

  const handleMessageAction = useCallback(() => {
    switch (action) {
      case 'delete':
      case 'accept_payment':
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
      case 'modify_tags':
        ref?.current?.onModifyTags();
        break;
      case 'view_contact':
        ref?.current?.onViewContact();
        break;
      default:
        break;
    }
  }, [action, distributorIssueAction, loggedInUser]);

  useFocusEffect(
    useCallback(() => {
      if (open) {
        handleChatAction();
      }
      handleMessageAction();
    }, [open, handleChatAction, handleMessageAction])
  );

  const getCart = useCallback(() => {
    if (isCustomerThread) {
      fetchCart({
        workspaceId: sellerWorkspaceId,
        params: {
          customerId: customerId || '',
          sellerWorkspaceId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  }, [customerId, fetchCart, isCustomerThread, sellerWorkspaceId]);

  useEffect(() => {
    if (route.params?.fromNotification) {
      getChannelDetails(String(route.params?.id));
    }
  }, [route.params]);

  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onGoBack
      );

      return () => backHandler.remove();
    }, [onGoBack])
  );

  useEffect(() => {
    getCart();
  }, [getCart]);

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
      backgroundColor={colors['lightTheme'].white}
    >
      <Conversation
        onGoBack={onGoBack}
        onOpenDetails={() => {
          dispatch(closeChatActionDrawer());
          navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS);
        }}
        onCheckInOrOut={isSales && onCheckInOrOut}
        navigateToIssueThread={onIssueThreadCreateSuccess}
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
        onIssueThreadCreateSuccess={onIssueThreadCreateSuccess}
      />
    </ScreenWrapper>
  );
};
