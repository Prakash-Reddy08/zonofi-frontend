import React, { useMemo } from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { formatAddress } from '../../../helpers';
import Icon from 'react-native-easy-icon';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../../../constants';
import { isEmpty, isNull, isUndefined } from 'lodash';
import {
  useGetChannelDetails,
  useUpdateLastVisitedTime,
} from '@zonofi/chats-common';
import { useNavigation } from '@react-navigation/native';
import {
  dispatch,
  ErrorVariants,
  getActiveVisitCustomer,
  getFieldAutomationConfig,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  store,
  ThreadTagListItem,
  updateCurrentChannel,
  updateSelectedPrincipal,
  updateUnreadMessageCount,
  useAppSelector,
  updateCurrentBeat,
} from '@zonofi/seller-rtk-store';
import { AvatarWithStatus } from './avatar-with-status';
import { CustomerVariantContents } from './customer-variant-contents';
import { ThreadVarientContents } from './thread-variant-contents';

interface CustomerItemProps {
  varient: 'customer' | 'thread';
  channelId?: string;
  customerName?: string;
  companyName: string;
  isActive?: boolean;
  mobile?: string;
  address?: { address1?: string; address2?: string };
  customerId: string;
  latestMessage?: string;
  threadTags?: ThreadTagListItem[];
  latestMessageTimeToken?: string;
  onActiveCheckIn?: () => void;
  beatPlanScheduleRouteId?: string;
  beatPlanScheduleCustomerId?: string;
  fromRoutes?: boolean;
}

export const CustomerItem: React.FC<CustomerItemProps> = ({
  varient,
  channelId = '',
  customerName,
  companyName,
  isActive = true,
  mobile,
  address = {},
  customerId,
  latestMessage,
  threadTags = [],
  latestMessageTimeToken,
  onActiveCheckIn,
  beatPlanScheduleRouteId,
  beatPlanScheduleCustomerId,
  fromRoutes = false,
}) => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const { disableRetailingWithoutCheckIn } =
    useAppSelector(getFieldAutomationConfig) || {};
  const activeCheckinCustomer = useAppSelector(getActiveVisitCustomer);
  const showActiveCheckinModal =
    !isUndefined(activeCheckinCustomer) &&
    activeCheckinCustomer?.id !== customerId;
  const { updateLastVisit } = useUpdateLastVisitedTime();

  const navigateToConversation = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        inviteId: customerId,
        principalWorkspaceId: workspaceId,
        spaceName: companyName,
      })
    );
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      params: { fromRoutes },
    });
  };

  const {
    getChannelDetailsByCustomer,
    channelDetailsIsLoading,
    channelDetailsArgs,
    getChannelDetails,
  } = useGetChannelDetails({
    onSuccess: navigateToConversation,
    onError: () => {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          type: ErrorVariants.DANGER,
        })
      );
    },
  });

  const isLoading = useMemo(
    () =>
      channelDetailsIsLoading &&
      (channelDetailsArgs?.customerId === customerId ||
        channelDetailsArgs?.channelId === channelId),
    [
      channelDetailsArgs?.channelId,
      channelDetailsArgs?.customerId,
      channelDetailsIsLoading,
      channelId,
      customerId,
    ]
  );

  const onCardPress = () => {
    if (varient === 'customer') {
      if (disableRetailingWithoutCheckIn && showActiveCheckinModal) {
        onActiveCheckIn?.();
        return;
      }
      getChannelDetailsByCustomer(customerId, 'C');
      dispatch(
        updateCurrentBeat({
          customerId,
          beatPlanScheduleRouteId,
          beatPlanScheduleCustomerId,
        })
      );
    } else {
      getChannelDetails(channelId);
      dispatch(updateCurrentChannel(channelId));
      navigateToConversation();
    }
    dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
    updateLastVisit({ channelId, isCustomerThread: true });
  };

  return (
    <Pressable
      onPress={onCardPress}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH8,
        globalStyles.pV16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
      disabled={channelDetailsIsLoading}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <AvatarWithStatus
          id={channelId || customerId}
          title={companyName}
          isActive={isActive}
        />
        {varient === 'customer' ? (
          <CustomerVariantContents
            name={companyName}
            primaryText={getNameAndPhone(customerName, mobile)}
            secondary={
              !isNull(address) &&
              !Object.values(address).every((x) => isEmpty(x)) ? (
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Icon
                    type={'feather'}
                    name={'map-pin'}
                    color={colors['lightTheme'].textPrimaryGrey}
                    style={[globalStyles.mR3]}
                    size={13}
                  />
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      {
                        color: colors['lightTheme'].textPrimaryGrey,
                        maxWidth: ACTUAL_WIDTH * 0.6,
                      },
                    ]}
                  >
                    {formatAddress(address)}
                  </Text>
                </View>
              ) : (
                <View />
              )
            }
            isLoading={isLoading}
          />
        ) : (
          <ThreadVarientContents
            channelId={channelId || ''}
            channelName={companyName}
            latestMessageTimeToken={latestMessageTimeToken || '0'}
            latestMessage={latestMessage || '-'}
            threadTags={threadTags}
          />
        )}
      </View>
    </Pressable>
  );
};

const getNameAndPhone = (name = '', phone = '') => {
  let result = name;
  if (!isEmpty(result)) result = result + ` ${Strings.DOT_SEPERATOR_M} `;
  result += `+${phone.slice(1, 3)} ${phone.slice(3)}`;
  return result;
};
