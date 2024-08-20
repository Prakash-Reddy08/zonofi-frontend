import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { LedgerInfoCard } from './ledger-info-card';
import {
  BottomSheetModalWrapper,
  EmptyStateView,
  LedgerPaymentDetails,
  ListShimmerLoader,
  Text,
} from '../common';
import { SVGS } from '../assets';
import {
  PartyAccountBook,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetCustomerLedgerMutation,
  useLazyGetIndividualPaymentsQuery,
  dispatch,
  updateSelectedTransactionType,
  getSelectedTransactionType,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../helpers';
import moment from 'moment';
import _ from 'lodash';
import { FlashList } from '@shopify/flash-list/src';
import { DateRange } from '../types';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';

interface LedgerViewProps {
  dateRange: DateRange;
  paddingTop?: number;
  shimmerWidth?: number;
  shimmerHeight?: number;
  containerStyle?: any;
  chipsRequired?: boolean;
  screen?: string;
}

export const LedgerView: React.FC<LedgerViewProps> = ({
  dateRange,
  paddingTop,
  shimmerWidth = ACTUAL_WIDTH * 0.95,
  shimmerHeight = ACTUAL_HEIGHT * 0.1,
  containerStyle,
  chipsRequired = true,
  screen = '',
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

  const appliedFilters = useAppSelector(getAppliedFilters);
  const sortField = appliedFilters?.sortField;

  const transactionType = useAppSelector(getSelectedTransactionType);

  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);

  const invoiceTypes = [
    { key: 'All', value: '' },
    { key: 'Purchase Invoice', value: 'INV' },
    { key: 'Debit Note', value: 'DN' },
    { key: 'Credit Note', value: 'CN' },
    { key: 'Payment Transaction', value: 'PYMNT' },
  ];

  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const modalRef = React.useRef(null);

  useEffect(() => {
    fetch({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      filter:
        transactionType.value !== ''
          ? JSON.stringify({
              transactionType: [transactionType.value],
            })
          : '',
      pageNo: pageNo,
      pageSize: 20,
      sortBy: '',
      sortDirection: 'DESC',
    });
  }, [dateRange, appliedFilters, pageNo, transactionType]);

  useEffect(() => {
    let ledgerListData = response?.data?.partyAccountBook ?? [];
    if (pageNo !== 1) {
      ledgerListData = response?.data?.partyAccountBook
        ? [...ledgerList, ...response?.data?.partyAccountBook]
        : [...ledgerList];
    }
    const sortedData = ledgerListData ? [...ledgerListData] : [];

    const sortFunctions = {
      date: (
        a: { transactionDate: string | number | Date },
        b: { transactionDate: string | number | Date }
      ) =>
        new Date(a?.transactionDate)?.getTime() -
        new Date(b?.transactionDate)?.getTime(),
      credited: (a: { creditAmount: number }, b: { creditAmount: number }) =>
        b?.creditAmount - a?.creditAmount,
      debited: (a: { debitAmount: number }, b: { debitAmount: number }) =>
        b?.debitAmount - a?.debitAmount,
      balance: (a: { balance: number }, b: { balance: number }) =>
        b?.balance - a?.balance,
    };
    if (sortField?.field) {
      sortedData?.sort(sortFunctions[sortField?.field]);
      if (sortField.direction === 'DESC') {
        sortedData?.reverse();
      }
    }
    setLedgerList(sortedData);
  }, [sortField, pageNo]);

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters?.listInputItem]);

  useEffect(() => {
    paginate(response, response?.data?.partyAccountBook, () => {});
  }, [response]);

  const handleEndReached = () => {
    if (!_.isEmpty(response?.data?.partyAccountBook)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (!config.loading && !config.paginatedLoading && response?.data) {
      if (pageNo === 1) {
        setLedgerList(response?.data?.partyAccountBook);
      } else {
        setLedgerList((prevData) => [
          ...prevData,
          ...(response?.data?.partyAccountBook || []),
        ]);
      }
    }
  }, [response?.data?.partyAccountBook, config?.loading]);

  const TransactionChips = () => {
    return (
      <View style={[{ height: 'auto' }]}>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            globalStyles.flexRow,
            globalStyles.pH10,
            globalStyles.mV10,
          ]}
        >
          {invoiceTypes?.map((i) => (
            <View>
              <TouchableOpacity
                onPress={() => {
                  resetPageNo();
                  dispatch(updateSelectedTransactionType(i));
                }}
                style={[
                  globalStyles.borderRd20,
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.p6,
                  globalStyles.pH14,
                  globalStyles.mH2,
                  {
                    borderWidth: 1,
                    borderColor:
                      transactionType?.value === i?.value
                        ? colors['lightTheme'].black
                        : colors['lightTheme'].darkGrey,
                    backgroundColor:
                      transactionType?.value === i?.value
                        ? colors['lightTheme'].black
                        : colors['lightTheme'].transparent,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    {
                      color:
                        transactionType?.value === i?.value
                          ? colors['lightTheme'].white
                          : colors['lightTheme'].darkGrey,
                    },
                  ]}
                >
                  {i?.key}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderItem = React.useCallback(({ item, index }) => {
    return (
      <LedgerInfoCard
        item={item}
        index={index}
        onPress={() => {
          modalRef?.current?.present();
          getPaymentDetails(item?.paymentId);
        }}
      />
    );
  }, []);

  const getPaymentDetails = (id) => {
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
      {chipsRequired && <TransactionChips />}
      {ledgerList?.length === 0 && config.loading ? (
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
            config.paginatedLoading && <ActivityIndicator size={'large'} />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={containerStyle}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText="No Transactions Found"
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
          paymentDetailsResponse={paymentDetailsResponse}
        />
      </BottomSheetModalWrapper>
    </>
  );
};
