import React, { useCallback, useEffect, useRef, useState } from 'react';
import './conversation.scss';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { theme, FileUploadOutput } from '@zonofi/common';
import {
  ConversationProps,
  useGetCurrentChannelData,
} from '@zonofi/chats-common';
import type { MessageEnvelope } from '@zonofi/common';
import { ChatHeader } from '../chat-header';
import { MessageList } from '../message-list';
import { MessageInput } from '../message-input';
import { BulkActionFooter } from '../bulk-action-footer';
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

  const [selectedMessageIds, setSelectedMessageIds] = useState<Set<string>>(
    () => new Set()
  );
  const [allMessages, setAllMessages] = useState<(string | MessageEnvelope)[]>(
    []
  );

  const onSelectionChange = useCallback(
    (messageId: string, selected: boolean) => {
      setSelectedMessageIds((prev) => {
        const next = new Set(prev);
        if (selected) next.add(messageId);
        else next.delete(messageId);
        return next;
      });
    },
    []
  );

  const onMessagesChange = useCallback(
    (messages: (string | MessageEnvelope)[]) => {
      setAllMessages(messages);
    },
    []
  );

  const selectedEnvelopes: MessageEnvelope[] = allMessages.filter(
    (item): item is MessageEnvelope =>
      typeof item === 'object' &&
      item != null &&
      'message' in item &&
      selectedMessageIds.has((item as MessageEnvelope).message?._id ?? '')
  ) as MessageEnvelope[];

  const firstSelectedEnvelope: MessageEnvelope | null =
    selectedEnvelopes[0] ?? null;

  const combinedOrderText =
    selectedEnvelopes.length > 0
      ? selectedEnvelopes
          .map((e) => e?.message?.text)
          .filter(Boolean)
          .join('\n')
      : '';

  const selectionLabel = 'Messages';

  const {
    channelId,
    hideInput,
    isApp,
    optedOut,
    marketingMessageLimitExhausted,
  } = useGetCurrentChannelData();

  useEffect(() => {
    setSelectedMessageIds(new Set());
  }, [location.pathname, channelId]);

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
        {`No ${location?.pathname?.includes('thread') ? 'thread' : 'channel'} selected`}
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
        selectedMessageIds={selectedMessageIds}
        onSelectionChange={onSelectionChange}
        onMessagesChange={onMessagesChange}
      />
      {marketingMessageLimitExhausted && <MessageNotSent />}
      {optedOut && <CustomerOptedOut />}
      {selectedMessageIds.size > 0 && (
        <BulkActionFooter
          selectedCount={selectedMessageIds.size}
          onClearSelection={() => setSelectedMessageIds(new Set())}
          firstSelectedEnvelope={firstSelectedEnvelope}
          combinedOrderText={combinedOrderText}
          channelId={channelId}
          selectionLabel={selectionLabel}
        />
      )}
      <MessageInput
        hidden={hideInput}
        handleUploadMedia={handleUploadMedia}
        onCustomerLocked={onCustomerLocked}
        footerRef={footerRef}
      />
    </div>
  );
};
