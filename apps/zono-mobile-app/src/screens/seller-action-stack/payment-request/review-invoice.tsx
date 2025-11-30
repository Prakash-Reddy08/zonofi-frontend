import React, { useState, useEffect } from 'react';
import { FlatList, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  SellerActionStackNavProps,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  getMetricValue,
  EmptyStateView,
  SVGS,
  InvoiceInfoCard,
  ACTUAL_HEIGHT,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  store,
  useGetAllInvoiceMutation,
  useAppSelector,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  Invoice,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

export const ReviewInvoice: React.FC<
  SellerActionStackNavProps<'ReviewInvoice'>
> = ({ navigation, route }) => {
  const { customerId, invoiceIds } = route.params ?? {};
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel || {};
  const [fetchAllInvoices, fetchAllInvoicesResponse] =
    useGetAllInvoiceMutation();

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);

  useEffect(() => {
    fetchAllInvoices({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      inviteId: customerId,
      invoiceStatus: 'UD',
      body: { docNumbers: invoiceIds },
    });
  }, []);

  useEffect(() => {
    if (
      fetchAllInvoicesResponse.isSuccess &&
      fetchAllInvoicesResponse.data?.invoices
    ) {
      setInvoiceList(fetchAllInvoicesResponse.data?.invoices);
    }
  }, [fetchAllInvoicesResponse]);

  const renderItem = ({ item, index }: { item: Invoice; index: number }) => (
    <InvoiceInfoCard
      key={`${item?.id}-${index}`}
      item={item}
      needDownload
      sellerWorkspaceId={sellerWorkspaceId}
    />
  );

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.REVIEW_INVOICE}
        onGoBack={navigation.canGoBack() && navigation.goBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />

      <View style={[globalStyles.pH16, globalStyles.pT20]}>
        <ShimmerView
          shimmerStyle={[globalStyles.borderRd6]}
          height={ACTUAL_HEIGHT * 0.02}
          width={ACTUAL_WIDTH * 0.7}
          visible={!fetchAllInvoicesResponse.isLoading}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              globalStyles.mB8,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >{`${getMetricValue(
            Number(fetchAllInvoicesResponse?.data?.invoices?.length)
          )} ${Strings.INVOICE_SENT_REQUEST}`}</Text>
        </ShimmerView>

        {fetchAllInvoicesResponse.isLoading ? (
          Array(5)
            .fill(0)
            .map((_, index) => (
              <ShimmerView
                key={index}
                height={ACTUAL_HEIGHT * 0.2}
                width={ACTUAL_WIDTH * 0.92}
                visible={false}
                shimmerStyle={[globalStyles.borderRd8, globalStyles.mT10]}
              />
            ))
        ) : (
          <FlatList
            data={invoiceList}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              ...globalStyles.pB160,
            }}
            ListEmptyComponent={() => (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.NO_INVOICES_FOUND}
              />
            )}
          />
        )}
      </View>
    </ScreenWrapper>
  );
};
