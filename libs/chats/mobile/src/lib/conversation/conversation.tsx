import React from 'react';
import {
  ConversationProps,
  chatStyles,
  useChatActionViewIssueThread,
  useGetCurrentChannelData,
} from '@zonofi/chats-common';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { conversationStyles } from '../styles';
import { ChatHeader } from '../chat-header';
import { MessageList } from '../message-list';
import { MessageInput } from '../message-input';
import { Text } from '../text';
import { colors } from '@zonofi/common';
import { ChannelTypeEnum, IssueStatus } from '@zonofi/seller-rtk-store';
import { MessageNotSent, CustomerOptedOut } from '../extra-chat-info';

interface ConversationMobileProps extends ConversationProps {
  issueThreadId?: string;
  onCheckInOrOut?: ((onBackPress?: boolean, direct?: boolean) => void) | false;
  headerRightSection?: JSX.Element[];
}

export const Conversation: React.FC<ConversationMobileProps> = ({
  onOpenDetails,
  onGoBack,
  navigateToIssueThread,
  issueThreadId,
  onCheckInOrOut = false,
  headerRightSection = [],
}) => {
  // hook
  const {
    hideInput,
    isApp,
    marketingMessageLimitExhausted,
    optedOut,
    channelId,
    type,
  } = useGetCurrentChannelData();
  const {
    channelDetails,
    onUpdateThread,
    updateThreadAPIResponse,
    isThreadActive,
    threadStatus: issueThreadStatus,
  } = useChatActionViewIssueThread({
    onSuccess: () => {},
    channelId: channelId,
  });

  const isIssueThread = type === ChannelTypeEnum.ISSUETHREAD;
  const IssueThreadAction: React.FC<{ isActive: boolean }> = ({ isActive }) => {
    return (
      <TouchableOpacity
        onPress={onUpdateThread}
        style={[
          styles.issueContainer,
          isActive ? styles.resolveAction : styles.reOpenAction,
        ]}
      >
        <Text
          style={[
            chatStyles.fontSemiBold14Primary,
            isActive ? styles.resolveActionText : styles.reOpenActionText,
          ]}
        >
          {updateThreadAPIResponse?.isLoading
            ? 'Please wait...'
            : isActive
              ? 'Close Issue'
              : 'Reopen'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[conversationStyles.flex1]}>
      <ChatHeader
        onOpenDetails={onOpenDetails}
        onGoBack={onGoBack}
        rightSection={[
          ...(isIssueThread
            ? [<IssueThreadAction isActive={isThreadActive} />]
            : []),
          ...headerRightSection,
        ]}
        isIssueThread={isIssueThread}
        issueThreadData={{
          channelName: channelDetails?.channelName || '',
          companyName: channelDetails?.companyName || '',
          issueStatus: issueThreadStatus as IssueStatus,
        }}
        onCheckInOrOut={onCheckInOrOut}
      />
      <View style={[conversationStyles.flex1]}>
        <MessageList
          isAppChannel={isApp}
          navigateToIssueThread={navigateToIssueThread}
          channelId={issueThreadId}
        />
        {marketingMessageLimitExhausted && <MessageNotSent />}
        {optedOut && <CustomerOptedOut />}
        <MessageInput
          hidden={isIssueThread ? !isThreadActive : hideInput}
          channelId={issueThreadId}
          onCheckInOrOut={onCheckInOrOut}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  issueContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  resolveAction: {
    backgroundColor: colors.black,
  },
  resolveActionText: {
    color: colors.white,
    textAlign: 'center',
    paddingBottom: 2,
  },
  reOpenAction: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.black,
  },
  reOpenActionText: {
    color: colors.black,
    textAlign: 'center',
    paddingBottom: 2,
  },
});
