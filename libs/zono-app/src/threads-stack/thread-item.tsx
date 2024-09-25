import { useNavigation } from '@react-navigation/native';
import {
  ChannelDetails,
  ChannelTypeEnum,
  IssueStatus as IssueStatusEnum,
  IssueTransactionType,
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
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { camelCase, startCase } from 'lodash';
import { displayDateTime, hash, titleTruncate } from '@zonofi/common';
import { Text } from '../common';
import { IssueStatus, useGetChannelDetails } from '@zonofi/chats-native';

interface ThreadItemProps {
  data: ChannelDetails;
}

const ThreadItemView: React.FC<ThreadItemProps> = ({ data }) => {
  const navigation = useNavigation();
  const workspaceId = getWorkspaceId(store.getState());
  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: (data) => handleChannelResponse(data),
    onError: () => handleChannelResponse(),
  });
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const [isloading, setIsloading] = useState(false);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId ||
    data.sellerWorkspaceId ||
    workspaceId;
  const isCustomerThread = data?.type === ChannelTypeEnum.CUSTOMERTHREAD;
  const sellerWorkSpaceName = data?.channelName || '';
  const isIssueThread = data?.type === ChannelTypeEnum.ISSUETHREAD;
  const issueThreadStyle = getIssueThreadAvatarStyle(data?.transactionType);

  const handleChannelResponse = (data?: ChannelDetails) => {
    if (isDistributor || isCustomerThread) {
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: data?.customerId,
          principalWorkspaceId: sellerWorkspaceId,
          spaceName: sellerWorkSpaceName,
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

  const onPress = useCallback(() => {
    setIsloading(true);
    getChannelDetails(data.id);
  }, [data.id]);

  const hashValue = hash(
    data.action || '',
    colors['lightTheme'].threadTags.background.length
  );

  const display = {
    avatar: {
      element: (
        <Avatar
          title={data?.channelName || data?.description}
          profileUrl={data.profilePic}
          icon={isIssueThread ? issueThreadStyle.icon : false}
          styles={[
            globalStyles.mL16,
            isIssueThread && {
              backgroundColor: issueThreadStyle.bg,
            },
            globalStyles.alignSelfCenter,
          ]}
        />
      ),
    },
    channelDescription: {
      element: (
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {titleTruncate(
            startCase(camelCase(data?.channelName || data?.description || '')),
            20
          )}
        </Text>
      ),
    },
    time: {
      element: (
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {displayDateTime(data?.latestMessageTimeToken || '0', 'short')}
        </Text>
      ),
    },
    companyName: {
      isShow: isIssueThread && !!data?.companyName,
      element: (
        <Text
          style={[
            globalStyles.mT2,
            globalStyles.ttHovesMedium12,
            {
              color: colors['lightTheme'].textPrimaryGrey,
            },
          ]}
        >
          {data?.companyName}
        </Text>
      ),
    },
    messageCount: {
      isShow: data?.unreadCount > 0,
      element: (
        <MessageCounter
          number={data?.unreadCount}
          containerStyle={globalStyles.alignSelfFlexEnd}
        />
      ),
    },
    latestMessage: {
      element: (
        <Text
          numberOfLines={1}
          style={[
            globalStyles.ttHovesRegular14,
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
      ),
    },
    actionTag: {
      isShow: isIssueThread || data.action?.length > 0,
      element: isIssueThread ? (
        <IssueStatus
          status={(data.issueStatus as IssueStatusEnum) || IssueStatusEnum.OPEN}
          containerStyle={[
            globalStyles.alignSelfFlexStart,
            globalStyles.pT1,
            globalStyles.pB2,
            globalStyles.pH4,
            globalStyles.borderRd2,
          ]}
          textStyle={[globalStyles.ttHovesMedium10]}
        />
      ) : (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.pH4,
            globalStyles.borderRd4,
            globalStyles.mT2,
            globalStyles.alignSelfFlexStart,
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
            {isIssueThread ? data.issueStatus : data.action}
          </Text>
        </View>
      ),
    },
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
            color={colors['lightTheme'].grey75Opacity}
          />
        </View>
      )}

      <View style={[globalStyles.flexRow, globalStyles.gap16]}>
        {display.avatar.element}
        <View style={[globalStyles.flex1, globalStyles.alignSelfCenter]}>
          {display.channelDescription.element}
          {display.companyName.isShow && display.companyName.element}
          {display.latestMessage.element}
          {display.actionTag.isShow && display.actionTag.element}
        </View>
        <View style={[globalStyles.gap4]}>
          {display.time.element}
          {display.messageCount.isShow && display.messageCount.element}
        </View>
      </View>
    </Pressable>
  );
};

const getIssueThreadAvatarStyle = (threadType: IssueTransactionType) => {
  switch (threadType) {
    case IssueTransactionType.ORDER:
      return { bg: colors['lightTheme'].champagne, icon: SVGS['OrderBrown'] };
    case IssueTransactionType.INVOICE:
      return { icon: SVGS['InvoiceBlue'], bg: colors['lightTheme'].cerulean };

    case IssueTransactionType.DISPATCH:
      return {
        icon: SVGS['TruckSaffron'],
        bg: colors['lightTheme'].purpleOpacity50,
      };
    case IssueTransactionType.PAYMENT:
      return { icon: SVGS['PaymentGreen'], bg: colors['lightTheme'].green10 };
    default:
      return { icon: SVGS['ChatNavy'], bg: colors['lightTheme'].cloudedPearl };
  }
};

export const ThreadItem = React.memo(ThreadItemView);
