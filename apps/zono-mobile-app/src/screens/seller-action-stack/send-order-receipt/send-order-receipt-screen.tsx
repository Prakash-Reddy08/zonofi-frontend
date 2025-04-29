import { StyleSheet, Text, View } from 'react-native';
import React, { FC, useCallback, useRef, useState } from 'react';
import {
  colors,
  DaybookModalGroup,
  DaybookScreenModalRef,
  FilterSelectionItemOptions,
  globalStyles,
  GradientButton,
  OrdersView,
  ScreenWrapper,
  SearchFilterHeader,
  SellerActionStackNavProps,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  getUserData,
  MobileSiftScreen,
  OrderData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessagePayload, MessageType } from '@zonofi/common';
import moment from 'moment';
import uuid from 'react-native-uuid';
import { usePublishMessage } from '@zonofi/chats-common';

export const SendOrderReceiptScreen: FC<
  SellerActionStackNavProps<'SendOrderReceiptScreen'>
> = ({ navigation, route }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const channelId = channel?.id;
  const userDetails = useAppSelector(getUserData);
  const { publishMessage } = usePublishMessage();
  const userId = userDetails?.id;
  const ref = useRef<DaybookScreenModalRef>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [ordersData, setOrdersData] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState<boolean>(false)

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const handlePresentModalPress = useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);

  const handleAppliedFilterPress = useCallback(
    (filter: FilterSelectionItemOptions) => {
      ref.current?.openAppliedFilter(filter);
    },
    []
  );

  const sendOrderReceipt = async () => {
    setLoading(true)
    const messageId = uuid.v4() as string;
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
    await publishMessage(channelId ?? '', message).then(() => {
      navigation.canGoBack() && navigation.goBack();
    });
  };

  return (
    <ScreenWrapper>
      <TopHeader
        headerText={Strings.SEND_ORDER_RECEIPT}
        onCrossPress={onGoBack}
        subHeaderText={channelName || ''}
      />
      <View>
        <SearchFilterHeader
          onFilterPress={handlePresentModalPress}
          openFilters={handleAppliedFilterPress}
          screen={MobileSiftScreen.ORDERS as MobileSiftScreen}
          chipfilterKey={Strings.ORDER_STATUS as FilterSelectionItemOptions}
        />
      </View>
      <OrdersView
        paddingTop={0}
        setDatesChanged={() => {}}
        datesChanged={true}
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
          globalStyles.posBottom20,
        ]}
      >
        <GradientButton
          onPress={sendOrderReceipt}
          text={`${Strings.SEND_ORDER_RECEIPT}s`}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={selectedIds?.length === 0}
          isLoading={loading}
        />
      </View>
      <DaybookModalGroup
        ref={ref}
        daybookRoute={'orders'}
        filterScreen={'Orders' as MobileSiftScreen}
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({});
