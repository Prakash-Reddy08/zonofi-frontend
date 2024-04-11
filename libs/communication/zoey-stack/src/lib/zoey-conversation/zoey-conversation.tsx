import React, { useEffect, useRef } from 'react';
import {
  ZoeyEmptyChat,
  ZoeyMessageBubble,
  ZoeyReminderCard,
} from '../zoey-components';
import { ZoeyMessageType, getFormattedAmount } from '@zonofi/shared';
import './zoey-conversation.scss';
import {
  dispatch,
  getZoeyActiveScreen,
  getZoeyMessages,
  updateZoeyMessages,
  updateZoeyScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PendingInvoices, PendingSubmittedOrders } from '../zoey-pages';

export const ZoeyConversation: React.FC<any> = () => {
  const conversationRef = useRef<HTMLDivElement>(null);
  const zoeyCurrentScreen = useAppSelector(getZoeyActiveScreen);
  const zoeyMessages = useAppSelector(getZoeyMessages);

  const dummyMessages: {
    messageType: ZoeyMessageType;
    message: any;
    author: 'zoey' | 'me';
  }[] = [
    {
      messageType: ZoeyMessageType.TEXT,
      message: 'Hi Ramesh. Good Morning!',
      author: 'zoey',
    },
    {
      messageType: ZoeyMessageType.TEXT,
      message: 'Hi Zoey',
      author: 'me',
    },
    {
      messageType: ZoeyMessageType.TEXT,
      message:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      author: 'zoey',
    },
    {
      messageType: ZoeyMessageType.TEXT,
      message:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).",
      author: 'me',
    },
    {
      messageType: ZoeyMessageType.CONFIRM_ORDER_REMINDER,
      message: (
        <ZoeyReminderCard
          type={ZoeyMessageType.CONFIRM_ORDER_REMINDER}
          data={{
            todayPendingOrderToBeConfirmed: '10',
            pastPendingOrdersToBeConfirmed: '60',
          }}
        />
      ),
      author: 'zoey',
    },
    {
      messageType: ZoeyMessageType.CREATE_INVOICE_REMINDER,
      message: (
        <ZoeyReminderCard
          type={ZoeyMessageType.CREATE_INVOICE_REMINDER}
          data={{
            todayPendingOrdersToBeInvoiced: '10',
            pastPendingOrdersToBeInvoiced: '60',
          }}
        />
      ),
      author: 'zoey',
    },
    {
      messageType: ZoeyMessageType.COMPLETE_ORDER_REMINDER,
      message: (
        <ZoeyReminderCard
          type={ZoeyMessageType.COMPLETE_ORDER_REMINDER}
          data={{
            todayIncompleteOrders: '10',
            pastIncompleteOrders: '60',
          }}
        />
      ),
      author: 'zoey',
    },
    {
      messageType: ZoeyMessageType.PAYMENT_REQUEST_REMINDER,
      message: (
        <ZoeyReminderCard
          type={ZoeyMessageType.PAYMENT_REQUEST_REMINDER}
          data={{
            todaysDues: '10',
            pastDues: '25',
            todayDueAmount: getFormattedAmount(15000),
            pastDueAmount: getFormattedAmount(120000),
          }}
        />
      ),
      author: 'zoey',
    },
  ];

  const renderConversation = () => {
    switch (zoeyCurrentScreen) {
      case 'welcome':
        return <ZoeyEmptyChat />;
      case 'chat':
        return zoeyMessages?.map((message) => {
          return (
            <ZoeyMessageBubble
              messageType={message?.messageType}
              message={message?.message}
              author={message?.author}
            />
          );
        });
      case 'pendingInvoices':
        return <PendingInvoices />;
      case 'pendingSubmittedOrders':
        return <PendingSubmittedOrders />;
      default:
        return null;
    }
  };

  useEffect(() => {
    setTimeout(() => {
      dispatch(updateZoeyMessages({ messages: dummyMessages }));
      dispatch(updateZoeyScreen('chat'));
    }, 2000);
  }, []);

  useEffect(() => {
    if (conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight;
    }
  }, [conversationRef, zoeyMessages, zoeyCurrentScreen]);

  return (
    <div
      className={`zoey-conversation ${
        zoeyCurrentScreen === 'chat' || zoeyCurrentScreen === 'welcome'
          ? 'zoey-conversation-chat-bg'
          : 'zoey-conversation-page-bg'
      }`}
      ref={conversationRef}
    >
      {renderConversation()}
    </div>
  );
};
