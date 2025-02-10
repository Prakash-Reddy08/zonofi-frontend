import React, { useContext } from 'react';
import './view-whatsapp-group-messages-drawer.scss';
import { dispatch, updateChatActionDrawer } from '@zonofi/seller-rtk-store';
import { ChatSVGS, useChatActionViewIssueThread } from '@zonofi/chats-common';
import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import moment from 'moment';
import { MessageInput, MessageList } from '@zonofi/chats-web';
import { ChatActionType, MessageType , messageEnvelopeSchema} from '@zonofi/common';
import { Skeleton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { camelCase, startCase } from 'lodash';

interface WhatsAppParticipant {
  id: string;
  name: string;
}

interface WhatsAppGroupInfo {
  id: string;
  name: string;
  icon: string;
  size: number;
  participants: WhatsAppParticipant[];
}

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

interface WhatsAppGroupData {
  groupInfo: WhatsAppGroupInfo;
  messages: WhatsAppMessage[];
}

const sampleData: WhatsAppGroupData = {
  groupInfo: {
    id: "120363397590022981@g.us",
    name: "Zowaha customers",
    icon: "https://pps.whatsapp.net/v/t61.24694-24/473407688_1642571896614618_5037594324585874766_n.jpg?ccb=11-4&oh=01_Q5AaIIDJQmotTDRZiEla-8jds-Sr8ODglfCOfh-dTSZz9H3Q&oe=67B2C487&_nc_sid=5e03e0&_nc_cat=104",
    size: 3,
    participants: [
      {
        id: "917075852503@s.whatsapp.net",
        name: "917075852503"
      },
      {
        id: "919441239494@s.whatsapp.net",
        name: "919441239494"
      },
      {
        id: "919701778907@s.whatsapp.net",
        name: "919701778907"
      }
    ]
  },
  messages: [
    {
      id: "false_120363397590022981@g.us_4C9AB772ABF7FF0D37C83FE3126C0287_919701778907@c.us",
      timestamp: 1738777199,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi 11",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_B085C62AEFFE2C915D2C5083BBBBB351_919701778907@c.us",
      timestamp: 1738777167,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi 10",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_31336F194EA93EA516990DD134F1082D_919701778907@c.us",
      timestamp: 1738777068,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi10",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_E5066B3077F8E08C2900C9E66425EE71_919701778907@c.us",
      timestamp: 1738776935,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi9",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_C551FF047AE2B5E62E913EB28B8B0C14_919701778907@c.us",
      timestamp: 1738776858,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi8",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_8050E0684FBB3A3D854E03FAC0E7C5A2_919701778907@c.us",
      timestamp: 1738776818,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi8",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_3E9BE442B6BE285CF85D814A2C8D5F44_919701778907@c.us",
      timestamp: 1738776759,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi7",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_C2646BB736FD67592942FF6ED670CFED_919701778907@c.us",
      timestamp: 1738776717,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi 6",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_8350559992473B2DC32DA38CA6554543_919701778907@c.us",
      timestamp: 1738776689,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi 5",
      name: "Раахель",
      status: null
    },
    {
      id: "false_120363397590022981@g.us_A5445489EDA36830E57512ABA7329AC7_919701778907@c.us",
      timestamp: 1738776186,
      from: "919701778907",
      fromMe: false,
      hasMedia: false,
      body: "Hi 4",
      name: "Раахель",
      status: null
    }
  ]
}

const convertWhatsAppMessageToEnvelope = (message: WhatsAppMessage): typeof messageEnvelopeSchema._type => {
  return {
    channel: 'whatsapp',
    message: {
      type: MessageType.TEXT,
      sId: message.from,
      _id: message.id,
      text: message.body,
      cAt: message.timestamp,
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
    timetoken: message.timestamp,
    actions: {},
    uuid: message.id
  };
};

const convertWhatsAppDataToEnvelopes = (data: WhatsAppGroupData) => {
  return data.messages.map(convertWhatsAppMessageToEnvelope);
};

export const ViewWhatsappGroupMessagesDrawer: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Adding here so that hook can be used for mobile
  const onSuccess = () => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
  };

  const {
    channelDetails,
    channelDetailsIsLoading,
    subChannelId,
    onUpdateThread,
    navigateToIssueThread,
    updateThreadAPIResponse,
    isThreadActive,
  } = useChatActionViewIssueThread({ onSuccess });

  return (
    <div className="chat-action-view-issue-container">
      <div className="chat-action-view-issue-header">
        <div className="chat-action-view-issue-channel-info">
          <span
            className="chat-action-view-issue-channel-name"
            style={{ ...theme.fontConfig.semiBold }}
          >
            {channelDetailsIsLoading ? (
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
          messages={convertWhatsAppDataToEnvelopes(sampleData)}
        />
      </div>
     
    </div>
  );
};
