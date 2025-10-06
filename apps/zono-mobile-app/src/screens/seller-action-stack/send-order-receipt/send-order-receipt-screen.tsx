import { View } from 'react-native';
import React, { FC, useCallback, useRef, useState } from 'react';
import {
  colors,
  Divider,
  FilterSelectionItemOptions,
  globalStyles,
  GradientButton,
  hasAppliedFilters,
  OrdersView,
  ScreenWrapper,
  SearchFilterHeader,
  SellerActionStackNavProps,
  SmartFilter,
  SmartFilterRef,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  getMobileAppliedFilterByScreen,
  getUserData,
  ListFilterKeys,
  MobileSiftScreen,
  OrderData,
  TrackEventType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessagePayload, MessageType, isIos } from '@zonofi/common';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { usePublishMessage } from '@zonofi/chats-common';

export const SendOrderReceiptScreen: FC<
  SellerActionStackNavProps<'SendOrderReceiptScreen'>
> = ({ navigation, route }) => {
  const ref = useRef<SmartFilterRef>(null);

  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, channelName = '' } = channel || {};
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;

  const { publishMessage } = usePublishMessage();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [ordersData, setOrdersData] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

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

  const sendOrderReceipt = async () => {
    setLoading(true);
    const messageId = uuidv4() as string;
    const selectedIdSet = new Set(selectedIds);
    const data = (ordersData ?? [])
      .filter((item) => selectedIdSet.has(item.id.toString()))
      .map((item) => ({
        orderId: item.id,
        orderDate: item.documentDate,
        skuCount: item.skucount,
        total: item.total,
        discount: item.discount,
        orderNumber: item.orderMetaData?.refOrderNumber ?? '',
        poFileId: item.poFile?.id ?? '',
      }));

    const message: MessagePayload = {
      cId: channelId ?? '',
      sId: userId,
      type: MessageType.ORDER_RECEIPT,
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
    getMobileAppliedFilterByScreen(MobileSiftScreen.ORDERS)
  );
  const isFilterApplied = hasAppliedFilters(
    MobileSiftScreen.ORDERS,
    appliedFilters,
    [ListFilterKeys.OrderStatus]
  );

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].background }}
    >
      <TopHeader
        headerText={Strings.SEND_ORDER_RECEIPT}
        onCrossPress={onGoBack}
        subHeaderText={channelName}
        truncateText={false}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <View style={{ backgroundColor: colors['lightTheme'].white }}>
        <SearchFilterHeader
          onFilterPress={handlePresentModalPress}
          openFilters={handleAppliedFilterPress}
          screen={MobileSiftScreen.ORDERS as MobileSiftScreen}
          chipfilterKey={Strings.ORDER_STATUS as FilterSelectionItemOptions}
        />
      </View>

      <OrdersView
        ignoreDraftFilter
        paddingTop={0}
        paddingBottom={100}
        isSelectable={true}
        onSelectionChange={(ids, data) => {
          setSelectedIds(ids);
          setOrdersData(data);
        }}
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
          onPress={sendOrderReceipt}
          text={Strings.SEND_ORDER_RECEIPT}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={selectedIds?.length === 0}
          isLoading={loading}
          eventType={TrackEventType.SEND_ORDER_RECEIPT}
        />
      </View>
      <SmartFilter
        ref={ref}
        screen={MobileSiftScreen.ORDERS}
        listFilterFields={[ListFilterKeys.OrderStatus]}
        hideFilters={
          isFilterApplied
            ? [ListFilterKeys.Customers]
            : [ListFilterKeys.Customers, ListFilterKeys.OrderStatus]
        }
      />
    </ScreenWrapper>
  );
};
