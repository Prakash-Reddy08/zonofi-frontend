import React, { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  DispatchView,
  Divider,
  FilterSelectionItemOptions,
  GradientButton,
  ScreenWrapper,
  SearchFilterHeader,
  SellerActionStackNavProps,
  SmartFilter,
  SmartFilterRef,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  hasAppliedFilters,
} from '@zonofi/zono-app';
import {
  ListFilterKeys,
  MobileSiftScreen,
  TrackEventType,
  getAllSelectedItems,
  getCurrentChannel,
  getMobileAppliedFilterByScreen,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import { MessagePayload, MessageType, isIos } from '@zonofi/common';
import moment from 'moment';
import { usePublishMessage } from '@zonofi/chats-common';

export const SendDispatchNoteScreen: React.FC<
  SellerActionStackNavProps<'SendDispatchNoteScreen'>
> = ({ navigation, route }) => {
  const ref = useRef<SmartFilterRef>(null);

  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, channelName = '', customerId } = channel || {};
  const allDispatchNoteItems = useAppSelector(getAllSelectedItems);
  const [loading, setLoading] = useState<boolean>(false);
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;
  const { publishMessage } = usePublishMessage();

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const handlePresentModalPress = useCallback(() => {
    ref.current?.openFilterModal();
  }, []);

  const handleAppliedFilterPress = useCallback(
    (filter: FilterSelectionItemOptions) => {
      ref.current?.setFilterPage(filter);
    },
    []
  );

  const sendDispatchNotePress = async () => {
    setLoading(true);
    const messageId = uuidv4() as string;
    const data = allDispatchNoteItems.map((item) => ({
      dispatchDate: item?.dispatchDate,
      dispatchDocNumber: item?.dispatchDocNumber,
      id: item?.id,
      termsOfDelivery: item?.termsOfDelivery,
      transporterName: item?.transporterName,
      type: item?.type,
      vehicleNumber: item?.vehicleNumber,
    }));

    const message: MessagePayload = {
      cId: channelId ?? '',
      sId: userId,
      type: MessageType.DISPACH_NOTE,
      _id: messageId,
      cAt: moment().valueOf(),
      user: {
        lName: userDetails?.lastName,
        fName: userDetails?.firstName,
        mbl: userDetails?.mobile,
        email: userDetails?.email,
        id: userDetails?.id,
      },
      chnType: channel?.channelType,
      _v: 2,
      data,
      source: 'system',
    };

    await publishMessage({ channelId: channelId ?? '', message })
      .then(() => onGoBack())
      .finally(() => setLoading(false));
  };

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.DISPATCH)
  );
  const isFilterApplied = hasAppliedFilters(
    MobileSiftScreen.DISPATCH,
    appliedFilters,
    [ListFilterKeys.DispatchStatus]
  );

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].background }}
    >
      <TopHeader
        headerText={Strings.SEND_DISPATCH_NOTE}
        onCrossPress={onGoBack}
        subHeaderText={channelName}
        truncateText={false}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <View style={{ backgroundColor: colors['lightTheme'].white }}>
        <SearchFilterHeader
          onFilterPress={handlePresentModalPress}
          openFilters={handleAppliedFilterPress}
          screen={MobileSiftScreen.DISPATCH as MobileSiftScreen}
          chipfilterKey={ListFilterKeys.DispatchStatus}
        />
      </View>

      <DispatchView
        paddingBottom={100}
        needCustomerFilter={false}
        thread_customerId={customerId}
        requiredSelection={true}
      />

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
        ]}
      >
        <GradientButton
          onPress={sendDispatchNotePress}
          text={Strings.SEND_DISPATCH_NOTE}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={allDispatchNoteItems.length === 0}
          isLoading={loading}
          eventType={TrackEventType.SEND_DISPATCH_NOTES}
        />
      </View>
      <SmartFilter
        ref={ref}
        screen={MobileSiftScreen.DISPATCH}
        listFilterFields={[ListFilterKeys.DispatchStatus]}
        hideFilters={
          isFilterApplied
            ? [ListFilterKeys.Customers]
            : [ListFilterKeys.Customers, ListFilterKeys.DispatchStatus]
        }
      />
    </ScreenWrapper>
  );
};
