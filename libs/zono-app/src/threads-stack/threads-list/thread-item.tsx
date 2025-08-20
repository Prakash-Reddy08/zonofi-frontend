import React from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  ChatSVGS,
  useGetChannelDetails,
  useUpdateLastVisitedTime,
} from '@zonofi/chats-common';
import { displayDateTime, titleTruncate } from '@zonofi/common';
import {
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getSelectedPrincipalAccount,
  IssueTransactionType,
  store,
  updateSelectedPrincipal,
  useGetLoggedInUserType,
  useAppSelector,
  getChannelUnreadMesssageCount,
  updateCurrentChannel,
  updateUnreadMessageCount,
  getFieldAutomationConfig,
  getActiveVisitCustomer,
} from '@zonofi/seller-rtk-store';
import { Avatar, Tag, Text } from '../../common';
import { IssueThreadAvatar } from '../issue-thread-avatar';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../../constants';
import { MessageCounter } from '../show-message-counter';
import { InviteUserType } from '../../types';
import { Strings } from '../../locales';
import { isUndefined } from 'lodash';

interface ThreadItemProps {
  data: ChannelDetails;
  onActiveCheckIn?: () => void;
}

const ThreadItemView: React.FC<ThreadItemProps> = ({
  data,
  onActiveCheckIn,
}) => {
  const navigation = useNavigation();
  const loggedInUser = useGetLoggedInUserType();
  const isSales = loggedInUser === InviteUserType.SALES_LOWER;
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const { disableRetailingWithoutCheckIn } =
    useAppSelector(getFieldAutomationConfig) || {};
  const { getChannelDetails } = useGetChannelDetails({});
  const { updateLastVisit } = useUpdateLastVisitedTime();

  const {
    id: channelId,
    type,
    customerId = '',
    sellerWorkspaceId = '',
    channelName,
    transactionType = IssueTransactionType.UNKNOWN,
    description,
    companyName,
    profilePic,
    latestMessage = Strings.NO_MSG_AVAILABLE,
    latestMessageTimeToken = '0',
    threadTags = [],
    optedOut = false,
  } = data || {};

  const isCustomerThread = type === ChannelTypeEnum.CUSTOMERTHREAD;
  const isIssueThread = type === ChannelTypeEnum.ISSUETHREAD;
  const channelTitle = channelName || description || channelId;
  const unreadCount = useAppSelector(getChannelUnreadMesssageCount(channelId));
  const [isTagsExpanded, setIsTagsExpanded] = React.useState<boolean>(false);
  const activeCheckinCustomer = useAppSelector(getActiveVisitCustomer);
  const showActiveCheckinModal =
    !isUndefined(activeCheckinCustomer) &&
    activeCheckinCustomer?.id !== customerId;

  const remainingTagsCount = React.useMemo(
    () => threadTags.length - 2,
    [threadTags.length],
  );

  const onHandleTagExpanded = React.useCallback(() => {
    setIsTagsExpanded((prev) => !prev);
  }, []);

  const navigateToScreen = (stack: string, screen: string) => {
    //@ts-ignore
    navigation.navigate(stack, { screen });
  };

  const onPress = () => {
    // Update the current channel ID
    getChannelDetails(channelId);
    dispatch(updateCurrentChannel(channelId));

    if (isCustomerThread) {
      // Update selected principal for customer threads
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: customerId,
          principalWorkspaceId: sellerWorkspaceId,
          spaceName: channelName,
        }),
      );

      // If it is a customer thread and sales user and disableRetailingWithoutCheckIn config is true, navigate to check-in screen
      if (isSales && disableRetailingWithoutCheckIn) {
        if (showActiveCheckinModal) {
          onActiveCheckIn?.();
          return;
        }
      }
    }

    // Update unread count to 0 and navigate to conversation screen
    dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
    updateLastVisit({ channelId, isCustomerThread });
    navigateToScreen(
      ZONOAPPROUTES.THREADS_STACK,
      ZONOAPPROUTES.CONVERSATION_SCREEN,
    );
  };

  return (
    <Pressable
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.width100,
        globalStyles.pR16,
        globalStyles.pV16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
      onPress={onPress}
    >
      <View style={[globalStyles.flexRow, globalStyles.gap16]}>
        {isIssueThread ? (
          <IssueThreadAvatar type={transactionType} />
        ) : (
          <Avatar
            id={channelId}
            title={channelTitle || '#'}
            profileUrl={profilePic}
            styles={[globalStyles.mL16, globalStyles.alignSelfCenter]}
          />
        )}
        <View style={[globalStyles.flex1, globalStyles.alignSelfCenter]}>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenterJcSpaceBetn,
            ]}
          >
            <View>
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap2]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {titleTruncate(channelTitle || '-', 20)}
                </Text>
                {optedOut && (
                  <ChatSVGS.Unsubscribe
                    color={colors['lightTheme'].red70Opacity}
                  />
                )}
              </View>
              {isIssueThread && !!companyName && (
                <Text
                  style={[
                    globalStyles.mT2,
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textPrimaryGrey,
                    },
                  ]}
                >
                  {companyName}
                </Text>
              )}
            </View>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {displayDateTime(latestMessageTimeToken, 'short')}
            </Text>
          </View>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenterJcSpaceBetn,
            ]}
          >
            <Text
              numberOfLines={1}
              style={[
                globalStyles.ttHovesRegular14,
                globalStyles.lineHeight24,
                globalStyles.overflowHidden,
                {
                  color: colors['lightTheme'].darkGrey,
                  maxWidth: ACTUAL_WIDTH * 0.5,
                },
              ]}
            >
              {latestMessage}
            </Text>
            {unreadCount > 0 && (
              <MessageCounter
                number={unreadCount}
                containerStyle={globalStyles.alignSelfFlexEnd}
              />
            )}
          </View>
          {threadTags.length > 0 && (
            <TouchableOpacity
              style={[
                globalStyles.flexRow,
                globalStyles.flexWrap,
                globalStyles.gap4,
              ]}
              onPress={onHandleTagExpanded}
              disabled={remainingTagsCount <= 0}
            >
              {threadTags
                .slice(0, isTagsExpanded ? remainingTagsCount + 2 : 2)
                .map(({ backgroundColor, color, text, icon: Icon }, index) => (
                  <View
                    key={index}
                    style={[
                      globalStyles.flexRowAlCenter,
                      globalStyles.pH4,
                      globalStyles.borderRd4,
                      globalStyles.mT2,
                      globalStyles.alignSelfFlexStart,
                      globalStyles.gap2,
                      {
                        backgroundColor,
                      },
                    ]}
                  >
                    {Icon && <Icon />}
                    <Text
                      style={[
                        globalStyles.ttHovesMedium10,
                        {
                          color,
                        },
                      ]}
                    >
                      {text}
                    </Text>
                  </View>
                ))}
              {!isTagsExpanded && remainingTagsCount > 0 && (
                <Tag
                  key="remaining_count"
                  text={`+${remainingTagsCount}`}
                  backgroundColor={colors['lightTheme'].snowColor}
                  textColor={colors['lightTheme'].black}
                  font={globalStyles.ttHovesRegular10}
                />
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Pressable>
  );
};

export const ThreadItem = React.memo(ThreadItemView);
