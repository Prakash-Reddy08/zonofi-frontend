import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import {
  ChatHeaderProps,
  chatStyles,
  ChatSVGS,
  useGetCurrentChannelData,
} from '@zonofi/chats-common';
import { colors, isIos, theme, titleTruncate } from '@zonofi/common';
import {
  ChannelTypeEnum,
  getActiveVisitCustomer,
  IssueStatus as IssueStatusEnum,
  TrackEventType,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { Text } from '../text';
import { CheckinTooltipContent, Tooltip, useTooltip } from '../tooltip';
import { IssueStatus } from './issue-status';
import { TouchableEvent } from '../touchable-event';

interface ChatHeaderMobileProps extends ChatHeaderProps {
  // actions
  onCheckInOrOut?: ((onBackPress?: boolean, direct?: boolean) => void) | false;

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
  onCheckInOrOut = false,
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
  const [isShowCheckinToolTip, setIsShowCheckinToolTip] = React.useState(false);

  React.useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (isSales && type === ChannelTypeEnum.CUSTOMERTHREAD) {
      timeout = setTimeout(() => {
        setIsShowCheckinToolTip(true);
      }, 1000);
    }

    return () => clearTimeout(timeout);
  }, [isSales, type]);

  const {
    ref: checkinRef,
    onLayout: onCheckInLayout,
    onClose: onToolTipClose,
    showToolTip,
    tooltipPosition,
  } = useTooltip(isShowCheckinToolTip);
  const title = isIssueThread ? issueThreadData?.channelName : channelName;

  const activeVisitCustomer = useAppSelector(getActiveVisitCustomer);
  const isAreadyCheckedIn =
    !isUndefined(activeVisitCustomer) && activeVisitCustomer?.id === customerId;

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
          <TouchableEvent onPress={onGoBack}>
            <ChatSVGS.BackIcon />
          </TouchableEvent>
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
                {titleTruncate(title || '', 30)}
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
            onCheckInOrOut && (
              <TouchableEvent onPress={() => onCheckInOrOut(false, true)}>
                {isAreadyCheckedIn && <ChatSVGS.GreenTickCheckIn />}
                {!isAreadyCheckedIn && (
                  <View ref={checkinRef} onLayout={onCheckInLayout}>
                    <ChatSVGS.CheckIn />
                  </View>
                )}
              </TouchableEvent>
            )}
          {!!rightSection.length &&
            rightSection?.map((section, index) => (
              <React.Fragment key={index}>{section}</React.Fragment>
            ))}
          {!isIssueThread && type === ChannelTypeEnum.CUSTOMERTHREAD && (
            <View style={[conversationStyles.flexRowAlCenter]}>
              <TouchableEvent
                onPress={onOpenDetails}
                eventType={TrackEventType.CUSTOMER_PROFILE_OPEN}
              >
                <ChatSVGS.MarketInfoIcon />
              </TouchableEvent>
            </View>
          )}
          {(isIssueThread || type !== ChannelTypeEnum.CUSTOMERTHREAD) && (
            <View style={[conversationStyles.flexRowAlCenter]}>
              <TouchableEvent
                onPress={onOpenDetails}
                eventType={TrackEventType.CLICKS_DETAILS}
              >
                <ChatSVGS.InfoIcon color={theme.text.primary} />
              </TouchableEvent>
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
    paddingTop: isIos() ? 0 : 40,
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
