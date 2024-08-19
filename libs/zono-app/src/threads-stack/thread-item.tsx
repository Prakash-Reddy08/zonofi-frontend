import { useNavigation } from '@react-navigation/native';
import {
  ChannelDetails,
  ChannelTypeEnum,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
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
  globalStyles,
  useFetchChannelDetails,
} from '@zonofi/zono-app';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { camelCase, startCase } from 'lodash';
import { displayDateTime, hash, titleTruncate } from '@zonofi/common';
import { Text } from '../common';

interface ThreadItemProps {
  data: ChannelDetails;
}

const ThreadItemView: React.FC<ThreadItemProps> = ({ data }) => {
  const navigation = useNavigation();
  const workspaceId = getWorkspaceId(store.getState());
  const { fetchChannelDetails, getChannelDetailsResponse } =
    useFetchChannelDetails();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const [isloading, setIsloading] = useState(false);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId ||
    data.sellerWorkspaceId ||
    workspaceId;
  const isCustomerThread = data?.type === ChannelTypeEnum.CUSTOMERTHREAD;
  const sellerWorkSpaceName = data?.channelName || '';

  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        inviteId: getChannelDetailsResponse?.data?.customerId,
        principalWorkspaceId: sellerWorkspaceId,
        spaceName: sellerWorkSpaceName,
      })
    );
  };

  const handleChannelResponse = () => {
    if (isDistributor || isCustomerThread) {
      onUpdateSelectedPrincipal();
    }
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    });
    setIsloading(false);
  };

  const onPress = useCallback(async () => {
    setIsloading(true);
    await fetchChannelDetails(data.id, workspaceId, sellerWorkspaceId);
  }, [
    data.id,
    fetchChannelDetails,
    navigation,
    sellerWorkspaceId,
    workspaceId,
  ]);

  useEffect(() => {
    if (getChannelDetailsResponse.isSuccess) {
      handleChannelResponse();
    } else if (getChannelDetailsResponse.isError) {
      handleChannelResponse();
    }
  }, [getChannelDetailsResponse]);

  const hashValue = hash(
    data.action || '',
    colors['lightTheme'].threadTags.background.length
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

      <View
        style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.gap4]}
      >
        <Avatar
          title={data?.channelName || data?.description}
          profileUrl={data.profilePic}
        />
        <View style={[globalStyles.flex1]}>
          <View style={[globalStyles.flexRowJcSpaceBetn]}>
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
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {displayDateTime(data?.latestMessageTimeToken || '0', 'short')}
            </Text>
          </View>
          <View style={[globalStyles.flexRowJcSpaceBetn]}>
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
            {data?.unreadCount > 0 && (
              <MessageCounter
                number={data?.unreadCount}
                containerStyle={globalStyles.alignSelfFlexEnd}
              />
            )}
          </View>
          <View
            style={[globalStyles.flexRow, globalStyles.gap4, globalStyles.mT2]}
          >
            {data?.action?.length > 0 && (
              <View
                style={[
                  globalStyles.flexRow,
                  globalStyles.gap2,
                  globalStyles.pH4,
                  globalStyles.borderRd4,
                  {
                    backgroundColor:
                      colors['lightTheme'].threadTags.background[hashValue],
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium10,
                    { color: colors['lightTheme'].threadTags.text[hashValue] },
                  ]}
                >
                  {data.action}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export const ThreadItem = React.memo(ThreadItemView);
