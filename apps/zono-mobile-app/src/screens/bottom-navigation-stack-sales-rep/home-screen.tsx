import {
  ScrollView,
  StatusBar,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import {
  AllCustomersChartCard,
  BottomSheetModalWrapper,
  CustomersByOrderValueCard,
  DateRange,
  FeedsModal,
  GradientButton,
  InviteUserType,
  MetricsCard,
  SalesLeaderBoard,
  Strings,
  TeamInviteWelcomeModal,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  getFormattedName,
  globalStyles,
  useFetchChannelDetails,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import {
  EntityType,
  dispatch,
  getMemberInvite,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  store,
  updateUser,
  useAcceptChannelInviteMutation,
  useAppSelector,
  useGetChannelNameMutation,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo } from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import { en, registerTranslation } from 'react-native-paper-dates';
import { RefreshControl } from 'react-native';
import { isEmpty } from 'lodash';
import Icon from 'react-native-easy-icon';
export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = ({ navigation, route }) => {
  registerTranslation('en', en);
  const userData = getUserData(store.getState());
  const userName = getFormattedName(userData?.firstName || '');
  const workspace = getWorkspace(store.getState());
  const memberInviteUrl = useAppSelector(getMemberInvite);
  const [refreshing, setRefreshing] = React.useState(false);
  const firmNameWithLabel = `Sales Rep · ${getFormattedName(
    workspace?.spaceName || ''
  )}`;
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;

  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });
  const [getChannelName, getChannelNameResponse] = useGetChannelNameMutation();
  const [acceptInvite, acceptInviteResponse] = useAcceptChannelInviteMutation();

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onOpenDatePicker = React.useCallback(() => {
    setOpenDateRange(true);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const teamInviteWecomeRef = React.useRef<BottomSheetModal>(null);
  const memberInviteWecomeRef = React.useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);
  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const onOkayPress = () => {
    dispatch(
      updateUser({
        ...userData,
        newUser: false,
      })
    );
    teamInviteWecomeRef.current?.close();
  };

  useEffect(() => {
    if (userData?.newUser) {
      teamInviteWecomeRef.current?.present();
    }
  }, [userData]);

  useEffect(() => {
    if (!isEmpty(memberInviteUrl.channelId)) {
      getChannelName({
        channelId: memberInviteUrl.channelId,
        sellerWorkspaceId: sellerWorkspaceId,
        workspaceId,
        inviteId: userData?.inviteId || '',
      });
    }
  }, [memberInviteUrl.channelId]);

  const handleInviteAccept = () => {
    const { channelId } = memberInviteUrl;
    let payload = {
      inviteId: userData?.inviteId,
      workspaceId,
      channelId,
      sellerWorkspaceId: sellerWorkspaceId,
    };
    acceptInvite(payload);
  };
  const { fetchChannelDetails } = useFetchChannelDetails();

  useEffect(() => {
    if (acceptInviteResponse.isSuccess) {
      memberInviteWecomeRef.current?.dismiss();
      fetchChannelDetails(
        memberInviteUrl.channelId,
        workspaceId,
        sellerWorkspaceId,
        () => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
            screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
          });
        }
      );
    }
    if (getChannelNameResponse.isSuccess) {
      memberInviteWecomeRef.current?.present();
    }
  }, [getChannelNameResponse, acceptInviteResponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        {
          marginBottom: route?.params?.bottomInsets
            ? route?.params?.bottomInsets + 10
            : 80,
        },
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].homeScreen.header} />
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={userName}
        subHeaderText={firmNameWithLabel}
        onNavigateToFeeds={() => {
          handlePresentModalPress();
        }}
        onCalendarClick={onOpenDatePicker}
        showCalender={true}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={[
          globalStyles.flex1,
          globalStyles.m16,
          globalStyles.gap16,
          { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        ]}
        contentContainerStyle={[globalStyles.gap16]}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="always"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <MetricsCard dateRange={dateRange} isRefetch={refreshing} />
        <SalesLeaderBoard dateRange={dateRange} isRefetch={refreshing} />
        <AllCustomersChartCard dateRange={dateRange} isRefetch={refreshing} />
        <CustomersByOrderValueCard
          key="top"
          chartType={'top'}
          dateRange={dateRange}
          isRefetch={refreshing}
        />

        <CustomersByOrderValueCard
          key="bottom"
          chartType={'bottom'}
          dateRange={dateRange}
          isRefetch={refreshing}
        />
      </ScrollView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
      <TeamInviteWelcomeModal
        ref={teamInviteWecomeRef}
        userName={userName}
        workspaceName={getFormattedName(workspace?.spaceName || '')}
        onOkayPress={onOkayPress}
      />

      <BottomSheetModalWrapper
        ref={memberInviteWecomeRef}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        index={0}
        hasBlur={false}
        enablePanDownToClose={false}
        containerStyle={[globalStyles.blurBackgroundStyle]}
        onBackAction={() => true}
        handleIndicatorStyle={{ width: 0 }}
      >
        <BottomSheetView
          style={[globalStyles.flex1, globalStyles.pH20]}
          onLayout={handleContentLayout}
        >
          <View
            style={[
              globalStyles.flex1,
              globalStyles.mV10,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  {
                    color: colors['lightTheme'].secondaryBlack,
                  },
                ]}
              >
                {Strings.ACCEPT_Invitation}
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => memberInviteWecomeRef.current?.close()}
              >
                <Icon
                  type={'antdesign'}
                  name={'close'}
                  size={24}
                  color={colors['lightTheme'].secondaryBlack}
                />
              </TouchableOpacity>
            </View>
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                globalStyles.mT20,
                {
                  color: colors['lightTheme'].tertiaryTextBlack,
                },
              ]}
            >
              {Strings.CONGO_UR_INVITED}
              <Text
                style={[globalStyles.ttHovesDemiBold16]}
              >{`${getChannelNameResponse?.data?.channelName}`}</Text>
              {Strings.CHANNEL_CLICK}
              <Text
                style={[globalStyles.ttHovesDemiBold16]}
              >{`"${Strings.ACCEPT_}"`}</Text>
              {Strings.CHANNEL_WELCOME}
            </Text>
            <View style={[globalStyles.mV25]}>
              <GradientButton
                onPress={handleInviteAccept}
                text={Strings.ACCEPT_}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                isLoading={acceptInviteResponse.isLoading}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>

      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
    </View>
  );
};
