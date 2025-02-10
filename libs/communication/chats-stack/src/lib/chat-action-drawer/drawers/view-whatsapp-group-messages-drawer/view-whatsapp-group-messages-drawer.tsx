import React, { useContext } from 'react';
import './view-whatsapp-group-messages-drawer.scss';
import { dispatch, getWaGroupMessagesInfo, getWaGroupMessagesLoading, GetWaGroupMessagesResponse, updateChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import { MessageList } from '@zonofi/chats-web';
import { ChatActionType, MessageType , messageEnvelopeSchema} from '@zonofi/common';
import { Skeleton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { camelCase, startCase } from 'lodash';





interface WhatsAppMessage {
  id: string;
  timestamp: number;
  from: string;
  fromMe: boolean;
  hasMedia: boolean;
  body: string;
  name: string;
  status: string | null;
}


const convertWhatsAppMessageToEnvelope = (message: WhatsAppMessage): typeof messageEnvelopeSchema._type => {
  return {
    channel: 'whatsapp',
    message: {
      type: MessageType.TEXT,
      sId: message.from,
      _id: message.id,
      text: message.body,
      cAt:Number(`${message.timestamp}0000000`),
      user: {
        id: message.from,
        firstName: message.name,
      },
      waConfig: {
        whatsappPhoneNo: message.from,
        wabaId: null,
        displayName: message.name,
        id: message.from,
        provider: 'whatsapp'
      }
    },
    timetoken: Number(`${message.timestamp}0000000`),
    actions: {},
    uuid: message.id
  };
};

const convertWhatsAppDataToEnvelopes = (data: GetWaGroupMessagesResponse) => {
  return [...data.messages].reverse().map(convertWhatsAppMessageToEnvelope);
};

export const ViewWhatsappGroupMessagesDrawer: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Adding here so that hook can be used for mobile
  const onSuccess = () => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
  };

  const isWaGroupMessagesLoading = useAppSelector(getWaGroupMessagesLoading);
  const waGroupMessagesInfo = useAppSelector(getWaGroupMessagesInfo);

  return (
    <div className="chat-action-view-issue-container">
      <div className="chat-action-view-issue-header">
        <div className="chat-action-view-issue-channel-info">
          <span
            className="chat-action-view-issue-channel-name"
            style={{ ...theme.fontConfig.semiBold }}
          >
            {isWaGroupMessagesLoading ? (
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 12 }}
                width={150}
              />
            ) : (
              startCase(camelCase('High Value Customers'))
            )}
          </span>
        
        </div>
        <div className="chat-action-view-issue-channel-action">
        
        

          <COMMS_SVGS.CloseCross
            onClick={() => {
              dispatch(
                updateChatActionDrawer({
                  open: false,
                  type: ChatActionType.NONE,
                })
              );
            }}
            color="#808285"
            width={13}
            height={13}
            className="chat-action-view-issue-header-close"
          />
        </div>
      </div>
      <div className="chat-action-view-issue-info-section"></div>
      <div className="chat-action-view-issue-conversation conversation">
        <MessageList
          isAppChannel={false}
          navigateToIssueThread={() => {}}
          channelId={''}
          messages={convertWhatsAppDataToEnvelopes(waGroupMessagesInfo)}
        />
      </div>
     
    </div>
  );
};
