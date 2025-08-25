import { FlashList } from '@shopify/flash-list/src';
import {
  ListFilterKeys,
  MobileSiftScreen,
  PartyAccountBook,
  getMobileAppliedFilterByScreen,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetCustomerLedgerMutation,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import _, { isEmpty } from 'lodash';
import moment from 'moment';
import React, { useEffect, useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { SVGS } from '../../assets';
import {
  BottomSheetModalWrapper,
  EmptyStateView,
  ListShimmerLoader,
} from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { usePagination } from '../../helpers';
import { getSelectedFilterIds } from '../../smart-filter';
import { LedgerInfoCard } from './ledger-info-card';
import { Strings } from '../../locales';
import { DateRangeInString } from '../../types';
import { LedgerPaymentDetails } from './../ledger-payment-details';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface LedgerViewProps {
  paddingTop?: number;
  shimmerWidth?: number;
  shimmerHeight?: number;
  containerStyle?: any;
  chipsRequired?: boolean;
  screen?: string;
  onLedgerListUpdate?: (ledgerList: PartyAccountBook[]) => void;
  dateRange?: DateRangeInString;
}

export const LedgerView: React.FC<LedgerViewProps> = ({
  paddingTop,
  shimmerWidth = ACTUAL_WIDTH * 0.95,
  shimmerHeight = ACTUAL_HEIGHT * 0.1,
  containerStyle,
  screen = '',
  onLedgerListUpdate = () => {},
  dateRange: externalDateRange,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [lastPageNo, setLastPageNo] = useState<number>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchLedgerApi, fetchLedgerResponse] = useGetCustomerLedgerMutation();
  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.LEDGER),
  );
  const dateRange = useMemo(
    () => externalDateRange ?? appliedFilters?.dateRange,
    [appliedFilters?.dateRange, externalDateRange],
  );
  const sortField = appliedFilters?.sortFilter;

  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);
  const listLength = useMemo(() => ledgerList.length - 1, [ledgerList]);

  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const modalRef = React.useRef<BottomSheetModal>();

  useEffect(() => {
    const transactionTypeIds =
      getSelectedFilterIds(appliedFilters, ListFilterKeys.LedgerTransaction) ||
      [];
    if (selectedPrincipal?.inviteId) {
      fetchLedgerApi({
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        inviteId: selectedPrincipal?.inviteId,
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
        filter: !isEmpty(transactionTypeIds)
          ? JSON.stringify({
              transactionType: transactionTypeIds,
            })
          : '',
        pageNo: pageNo,
        pageSize: 20,
        sortBy: '',
        sortDirection: 'DESC',
      });
    }
  }, [dateRange, appliedFilters, pageNo]);

  useEffect(() => {
    if (
      config.loading ||
      config.paginatedLoading ||
      !fetchLedgerResponse.data?.partyAccountBook
    )
      return;

    const currentPageNo = fetchLedgerResponse.originalArgs?.pageNo;

    const processLedgerList = (
      list: PartyAccountBook[],
      previousList: any[],
    ) => {
      let result = [...previousList];
      let currentMonth = '';

      if (previousList.length > 0) {
        const lastItem = previousList[previousList.length - 1];
        currentMonth = moment(lastItem?.transactionDate).format('MMMM YYYY');
      }

      list.forEach((item) => {
        const itemMonth = moment(item?.transactionDate).format('MMMM YYYY');
        if (itemMonth !== currentMonth) {
          currentMonth = itemMonth;
          result.push({ type: 'month', month: currentMonth });
        }
        result.push(item);
      });

      return result;
    };

    const updateLedgerList = (newData: PartyAccountBook[]) => {
      setLedgerList((prevData) => {
        if (currentPageNo === 1) return newData;
        if (currentPageNo !== lastPageNo) return [...prevData, ...newData];
        return prevData;
      });
    };

    const updateThreadLedgerList = (newData: PartyAccountBook[]) => {
      setLedgerList((prevData) => {
        if (currentPageNo === 1) return processLedgerList(newData, []);
        if (currentPageNo !== lastPageNo)
          return processLedgerList(newData, prevData);
        return prevData;
      });
    };

    if (screen === 'thread') {
      updateThreadLedgerList(fetchLedgerResponse.data.partyAccountBook);
    } else {
      updateLedgerList(fetchLedgerResponse.data.partyAccountBook);
    }

    setLastPageNo(Number(currentPageNo));
  }, [fetchLedgerResponse, config]);

  useEffect(() => {
    const sortedData = ledgerList ? [...ledgerList] : [];

    const sortFunctions = {
      date: (
        a: { transactionDate: string | number | Date },
        b: { transactionDate: string | number | Date },
      ) =>
        new Date(a?.transactionDate)?.getTime() -
        new Date(b?.transactionDate)?.getTime(),
      credited: (a: { creditAmount: number }, b: { creditAmount: number }) =>
        b?.creditAmount - a?.creditAmount,
      debited: (a: { debitAmount: number }, b: { debitAmount: number }) =>
        b?.debitAmount - a?.debitAmount,
      balance: (a: { balance: number }, b: { balance: number }) =>
        a?.balance - b?.balance,
    };

    if (sortField?.field) {
      sortedData?.sort(sortFunctions[sortField?.field]);
      if (sortField.direction === 'DESC') {
        sortedData?.reverse();
      }
    }
    setLedgerList(sortedData);
  }, [sortField]);

  useEffect(() => {
    if (onLedgerListUpdate) {
      onLedgerListUpdate(ledgerList);
    }
  }, [ledgerList]);

  useEffect(() => {
    resetPageNo();
  }, [appliedFilters]);

  useEffect(() => {
    paginate(
      fetchLedgerResponse,
      fetchLedgerResponse?.data?.partyAccountBook,
      () => {},
    );
  }, [fetchLedgerResponse]);

  const handleEndReached = () => {
    if (!_.isEmpty(fetchLedgerResponse?.data?.partyAccountBook)) {
      nextPage();
    }
  };

  const renderItem = React.useCallback(
    ({ item, index }) => {
      return (
        <LedgerInfoCard
          item={item}
          index={index}
          onPress={() => {
            modalRef?.current?.present();
            getPaymentDetails(item?.paymentId);
          }}
          screen={screen}
          isLast={index === listLength}
        />
      );
    },
    [listLength],
  );

  const getPaymentDetails = (id: string) => {
    if (id) {
      fetchPaymentDetails({
        paymentId: String(id),
        includeSettlement: true,
        workspaceId: selectedPrincipal?.workspaceId ?? '',
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
      });
    }
  };

  return (
    <>
      {config.loading && pageNo === 1 ? (
        <ListShimmerLoader
          paddingTop={paddingTop}
          height={shimmerHeight}
          width={shimmerWidth}
        />
      ) : (
        <FlashList
          data={ledgerList}
          estimatedItemSize={90}
          renderItem={renderItem}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.2}
          ListFooterComponent={
            config.paginatedLoading ? (
              <ActivityIndicator size={'small'} />
            ) : null
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={containerStyle}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_TRANSACTIONS_FOUND}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
      <BottomSheetModalWrapper
        ref={modalRef}
        index={1}
        snapPoints={snapPoints}
        activeOffsetY={[-250, 250]}
      >
        <LedgerPaymentDetails
          modalRef={modalRef}
          isLoading={paymentDetailsResponse?.isLoading}
          paymentDetailsResponse={paymentDetailsResponse?.data}
        />
      </BottomSheetModalWrapper>
    </>
  );
};
