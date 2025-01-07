import {
  ChatHeaderProps,
  chatStyles,
  ChatSVGS,
  useGetCurrentChannelData,
} from '@zonofi/chats-common';
import { colors, theme, titleTruncate } from '@zonofi/common';
import {
  ChannelTypeEnum,
  getTodayVisitCustomerIds,
  IssueStatus as IssueStatusEnum,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import React from 'react';
import { StatusBar, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { Text } from '../text';
import { CheckinTooltipContent, Tooltip, useTooltip } from '../tooltip';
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
  const {
    channelName,
    locked,
    type,
    customerId,
    optedOut = false,
    customerCode,
  } = useGetCurrentChannelData();

  const isSales = useGetLoggedInUserType() === 'sales';
  const isShowCheckinToolTip =
    isSales && type === ChannelTypeEnum.CUSTOMERTHREAD;

  const {
    ref: checkinRef,
    onLayout: onCheckInLayout,
    onClose: onToolTipClose,
    showToolTip,
    tooltipPosition,
  } = useTooltip(isShowCheckinToolTip);
  const title = isIssueThread ? issueThreadData?.channelName : channelName;

  const visitedCustomers = useAppSelector(getTodayVisitCustomerIds);
  const isAreadyCheckedIn = !!visitedCustomers[customerId || ''];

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
            <View style={[conversationStyles.flexRowAlCenter, styles.titleGap]}>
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
              </Text>
              {optedOut && <ChatSVGS.Unsubscribe color="#DD360C" />}
              {!isIssueThread && locked && <ChatSVGS.Lock />}
            </View>
            {/* {!isIssueThread && channelMembersCount && (
              <Text style={[chatStyles.fontRegular12Secondary]}>
                {channelMembersCount}
              </Text>
            )} */}
            {!isIssueThread && customerCode && (
              <Text style={[chatStyles.fontRegular12Secondary]}>
                {titleTruncate(customerCode, 30)}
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
                {isAreadyCheckedIn && <ChatSVGS.GreenTickCheckIn />}
                {!isAreadyCheckedIn && (
                  <View ref={checkinRef} onLayout={onCheckInLayout}>
                    <ChatSVGS.CheckIn />
                  </View>
                )}
              </TouchableOpacity>
            )}
          {!!rightSection.length && rightSection?.map((section) => section)}
          {!isIssueThread && type === ChannelTypeEnum.CUSTOMERTHREAD && (
            <View style={[conversationStyles.flexRowAlCenter]}>
              <TouchableOpacity onPress={onOpenDetails}>
                <ChatSVGS.MarketInfoIcon />
              </TouchableOpacity>
            </View>
          )}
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
      <Tooltip
        showToolTip={showToolTip}
        onClose={onToolTipClose}
        top={tooltipPosition.top + tooltipPosition.height + 5}
        left={tooltipPosition.left / 2}
        containerstyle={styles.tooltipContainer}
      >
        <CheckinTooltipContent
          position={tooltipPosition}
          onPress={onToolTipClose}
        />
      </Tooltip>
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
  titleGap: { gap: 2 },
  tooltipContainer: {
    backgroundColor: '#589981',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
});
