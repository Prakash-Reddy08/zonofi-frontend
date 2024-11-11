import { useNavigation } from '@react-navigation/native';
import { ChatSVGS, useGetChannelDetails } from '@zonofi/chats-common';
import { displayDateTime, titleTruncate } from '@zonofi/common';
import {
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getSelectedPrincipalAccount,
  store,
  updateSelectedPrincipal,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  Avatar,
  MessageCounter,
  Strings,
  ZONOAPPROUTES,
  colors,
  getIssueThreadAvatarStyle,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { Text } from '../common';
import { ThreadItemLoader } from '../loaders';

interface ThreadItemProps {
  data: ChannelDetails;
  isLoading?: boolean;
}

const ThreadItemView: React.FC<ThreadItemProps> = ({
  data,
  isLoading = false,
}) => {
  const navigation = useNavigation();

  const [isloading, setIsloading] = useState(false);
  const isDistributor = useGetLoggedInUserType() === 'distributor';

  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const {
    type,
    customerId = '',
    sellerWorkspaceId = '',
    channelName,
    transactionType,
    description,
    companyName,
    profilePic,
    latestMessage = Strings.NO_MSG_AVAILABLE,
    unreadCount,
    latestMessageTimeToken = '0',
    threadTags = [],
    optedOut = false,
  } = data || {};

  const isCustomerThread = type === ChannelTypeEnum.CUSTOMERTHREAD;
  const isIssueThread = type === ChannelTypeEnum.ISSUETHREAD;
  const issueThreadStyle = getIssueThreadAvatarStyle(transactionType);
  const channelTitle = channelName || description;
  const unreadMessages = useMemo(() => Boolean(unreadCount > 0), [unreadCount]);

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
          id: data?.id,
        },
      });
    } else {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    }
    setIsloading(false);
  };

  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: (data) => handleChannelResponse(data),
    onError: () => handleChannelResponse(),
  });

  const onPress = useCallback(() => {
    setIsloading(true);
    getChannelDetails(data.id);
  }, [data.id]);

  return isLoading ? (
    <ThreadItemLoader />
  ) : (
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
        <Avatar
          title={channelTitle}
          profileUrl={profilePic}
          icon={isIssueThread ? issueThreadStyle.icon : false}
          styles={[
            globalStyles.mL16,
            isIssueThread && {
              backgroundColor: issueThreadStyle.backgroundColor,
            },
            globalStyles.alignSelfCenter,
          ]}
        />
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
            {unreadMessages && (
              <MessageCounter
                number={unreadCount}
                containerStyle={globalStyles.alignSelfFlexEnd}
              />
            )}
          </View>
          {threadTags.length > 0 && (
            <View
              style={[
                globalStyles.flexRow,
                globalStyles.gap4,
              ]}
            >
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
