import { useNavigation } from '@react-navigation/native';
import { ChatSVGS, useGetChannelDetails } from '@zonofi/chats-common';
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
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  GestureResponderEvent,
  Pressable,
  View,
} from 'react-native';
import { Avatar, Text } from '../common';
import { IssueThreadAvatar } from './issue-thread-avatar';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import { MessageCounter } from './show-message-counter';
import { useStartProfiler } from '@shopify/react-native-performance';

interface ThreadItemProps {
  data: ChannelDetails;
}

const ThreadItemView: React.FC<ThreadItemProps> = ({ data }) => {
  const navigation = useNavigation();
  const startNavigationTTITimer = useStartProfiler();
  const [isloading, setIsloading] = useState(false);
  const isDistributor = useGetLoggedInUserType() === 'distributor';

  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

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

  const handleChannelResponse = (data?: ChannelDetails) => {
    if (isDistributor || isCustomerThread) {
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: customerId,
          principalWorkspaceId: sellerWorkspaceId,
          spaceName: channelName,
        })
      );
    }
    if (isIssueThread) {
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
      startNavigationTTITimer({
        source: 'ConversationScreen',
      });
    }
    setIsloading(false);
  };

  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: (data) => handleChannelResponse(data),
    onError: () => handleChannelResponse(),
  });

  const onPress = useCallback(
    (event: GestureResponderEvent) => {
      setIsloading(true);
      getChannelDetails(channelId);
      startNavigationTTITimer({
        source: 'ConversationScreen',
        uiEvent: event,
      });
    },
    [channelId, getChannelDetails]
  );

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
      {isloading && (
        <View style={globalStyles.threadLoader}>
          <ActivityIndicator
            size="small"
            color={colors['lightTheme'].grey75Opacity}
          />
        </View>
      )}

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
            <View style={[globalStyles.flexRow, globalStyles.gap4]}>
              {threadTags
                .slice(0, 3)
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
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
};

export const ThreadItem = React.memo(ThreadItemView);
