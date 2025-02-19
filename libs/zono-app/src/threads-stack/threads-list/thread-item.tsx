import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ChatSVGS, updateLastVisitTimetoken } from '@zonofi/chats-common';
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
  updateCheckinCustomer,
  getTodayVisitedCustomers,
  CustomerVisitStatus,
} from '@zonofi/seller-rtk-store';
import { Pressable, TouchableOpacity, View } from 'react-native';
import { Avatar, Tag, Text } from '../../common';
import { IssueThreadAvatar } from '../issue-thread-avatar';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../../constants';
import { MessageCounter } from '../show-message-counter';
import { usePubNub } from 'pubnub-react';
import { InviteUserType } from '../../types';
import { Strings } from '../../locales';

interface ThreadItemProps {
  data: ChannelDetails;
}

const ThreadItemView: React.FC<ThreadItemProps> = ({ data }) => {
  const pubnub = usePubNub();
  const navigation = useNavigation();
  const loggedInUser = useGetLoggedInUserType();
  const isSales = loggedInUser === InviteUserType.SALES_LOWER;

  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const { disableRetailingWithoutCheckIn } =
    useAppSelector(getFieldAutomationConfig) || {};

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
  const channelTitle = channelName || description;
  const unreadCount = useAppSelector(getChannelUnreadMesssageCount(channelId));
  const [isTagsExpanded, setIsTagsExpanded] = React.useState<boolean>(false);
  const isCheckedIn =
    useAppSelector(getTodayVisitedCustomers)?.[customerId] ===
    CustomerVisitStatus.CHECKED_IN;

  const remainingTagsCount = React.useMemo(
    () => threadTags.length - 2,
    [threadTags.length]
  );

  const onHandleTagExpanded = React.useCallback(() => {
    setIsTagsExpanded((prev) => !prev);
  }, []);

  const onPress = () => {
    dispatch(updateCurrentChannel(channelId));
    dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
    updateLastVisitTimetoken(pubnub, channelId);
    if (isCustomerThread) {
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: customerId,
          principalWorkspaceId: sellerWorkspaceId,
          spaceName: channelName,
        })
      );
      if (isSales && disableRetailingWithoutCheckIn && !isCheckedIn) {
        dispatch(
          updateCheckinCustomer({
            id: customerId,
            name: channelName,
          })
        );
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SALES_STACK, {
          screen: ZONOAPPROUTES.CHECKIN_SCREEN,
        });
      } else {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
        });
      }
    } else if (isIssueThread) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.ISSUE_THREAD_SCREEN,
        params: {
          id: channelId,
        },
      });
    } else {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    }
  };

  return (
    <Pressable
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.width100,
        globalStyles.pR16,
        globalStyles.pV16,
      ]}
      onPress={onPress}
    >
      <View style={[globalStyles.flexRow, globalStyles.gap16]}>
        {isIssueThread ? (
          <IssueThreadAvatar type={transactionType} />
        ) : (
          <Avatar
            title={channelTitle}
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
                  {titleTruncate(channelTitle, 20)}
                </Text>
                {optedOut && <ChatSVGS.Unsubscribe color="#DD360C" />}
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
                {
                  color: colors['lightTheme'].darkGrey,
                  overflow: 'hidden',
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
