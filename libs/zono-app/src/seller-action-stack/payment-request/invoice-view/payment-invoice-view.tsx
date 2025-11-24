import React, { useMemo } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  Invoice,
  dispatch,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import { FlashList } from '@shopify/flash-list/src';
import { InvoiceInfoCard } from '../../../quick-links-stack';
import { globalStyles } from '../../../styles';
import { EmptyStateView, ListShimmerLoader } from '../../../common';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';
import { DateRangeInString } from '../../../types';
import { usePaymentInvoiceView } from '../../../hooks';

interface PaymentInvoiceViewProps {
  dateRange?: DateRangeInString;
  paddingTop?: number;
  screen?: string;
  onTotalInvoicesUpdate?: (totalInvoices: number) => void;
  shimmerWidth?: number;
  shimmerHeight?: number;
  filterPending?: boolean;
  customer_Id?: string;
}

export const PaymentInvoiceView: React.FC<PaymentInvoiceViewProps> = ({
  paddingTop = 0,
  dateRange,
  screen = '',
  onTotalInvoicesUpdate = () => {},
  shimmerWidth,
  shimmerHeight,
  filterPending,
  customer_Id = '',
}) => {
  const {
    invoiceList,
    loading,
    refreshing,
    pageNo,
    config,
    onRefresh,
    handleEndReached,
  } = usePaymentInvoiceView(
    dateRange,
    screen,
    onTotalInvoicesUpdate,
    filterPending,
    customer_Id
  );

  const renderItem = useMemo(
    () =>
      ({ item, index }: { item: Invoice; index: number }) => (
        <InvoiceInfoCard
          key={`${item?.id}-${index}`}
          item={item}
          screen={'payment'}
          onPaymentInvoicePress={(item: Invoice) => {
            dispatch(updateAllSelectedItem(item));
          }}
        />
      ),
    [screen]
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.flex1]}
      keyboardShouldPersistTaps="handled"
    >
      {pageNo === 1 && loading ? (
        <ListShimmerLoader
          paddingTop={paddingTop}
          height={shimmerHeight}
          width={shimmerWidth}
        />
      ) : (
        <FlashList
          keyboardShouldPersistTaps="handled"
          data={invoiceList}
          estimatedItemSize={90}
          renderItem={renderItem}
          ListFooterComponent={
            config.paginatedLoading ? (
              <ActivityIndicator size={'small'} />
            ) : null
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop,
            ...globalStyles.pH12,
            ...globalStyles.pB80,
          }}
          ListEmptyComponent={() =>
            !loading && invoiceList?.length === 0 ? (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.NO_INVOICES_FOUND}
              />
            ) : (
              <ListShimmerLoader
                paddingTop={paddingTop}
                height={shimmerHeight}
                width={shimmerWidth}
              />
            )
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReachedThreshold={0.2}
          onEndReached={handleEndReached}
        />
      )}
    </ScrollView>
  );
};
