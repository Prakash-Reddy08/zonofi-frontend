import { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  ListFilterKeys,
  MobileSiftScreen,
  PaymentInvoices,
  TrackEventType,
  getAllSelectedItems,
  getCurrentChannel,
  getMobileAppliedFilterByScreen,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  Divider,
  FilterSelectionItemOptions,
  GradientButton,
  PaymentView,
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
import { usePublishMessage } from '@zonofi/chats-common';
import { MessagePayload, MessageType, isIos } from '@zonofi/common';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';

export const SendPaymentReceiptScreen: React.FC<
  SellerActionStackNavProps<'SendPaymentReceiptScreen'>
> = ({ navigation, route }) => {
  const ref = useRef<SmartFilterRef>(null);

  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, channelName = '' } = channel || {};
  const allPaymentReceiptItems = useAppSelector(getAllSelectedItems);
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

  const formatInvoices = (eachInvoice: PaymentInvoices[]) => {
    if (!Array.isArray(eachInvoice) || eachInvoice.length === 0) return '';
    if (typeof eachInvoice?.[0] === 'string') {
      return eachInvoice.join(', ');
    } else if (typeof eachInvoice?.[0] === 'object') {
      return eachInvoice
        .map((eachObject) => eachObject?.docNumber)
        .filter(Boolean)
        .join(', ');
    }
    return '';
  };

  const sendPaymentReceiptPress = async () => {
    setLoading(true);
    const messageId = uuidv4() as string;
    const data = allPaymentReceiptItems.map((item) => ({
      amount: item?.amountPaid,
      invoiceRefCode: formatInvoices(item?.invoices),
      paymentDate: item?.paymentDate,
      paymentId: item?.paymentRefCode,
      paymentRefCode: item?.paymentRefCode,
      paymentType: item?.paymentMode,
    }));

    const message: MessagePayload = {
      cId: channelId ?? '',
      sId: userId,
      type: MessageType.PAYMENT_RECEIPT,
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
    getMobileAppliedFilterByScreen(MobileSiftScreen.PAYMENTS)
  );
  const isFilterApplied = hasAppliedFilters(
    MobileSiftScreen.PAYMENTS,
    appliedFilters,
    [ListFilterKeys.PaymentStatus]
  );

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].background }}
    >
      <TopHeader
        headerText={Strings.SEND_PAYMENT_RECEIPT}
        onCrossPress={onGoBack}
        subHeaderText={channelName}
        truncateText={false}
      />
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

      <View style={{ backgroundColor: colors['lightTheme'].white }}>
        <SearchFilterHeader
          onFilterPress={handlePresentModalPress}
          openFilters={handleAppliedFilterPress}
          screen={MobileSiftScreen.PAYMENTS as MobileSiftScreen}
          chipfilterKey={ListFilterKeys.PaymentStatus}
        />
      </View>
      <PaymentView requireSelection={true} paddingBottom={80} />

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft16,
          globalStyles.posRight16,
          isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
        ]}
      >
        <GradientButton
          onPress={sendPaymentReceiptPress}
          text={Strings.SEND_PAYMENT_RECEIPT}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={allPaymentReceiptItems?.length === 0}
          isLoading={loading}
          eventType={TrackEventType.SEND_PAYMENT_RECEIPT}
        />
      </View>
      <SmartFilter
        ref={ref}
        screen={MobileSiftScreen.PAYMENTS}
        listFilterFields={[ListFilterKeys.PaymentStatus]}
        hideFilters={isFilterApplied ? [] : [ListFilterKeys.PaymentStatus]}
      />
    </ScreenWrapper>
  );
};
