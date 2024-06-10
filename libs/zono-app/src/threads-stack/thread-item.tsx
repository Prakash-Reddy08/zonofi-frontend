import { useNavigation } from '@react-navigation/native';
import {
  ChannelDetails,
  ThreadListItem,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  AnimatedPulse,
  Avatar,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  titleTruncate,
} from '@zonofi/zono-app';
import React, { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { displayDateTime } from '@zonofi/pubnub-common';
import { camelCase, startCase } from 'lodash';

interface ThreadItemProps {
  data: ChannelDetails;
}

const ThreadItemView: React.FC<ThreadItemProps> = ({ data }) => {
  const [getChannelDetails] = useLazyGetChannelDetailsQuery();
  const workspaceId = getWorkspaceId(store.getState());
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const [isloading, setIsloading] = useState(false);

  const navigation = useNavigation();
  const onPress = () => {
    setIsloading(true);
    const threadId = data.id;
    dispatch(updateCurrentChannel(threadId));
    dispatch(updateUnreadMessageCount({ [threadId]: { count: 0 } }));
    getChannelDetails({
      channelId: threadId,
      workspaceId,
      sellerWorkspaceId:
        selectedPrincipal?.principalWorkspaceId ||
        data.sellerWorkspaceId ||
        workspaceId,
    }).then(() => {
      setIsloading(false);
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    });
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
      {isloading && (
        <View style={globalStyles.threadLoader}>
          <ActivityIndicator
            size="small"
            color={colors['lightTheme'].primary}
          />
        </View>
      )}

      <View
        style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.gap4]}
      >
        <Avatar
          title={data?.channelName || data?.description}
          profileUrl={data.profilePic}
        />
        <View>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {titleTruncate(
              startCase(
                camelCase(data?.channelName || data?.description || '')
              ),
              20
            )}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              globalStyles.ttHovesRegular16,
              globalStyles.lineHeight24,
              {
                color: colors['lightTheme'].darkGrey,
                overflow: 'hidden',
                maxWidth: ACTUAL_WIDTH * 0.66,
              },
            ]}
          >
            {data?.latestMessage || Strings.NO_MSG_AVAILABLE || ''}
          </Text>
          <View
            style={[globalStyles.flexRow, globalStyles.gap4, globalStyles.mT2]}
          >
            {data?.hasLatestOrder && (
              <View
                style={[
                  globalStyles.flexRow,
                  globalStyles.gap2,
                  globalStyles.pH4,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: colors['lightTheme'].purpleOpacity50,
                  },
                ]}
              >
                <AnimatedPulse color={colors['lightTheme'].lightPurple} />
                <Text
                  style={[
                    globalStyles.ttHovesMedium10,
                    { color: colors['lightTheme'].lightPurple },
                  ]}
                >
                  {Strings.ORDER}
                </Text>
              </View>
            )}
            {data?.hasLatestPayment && (
              <View
                style={[
                  globalStyles.flexRow,
                  globalStyles.gap2,
                  globalStyles.pH4,
                  globalStyles.borderRd4,
                  { backgroundColor: colors['lightTheme'].champagne },
                ]}
              >
                <AnimatedPulse color={colors['lightTheme'].amber} />
                <Text
                  style={[
                    globalStyles.ttHovesMedium10,
                    { color: colors['lightTheme'].amber },
                  ]}
                >
                  {Strings.PAYMENTS.slice(0, -1)}
                </Text>
              </View>
            )}
            {data?.hasPriceListEnquiry && (
              <View
                style={[
                  globalStyles.flexRow,
                  globalStyles.gap2,
                  globalStyles.pH4,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: colors['lightTheme'].alabaster,
                  },
                ]}
              >
                <AnimatedPulse color={colors['lightTheme'].mosh} />
                <Text
                  style={[
                    globalStyles.ttHovesMedium10,
                    { color: colors['lightTheme'].mosh },
                  ]}
                >
                  {Strings.PRICE_ENQUIRY}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
      <View>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.lineHeight24,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {displayDateTime(data?.latestMessageTimeToken || '0', 'short')}
        </Text>
        {data?.unreadCount > 0 && (
          <Text
            style={[
              globalStyles.alignSelfFlexEnd,
              globalStyles.ttHovesDemiBold12,
              globalStyles.pV2,
              globalStyles.pH4,
              globalStyles.borderRd100,
              {
                color: colors['lightTheme'].white,
                backgroundColor: colors['lightTheme'].cherryRed,
              },
            ]}
          >
            {data.unreadCount}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export const ThreadItem = React.memo(ThreadItemView);
