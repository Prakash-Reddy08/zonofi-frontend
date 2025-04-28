import React, { useCallback, useMemo, useState } from 'react';
import {
  FromInvoicesRequestView,
  PaymentRequestView,
  PaymentTabOptions,
  SelectionTabs,
  Strings,
  TopHeader,
  colors,
  SellerActionStackNavProps,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  store,
  Invoice,
  dispatch,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';
import { BackHandler } from 'react-native';

export const PaymentRequestScreen: React.FC<
  SellerActionStackNavProps<'PaymentRequestScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel || {};

  const onGoBack = useCallback(() => {
    dispatch(updateAllSelectedItem({}));
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
    return true;
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onGoBack
      );

      return () => backHandler.remove();
    }, [onGoBack])
  );

  const TAB_CONFIG = [
    { id: PaymentTabOptions.REQUEST, title: Strings.REQUEST, isSelected: true },
    {
      id: PaymentTabOptions.INVOICE,
      title: Strings.INVOICES,
      isSelected: false,
    },
  ] as const;

  const [selectedTabId, setSelectedTabId] = useState<PaymentTabOptions>(
    PaymentTabOptions.REQUEST
  );
  const [invoiceData, setInvoiceData] = useState<Invoice[]>();
  const [fromInvoiceLoading, setFromInvoiceLoading] = useState<boolean>(false);

  const tabs = TAB_CONFIG.map((option) => ({
    ...option,
    isSelected: option.id === selectedTabId,
  }));

  const handleContinuePress = useCallback(
    (items: Invoice[]) => {
      setFromInvoiceLoading(true);
      if (!isEmpty(items)) {
        setInvoiceData(items);
      }
      setSelectedTabId(PaymentTabOptions.REQUEST);
      setTimeout(() => {
        setFromInvoiceLoading(false);
      }, 1500);
    },
    [setFromInvoiceLoading, setInvoiceData, setSelectedTabId]
  );

  const tabViews = useMemo(
    () => ({
      [PaymentTabOptions.REQUEST]: (
        <PaymentRequestView
          key="payment"
          invoiceData={invoiceData}
          fromInvoiceLoading={fromInvoiceLoading}
        />
      ),
      [PaymentTabOptions.INVOICE]: (
        <FromInvoicesRequestView
          key="invoices"
          handleContinuePress={handleContinuePress}
        />
      ),
    }),
    [fromInvoiceLoading, handleContinuePress, invoiceData]
  );

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.PAYMENT_REQUEST}
        onGoBack={onGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
      />
      <SelectionTabs
        selectionTabs={tabs}
        onSelectedTabPress={(item) => setSelectedTabId(Number(item.id))}
        tabStyle={{ paddingHorizontal: 60 }}
      />
      {tabViews[selectedTabId]}
    </ScreenWrapper>
  );
};
