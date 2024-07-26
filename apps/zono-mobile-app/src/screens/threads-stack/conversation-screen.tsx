import { Conversation, useCreateIssueThread } from '@zonofi/chats-native';
import { ChatActionType } from '@zonofi/common';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  dispatch,
  ErrorVariants,
  getChatActionDrawer,
  getCurrentChannel,
  showToast,
  updateCurrentChannel,
  useAppSelector,
  useParseFileMutation,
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
  ZONOAPPROUTES,
  useFetchChannelDetails,
} from '@zonofi/zono-app';
import axios from 'axios';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo } from 'react';
import { ThreadsStackNavProps } from '../../navigation';

type MessageActionsPressProps = Partial<
  Record<MessageActionKeys, (val?: string) => void>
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

  const { issueByDistributor } = useCreateIssueThread(envelope, (id) => {
    fetchChannelDetails(
      id,
      workspaceId,
      sellerWorkspaceId || workspaceId,
      () => onCloseModal(),
      () => onCloseModal()
    );
  });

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
              customerId: customerId,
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

  const [parseFile, parseResponse] = useParseFileMutation();

  const onParseFile = async (fileSource: string) => {
    try {
      // ReactNativeBlobUtil.fetch('GET', fileSource).then(async (response) => {
      //   const data = await response.base64();
      //   const fileData = Buffer.from(data, 'base64') as any;
      //   const formData = new FormData();
      //   formData.append('file', fileData);
      //   parseFile({
      //     sellerWorkspaceId: sellerWorkspaceId,
      //     body: formData,
      //   });
      // });
      // const response = await ReactNativeBlobUtil.config({
      //   path: `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/temp`,
      // }).fetch('GET', fileSource);
      // const data = await response.base64();
      // const fileData = Buffer.from(data, 'base64') as any;
      const response = await axios.get(fileSource, {
        method: 'GET',
        responseType: 'blob',
      });
      const fileData = response.data;
      const formData = new FormData();
      formData.append('file', fileData);
      parseFile({
        sellerWorkspaceId: sellerWorkspaceId,
        body: formData,
      });
    } catch (e) {
      console.error(e);
    }
  };

  // console.log('parseResponse', parseResponse);

  useEffect(() => {
    if (parseResponse?.status && parseResponse.data) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'File parsed successfully',
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    }
  }, [parseResponse]);

  const onMessageActionPress: MessageActionsPressProps = {
    delete: () => ref?.current?.onDeleteMessage(),
    forward: () => ref?.current?.onForwardMessage(),
    zoom: (url: string) => ref?.current?.onZoomImage(url),
    parse: (source: string) => onParseFile(source),
  };

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText = `${
    customers.length +
    allTeamMembers.length +
    teamMembers.length +
    companyTeamMembers.length
  } Members`;

  const onGoBack = () => {
    dispatch(updateCurrentChannel(''));
    dispatch(closeChatActionDrawer());
    navigation.canGoBack && navigation.goBack();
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
      />
      <ConversationModalGroup ref={ref} envelope={envelope} />
    </>
  );
};
