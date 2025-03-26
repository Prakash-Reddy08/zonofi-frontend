import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import {
  FromInvoicesRequestView,
  PaymentRequestView,
  PaymentTabOptions,
  SelectionTabs,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  SellerActionStackNavProps,
} from '@zonofi/zono-app';
import { getCurrentChannel, store, Invoice } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

export const PaymentRequestScreen: React.FC<
  SellerActionStackNavProps<'PaymentRequestScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel || {};

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const TAB_CONFIG = [
    { id: PaymentTabOptions.REQUEST, title: Strings.REQUEST, isSelected: true },
    {
      id: PaymentTabOptions.INVOICE,
      title: Strings.INVOICE,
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
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.PAYMENT_REQUEST}
        onGoBack={onGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
      />
      <SelectionTabs
        selectionTabs={tabs}
        onSelectedTabPress={(item) => setSelectedTabId(item.id)}
        tabStyle={{ paddingHorizontal: 60 }}
      />
      {tabViews[selectedTabId]}
    </View>
  );
};
