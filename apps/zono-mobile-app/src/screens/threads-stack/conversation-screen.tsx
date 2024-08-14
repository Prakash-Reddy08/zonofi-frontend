import {
  Conversation,
  useCreateIssueThread,
  useGetCurrentChannelData,
} from '@zonofi/chats-native';
import { ChatActionType, MessageEnvelope } from '@zonofi/common';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getSelectedPrincipalAccount,
  store,
  updateCurrentChannel,
  updateSelectedPrincipal,
  useAppSelector,
  getSelectedMessage,
  useGetLoggedInUserType,
  getWorkspaceId,
  updateSelectedMessage,
  updateShowLoader,
} from '@zonofi/seller-rtk-store';
import {
  ConversationModalGroup,
  ConversationModalRef,
  InviteUserType,
  Strings,
  ZONOAPPROUTES,
  useFetchChannelDetails,
} from '@zonofi/zono-app';
import { ThreadsStackNavProps } from '../../navigation';
import React, { useEffect } from 'react';

export const ConversationScreen: React.FC<
  ThreadsStackNavProps<'ConversationScreen'>
> = ({ navigation }) => {
  const ref = React.useRef<ConversationModalRef>(null);

  // Hooks
  const { sellerWorkspaceId, type } = useGetCurrentChannelData();
  const loggedInUser = useGetLoggedInUserType();
  const { fetchChannelDetails } = useFetchChannelDetails();

  // Selectors
  const chatActions = useAppSelector(getChatActionDrawer);
  const { open, type: actionType, customerId, entityId } = chatActions;
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  // Derived State
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const isCustomerThread = type === ChannelTypeEnum.CUSTOMERTHREAD;

  const onCloseModal = () => {
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
    dispatch(updateShowLoader(false));
  };

  const { issueByDistributor } = useCreateIssueThread(
    envelope as MessageEnvelope,
    (id = '') => {
      fetchChannelDetails(
        id,
        workspaceId,
        sellerWorkspaceId || workspaceId,
        () => onCloseModal(),
        () => onCloseModal()
      );
    }
  );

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
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN,
            params: {
              customerId,
              orderId: entityId,
              orderNumber: entityId,
            },
          });
          break;
        case ChatActionType.VIEW_INVOICE:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
            params: { id: entityId },
          });
          break;
        case ChatActionType.CREATE_INVOICE_ACTION:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN,
            params: { customerId },
          });
          break;
        case ChatActionType.SEND_PRICES:
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.LIST_SCREEN,
            params: {
              screenName: ZONOAPPROUTES.CONVERSATION_SCREEN,
              type: Strings.PRICE,
              isHideAddToCartOrOrder: true,
            },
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
      default:
        break;
    }
  }, [action]);

  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        inviteId: '',
        principalWorkspaceId: '',
        spaceName: '',
      })
    );
  };
  const onGoBack = () => {
    if (isDistributor && isCustomerThread) {
      onUpdateSelectedPrincipal();
    }
    dispatch(updateCurrentChannel(''));
    dispatch(closeChatActionDrawer());
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREAD_SCREEN);
  };

  return (
    <>
      <Conversation
        onOpenDetails={() =>
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS)
        }
        onGoBack={onGoBack}
        navigateToIssueThread={(threadId) =>
          dispatch(updateCurrentChannel(threadId))
        }
      />
      <ConversationModalGroup
        ref={ref}
        action={action}
        envelope={envelope as MessageEnvelope}
      />
    </>
  );
};
