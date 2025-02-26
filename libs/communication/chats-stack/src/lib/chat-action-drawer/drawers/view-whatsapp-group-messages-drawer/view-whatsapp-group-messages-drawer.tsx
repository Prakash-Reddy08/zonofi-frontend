import React, { useContext, useEffect, useMemo, useRef } from 'react';
import './view-whatsapp-group-messages-drawer.scss';
import {
  dispatch,
  getWaGroupMessagesInfo,
  getWaGroupMessagesLoading,
  GetWaGroupMessagesResponse,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  updateWaGroupMessageBoundries,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import { getGroupMessageBoundryTimestamps } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../assets';
import { MessageList } from '@zonofi/chats-web';
import {
  ChatActionType,
  ImageFileExtentions,
  MediaType,
  MessageType,
  messageEnvelopeSchema,
} from '@zonofi/common';
import { Skeleton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { camelCase, startCase } from 'lodash';
import { GroupMessageTimestampsProps } from '@zonofi/seller-rtk-store';

interface WhatsAppMessage {
  id: string;
  timestamp: number;
  from: string;
  fromMe: boolean;
  hasMedia: boolean;
  body: string;
  name: string;
  fileName?: string;
  status: string | null;
  mediaUrl?: string;
  mimeType?: string;
  replyTo?: {
    id: string;
    paticipant: string;
    body: string;
    name: string;
  };
}

const getMediaType = (cntType: string): MediaType => {
  return cntType.includes('image') || ImageFileExtentions.includes(cntType)
    ? MediaType.IMAGE
    : MediaType.DOCUMENT;
};

const convertWhatsAppMessageToEnvelope = (
  message: WhatsAppMessage,
  workspaceId: string
): typeof messageEnvelopeSchema._type => {
  const isFromMe = message?.fromMe;

  return {
    channel: 'whatsapp',
    message: {
      type: message?.hasMedia ? MessageType.MEDIA : MessageType.TEXT,
      sId: isFromMe ? workspaceId : message?.from,
      replyData: message?.replyTo,
      _id: message?.id.split('_')[2],
      text: message?.body,
      cAt: Number(`${message?.timestamp}0000000`),
      user: {
        id: message?.from,
        firstName: message?.name,
      },
      media: message?.hasMedia
        ? [
            {
              cntType: message?.mimeType || '',
              name: message?.fileName || `file_${Date.now()}`,
              type: getMediaType(message?.mimeType || ''),
              _id: message?.id,
              cUrl: message?.mediaUrl,
              path: message?.mediaUrl,
            },
          ]
        : [],
      waConfig: {
        whatsappPhoneNo: message?.from,
        wabaId: null,
        displayName: message?.name,
        id: message?.from,
        provider: 'whatsapp',
      },
    },
    timetoken: Number(`${message?.timestamp}0000000`),
    actions: {},
    uuid: 'group-message',
  };
};

const convertWhatsAppDataToEnvelopes = (
  data: GetWaGroupMessagesResponse,
  workspaceId: string
) => {
  return [...data.messages]
    .sort((a, b) => (b.timestamp as number) - (a.timestamp as number))
    .reverse()
    .map((message) => convertWhatsAppMessageToEnvelope(message, workspaceId));
};

// export const getGroupMessageBoundryTimestamps = (
//   messages: GetWaGroupMessagesResponse['messages']
// ): GroupMessageTimestampsProps => {
//   if (!messages.length) {
//     return {
//       topMessageTimestamp: '',
//       bottomMessageTimestamp: '',
//     };
//   }

//   const timestamps = messages.map((message) => message.timestamp);
//   const highestTimestamp = Math.max(...timestamps).toString();
//   const lowestTimestamp = Math.min(...timestamps).toString();

//   return {
//     topMessageTimestamp: highestTimestamp,
//     bottomMessageTimestamp: lowestTimestamp,
//   };
// };

export const ViewWhatsappGroupMessagesDrawer: React.FC<{
  listRef: React.MutableRefObject<HTMLDivElement | null>;
  listRefGroupMessages: React.MutableRefObject<HTMLDivElement | null>;
}> = ({ listRef, listRefGroupMessages }) => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Adding here so that hook can be used for mobile
  const onSuccess = () => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
  };

  const isWaGroupMessagesLoading = useAppSelector(getWaGroupMessagesLoading);
  const waGroupMessagesInfo = useAppSelector(getWaGroupMessagesInfo);
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    if (
      waGroupMessagesInfo &&
      waGroupMessagesInfo?.messages &&
      waGroupMessagesInfo?.messages?.length > 0
    ) {
      const data = getGroupMessageBoundryTimestamps(
        waGroupMessagesInfo.messages
      );
      console.log('Updated Timestamps:', data); // Debug log
      dispatch(updateWaGroupMessageBoundries(data));
    }
  }, [waGroupMessagesInfo]);

  return (
    <div className="chat-action-view-group-messages-container">
      <div
        className="pn-header chat-action-view-group-messages-header"
        style={{ paddingInline: '16px' }}
        key={waGroupMessagesInfo?.groupInfo?.name}
      >
        <div className="chat-action-view-group-messages-channel-info">
          <span style={{ ...theme.fontConfig.semiBold }}>
            {isWaGroupMessagesLoading ? (
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 12 }}
                width={150}
              />
            ) : (
              <span style={{ display: 'flex', alignItems: 'center' }}>
                {' '}
                <span style={{ display: 'flex' }}>
                  {waGroupMessagesInfo?.groupInfo?.icon ? (
                    <img
                      width={32}
                      height={32}
                      style={{ borderRadius: '50%', marginRight: '10px' }}
                      src={waGroupMessagesInfo.groupInfo.icon}
                      alt="avatar"
                    />
                  ) : (
                    <div
                      style={{
                        // marginLeft: '12px',
                        background: '#E5EFFF',
                        color: '#000',
                        padding: '4px',
                        borderRadius: '50%',
                        boxSizing: 'border-box',
                        fontSize: '8px',
                        fontFamily: 'Segoe-UI',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '10px',
                      }}
                    >
                      {/* {waGroupMessagesInfo?.groupInfo?.name?.[0]?.toUpperCase() ||
                        'G'} */}
                      <img
                        src={COMMS_SVGS.GroupIconFallback}
                        alt="fallback-icon"
                        width={32}
                        height={32}
                      />
                    </div>
                  )}
                </span>{' '}
                <span
                  className="primary-font-semibold"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    fontSize: '14px',
                    lineHeight: '20px',
                  }}
                >
                  <span>
                    {' '}
                    {startCase(
                      camelCase(waGroupMessagesInfo?.groupInfo?.name || '-')
                    )}{' '}
                  </span>{' '}
                  <span
                    className="primary-font-regular"
                    style={{
                      fontSize: '10px',
                      color: '#8c8c8c',
                      lineHeight: '16px',
                    }}
                  >
                    {waGroupMessagesInfo?.groupInfo?.participants
                      ?.slice(0, 3)
                      .map((participant) =>
                        participant.name.length > 15
                          ? `${participant.name.slice(0, 15)}...`
                          : participant.name
                      )
                      .join(', ')}
                    {waGroupMessagesInfo?.groupInfo?.participants?.length > 3
                      ? '...'
                      : ''}
                    ({waGroupMessagesInfo?.groupInfo?.participants?.length}{' '}
                    participants)
                  </span>
                </span>
              </span>
            )}
          </span>
        </div>
        <div className="chat-action-view-group-messages-channel-action primary-font-semibold">
          <COMMS_SVGS.CloseCross
            onClick={() => {
              dispatch(
                updateChatActionDrawer({
                  open: false,
                  type: ChatActionType.NONE,
                })
              );
            }}
            color="black"
            width={13}
            height={13}
            className="chat-action-view-group-messages-header-close"
          />
        </div>
      </div>
      <div className="chat-action-view-group-messages-info-section">
        <div className="chat-action-view-group-messages-conversation conversation">
          <MessageList
            isAppChannel={false}
            navigateToIssueThread={() => {}}
            showGroupMessages={true}
            channelId={''}
            listRefGroupMessages={listRefGroupMessages}
            listRef={listRef}
            messages={convertWhatsAppDataToEnvelopes(
              waGroupMessagesInfo,
              workspaceId
            )}
          />
        </div>
      </div>
    </div>
  );
};
