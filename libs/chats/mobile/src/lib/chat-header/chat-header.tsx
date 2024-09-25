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
} from '@zonofi/chats-common';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import {
  getVisitedCustomers,
  IssueStatus as IssueStatusEnum,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';
import { IssueStatus } from './issue-status';

interface ChatHeaderMobileProps extends ChatHeaderProps {
  // actions
  onCheckin?: (() => void) | false;

  rightSection?: JSX.Element[];
  isIssueThread?: boolean;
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

  rightSection = [],
  isIssueThread = false,
  issueThreadData,
}) => {
  const { channelName, channelMembersCount, locked, type, customerId } =
    useGetCurrentChannelData();
  const title = isIssueThread ? issueThreadData?.channelName : channelName;

  const visitedCustomers = useAppSelector(getVisitedCustomers);
  const isAreadyCheckedIn = !!visitedCustomers.find(
    (customer) => customer.customerId === customerId
  );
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
            <Text
              style={[
                chatStyles.fontSemiBold16Primary,
                styles.title,
                !!rightSection?.length && {
                  maxWidth: ACTUAL_WIDTH * 0.4,
                },
              ]}
            >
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
          {!isIssueThread &&
            type === ChannelTypeEnum.CUSTOMERTHREAD &&
            onCheckin && (
              <TouchableOpacity
                onPress={onCheckin}
                disabled={isAreadyCheckedIn}
              >
                {isAreadyCheckedIn ? (
                  <ChatSVGS.GreenTickCheckIn />
                ) : (
                  <ChatSVGS.CheckIn />
                )}
              </TouchableOpacity>
            )}
          {!isIssueThread && type === ChannelTypeEnum.CUSTOMERTHREAD && (
            <View style={[conversationStyles.flexRowAlCenter]}>
              <TouchableOpacity onPress={onOpenDetails}>
                <ChatSVGS.MarketInfoIcon />
              </TouchableOpacity>
            </View>
          )}
          {!!rightSection.length && rightSection?.map((section) => section)}
          {(isIssueThread || type !== ChannelTypeEnum.CUSTOMERTHREAD) && (
            <View style={[conversationStyles.flexRowAlCenter]}>
              <TouchableOpacity onPress={onOpenDetails}>
                <ChatSVGS.InfoIcon color={theme.text.primary} />
              </TouchableOpacity>
            </View>
          )}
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
