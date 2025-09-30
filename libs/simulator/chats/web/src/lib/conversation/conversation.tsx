import React, { useRef } from 'react';
import './conversation.scss';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { theme, FileUploadOutput } from '@zonofi/simulator-common';
import {
  ConversationProps,
  useGetCurrentChannelData,
} from '@zonofi/simulator-chats-common';
import { ChatHeader } from '../chat-header';
import { MessageList } from '../message-list';
import { MessageInput } from '../message-input';
import { CustomerOptedOut, MessageNotSent } from '../extra-chat-info';
import { SHARED_PNGS, globalStyles } from '@zonofi/shared';

interface ConversationWebProps extends ConversationProps {
  headerRightSection: JSX.Element;
  handleUploadMedia: (onSuccess: (files: FileUploadOutput[]) => void) => void;
  isBackShow?: boolean;
  onCustomerLocked: () => void;
  listRef?: React.MutableRefObject<HTMLDivElement | null>;
  listRefGroupMessages?: React.MutableRefObject<HTMLDivElement | null>;
  belowHeaderBanner?: JSX.Element;
}

export const Conversation: React.FC<ConversationWebProps> = ({
  onOpenDetails,
  headerRightSection,
  navigateToIssueThread,
  handleUploadMedia,
  onCustomerLocked,
  isBackShow,
  listRef,
  listRefGroupMessages,
  belowHeaderBanner,
}) => {
  const location = useLocation();

  const footerRef = useRef<HTMLDivElement | null>(null);

  const {
    channelId,
    hideInput,
    isApp,
    optedOut,
    marketingMessageLimitExhausted,
  } = useGetCurrentChannelData();

  return isEmpty(channelId) ? (
    <div
      className="pn-msg__empty"
      style={{
        ...theme.fontConfig.regular,
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumnAlCenter,
      }}
    >
      <img
        src={SHARED_PNGS.ThreadsNoView}
        style={globalStyles.mB10}
        alt="no conversation selected"
      />
      <div className="comms-font-size-medium" style={theme.fontConfig.semiBold}>
        {`No ${
          location?.pathname?.includes('thread') ? 'thread' : 'channel'
        } selected`}
      </div>
      <div
        className="comms-font-size-medium"
        style={{
          ...theme.fontConfig.regular,
          maxWidth: 257,
          textAlign: 'center',
        }}
      >
        {`Please select one message from the ${
          location?.pathname?.includes('thread') ? 'thread' : 'channel'
        } bar.`}
      </div>
    </div>
  ) : (
    <div
      className="conversation"
      style={{
        // backgroundImage: `url(https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/chat-background.svg)`,
        // backgroundRepeat: 'repeat',
        backgroundColor: '#ebe3d2',
      }}
    >
      <ChatHeader
        onOpenDetails={onOpenDetails}
        rightSection={headerRightSection}
        isBackShow={isBackShow}
        belowHeaderBanner={belowHeaderBanner}
      />

      <MessageList
        isAppChannel={isApp}
        navigateToIssueThread={navigateToIssueThread}
        footerRef={footerRef}
        showGroupMessages={false}
        listRef={listRef}
        listRefGroupMessages={listRefGroupMessages}
      />
      {marketingMessageLimitExhausted && <MessageNotSent />}
      {optedOut && <CustomerOptedOut />}
      <MessageInput
        hidden={hideInput}
        handleUploadMedia={handleUploadMedia}
        onCustomerLocked={onCustomerLocked}
        footerRef={footerRef}
      />
    </div>
  );
};
