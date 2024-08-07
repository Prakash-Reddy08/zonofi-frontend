import { Conversation, useCreateIssueThread } from '@zonofi/chats-native';
import {
  ChatActionType,
  getConfigValue,
  MessageEnvelope,
} from '@zonofi/common';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  dispatch,
  ErrorVariants,
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getToken,
  showToast,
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
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Clipboard from '@react-native-clipboard/clipboard';

type MessageActionsPressProps = Partial<
  Record<MessageActionKeys, (val?: any) => void>
> & {
  zoom: (url: string) => void;
};
export const ConversationScreen: React.FC<
  ThreadsStackNavProps<'ConversationScreen'>
> = ({ navigation }) => {
  const ref = React.useRef<ConversationModalRef>(null);
  const channel = useAppSelector(getCurrentChannel);
  const chatActions = useAppSelector(getChatActionDrawer);
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const loggedInUser = useGetLoggedInUserType();
  const workspaceId = useAppSelector(getWorkspaceId);
  const { fetchChannelDetails } = useFetchChannelDetails();
  const selectedPrincipal = getSelectedPrincipalAccount(store?.getState());
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const isCustomerThread = channel?.type === ChannelTypeEnum.CUSTOMERTHREAD;

  const {
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
    id: channelId,
    type,
    isActive,
    sellerWorkspaceId,
  } = channel || {};
  const { open, type: actionType, customerId, entityId } = chatActions;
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
        default:
          break;
      }
    }
  }, [open, actionType]);

  const distributorIssueAction = () => {
    dispatch(updateShowLoader(true));
    issueByDistributor();
  };

  useEffect(() => {
    switch (action) {
      case 'delete':
        ref?.current?.onDeleteMessage();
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

  const accessToken = getToken(store.getState());

  const onParseFile = async ({
    fileSource,
    contentType,
  }: {
    fileSource: string;
    contentType: string;
  }) => {
    if (fileSource && contentType) {
      const ext = contentType.split('/')[1];
      try {
        const filePath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/temp.${ext}`;

        await ReactNativeBlobUtil.config({
          fileCache: true,
          path: filePath,
        }).fetch('GET', fileSource);
        const apiUrl = `${getConfigValue(
          'API_ENDPOINT'
        )}hub/bot/api/v1/parse-file?sellerWorkspaceId=${sellerWorkspaceId}`;
        const response = await ReactNativeBlobUtil.fetch(
          'POST',
          apiUrl,
          {
            Accept: '*/*',
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
          [
            {
              name: 'file',
              filename: `temp.${ext}`,
              type: contentType,
              data: ReactNativeBlobUtil.wrap(filePath),
            },
          ]
        );

        const responseJson = await response.json();
        const parsedText = responseJson?.parsedText;
        Clipboard.setString(parsedText || '');
        dispatch(
          showToast({
            canDisplay: true,
            message: 'File parsed successfully',
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      } catch (e) {
        console.error(e);
      }
    }
  };

  const onMessageActionPress: MessageActionsPressProps = {
    delete: () => ref?.current?.onDeleteMessage(),
    forward: () => ref?.current?.onForwardMessage(),
    zoom: (url: string) => ref?.current?.onZoomImage(url),
    parse: (source: { fileSource: string; contentType: string }) =>
      onParseFile(source),
  };

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText = `${
    customers.length +
    allTeamMembers.length +
    teamMembers.length +
    companyTeamMembers.length
  } Members`;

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
    navigation.canGoBack() && navigation.goBack();
  };

  const isClosedThread = type?.includes('THT') && !isActive;

  const canType = useMemo(
    () =>
      !isEmpty(channelId) &&
      !isClosedThread &&
      !([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [channelId, isClosedThread, type]
  );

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
        envelope={envelope as MessageEnvelope}
      />
    </>
  );
};
