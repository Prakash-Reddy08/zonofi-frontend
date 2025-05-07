import React, { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  DispatchView,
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
  clearMobileAppliedFiltersByScreen,
  dispatch,
  getAllSelectedItems,
  getCurrentChannel,
  getMobileAppliedFilterByScreen,
  getUserData,
  updateAllSelectedItem,
  updateMobileFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import uuid from 'react-native-uuid';
import { MessagePayload, MessageType } from '@zonofi/common';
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

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updateAllSelectedItem({}));
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.DISPATCH,
            filter: {
              listFilter: {
                [ListFilterKeys.DispatchStatus]: {
                  multiSelect: false,
                  value: [],
                },
              },
            },
          })
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.DISPATCH,
          })
        );
      };
    }, [])
  );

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
    const messageId = uuid.v4() as string;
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

    await publishMessage(channelId ?? '', message)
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
      />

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
          globalStyles.posBottom20,
        ]}
      >
        <GradientButton
          onPress={sendDispatchNotePress}
          text={Strings.SEND_DISPATCH_NOTE}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={allDispatchNoteItems.length === 0}
          isLoading={loading}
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
