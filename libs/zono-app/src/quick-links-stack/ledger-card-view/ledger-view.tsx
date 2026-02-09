import { FlashList } from '@shopify/flash-list/src';
import React from 'react';
import { RefreshControl } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

import {
  BottomSheetModalWrapper,
  EmptyStateView,
  ListShimmerLoader,
} from '../../common';
import { LedgerInfoCard } from './ledger-info-card';
import { SVGS } from '../../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { Strings } from '../../locales';
import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { LedgerPaymentDetails } from '../ledger-payment-details';

interface LedgerViewProps {
  data: PartyAccountBook[];
  loadingConfig: {
    loading: boolean;
    paginatedLoading: boolean;
  };
  onEndReached: () => void;
  refreshing: boolean;
  onRefresh: () => void;
  onPaymentPress: (paymentId: string) => void;
  containerStyle?: any;
  paymentModalRef: React.RefObject<BottomSheetModal>;
  paymentDetailsResponse: any;
}

export const LedgerView: React.FC<LedgerViewProps> = ({
  data,
  loadingConfig,
  onEndReached,
  refreshing,
  onRefresh,
  onPaymentPress,
  containerStyle,
  paymentModalRef,
  paymentDetailsResponse,
}) => {
  const listLength = data.length - 1;

  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const renderItem = React.useCallback(
    ({ item, index }: { item: PartyAccountBook; index: number }) => {
      return (
        <LedgerInfoCard
          item={item}
          index={index}
          onPress={(paymentId) => onPaymentPress(paymentId)}
          isLast={index === listLength}
        />
      );
    },
    [listLength, onPaymentPress]
  );

  /* ───────────── Initial loading ───────────── */
  if (loadingConfig.loading) {
    return (
      <ListShimmerLoader
        paddingTop={0}
        height={ACTUAL_HEIGHT * 0.1}
        width={ACTUAL_WIDTH * 0.95}
      />
    );
  }

  return (
    <>
      <FlashList
        data={data}
        estimatedItemSize={90}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={containerStyle}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListFooterComponent={
          loadingConfig.paginatedLoading ? (
            <ActivityIndicator size="small" />
          ) : null
        }
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_TRANSACTIONS_FOUND}
          />
        )}
      />

      {/* ───────────── Payment details modal ───────────── */}
      <BottomSheetModalWrapper
        ref={paymentModalRef}
        index={1}
        snapPoints={snapPoints}
        activeOffsetY={[-250, 250]}
      >
        <LedgerPaymentDetails
          modalRef={paymentModalRef}
          isLoading={paymentDetailsResponse?.isLoading}
          paymentDetailsResponse={paymentDetailsResponse?.data}
        />
      </BottomSheetModalWrapper>
    </>
  );
};
