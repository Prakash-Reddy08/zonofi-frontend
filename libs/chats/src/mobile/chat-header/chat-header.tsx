import React from 'react';
import { StatusBar, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Text } from '../text';
import { colors, theme, titleTruncate } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import {
  ChatHeaderProps,
  ChatSVGS,
  chatStyles,
  useGetCurrentChannelData,
} from '../../common';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { IssueStatus as IssueStatusEnum } from '@zonofi/seller-rtk-store';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';
import { IssueStatus } from './issue-status';

interface ChatHeaderMobileProps extends ChatHeaderProps {
  // actions
  onCheckin?: (() => void) | false;

  rightSection?: JSX.Element;
  isShowRightSection?: boolean;
  isIssueThread?: boolean;
  isCustomerThread?: boolean;
  issueThreadData: {
    channelName: string;
    companyName: string;
    issueStatus: IssueStatusEnum;
  };
}
export const ChatHeader: React.FC<ChatHeaderMobileProps> = ({
  onGoBack,
  onOpenDetails,
  onCheckin = false,

  rightSection,
  isShowRightSection = false,
  isIssueThread = false,
  issueThreadData,
  isCustomerThread = false,
}) => {
  const { channelName, channelMembersCount, locked, type } =
    useGetCurrentChannelData();
  const title = isIssueThread ? issueThreadData?.channelName : channelName;
  return (
    <>
      <View
        style={[
          conversationStyles.flexRowAlCenterJcSpaceBetn,
          styles.container,
        ]}
      >
        <StatusBar translucent backgroundColor={'transparent'} />
        <View style={[conversationStyles.flexRowAlCenter, styles.leftSection]}>
          <TouchableOpacity onPress={onGoBack}>
            <ChatSVGS.BackIcon />
          </TouchableOpacity>
          <View>
            <Text style={[chatStyles.fontSemiBold16Primary, styles.title]}>
              {titleTruncate(startCase(camelCase(title)), 30)}
              {!isIssueThread && locked && <ChatSVGS.Lock />}
            </Text>
            {!isIssueThread && channelMembersCount && (
              <Text style={[chatStyles.fontRegular12Secondary]}>
                {channelMembersCount}
              </Text>
            )}
            {isIssueThread && !!issueThreadData?.companyName && (
              <Text style={[chatStyles.fontRegular12Secondary]}>
                {issueThreadData?.companyName}
              </Text>
            )}
          </View>
        </View>
        <View style={[conversationStyles.flexRowAlCenter, styles.rightSection]}>
          {isShowRightSection && rightSection}
          {isCustomerThread && !isIssueThread && onCheckin && (
            <TouchableOpacity onPress={onCheckin}>
              <ChatSVGS.CheckIn />
            </TouchableOpacity>
          )}
          <View style={[conversationStyles.flexRowAlCenter]}>
            <TouchableOpacity onPress={onOpenDetails}>
              {type === ChannelTypeEnum.CUSTOMERTHREAD ? (
                <ChatSVGS.MarketInfoIcon />
              ) : (
                <ChatSVGS.InfoIcon color={theme.text.primary} />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {isIssueThread && (
        <IssueStatus
          status={issueThreadData?.issueStatus || IssueStatusEnum.OPEN}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: theme.chat.header,
    borderBottomWidth: 1,
    borderBottomColor: colors.silverBlue,
  },
  leftSection: {
    gap: 12,
  },
  rightSection: {
    alignSelf: 'flex-end',
    gap: 12,
  },
  title: { maxWidth: ACTUAL_WIDTH * 0.5 },
});
