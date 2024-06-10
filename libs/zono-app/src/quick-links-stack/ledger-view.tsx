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
} from '../common';
import { SVGS } from '../assets';
import {
  ListInputItemOptions,
  PartyAccountBook,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetCustomerLedgerMutation,
  useLazyGetIndividualPaymentsQuery,
  getSelectedFilterIds,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../helpers';
import moment from 'moment';
import _ from 'lodash';
import { FlashList } from '@shopify/flash-list/src';
import { DateRange } from '../types';
import { Text } from 'react-native';

interface LedgerViewProps {
  dateRange: DateRange;
}

export const LedgerView: React.FC<LedgerViewProps> = ({ dateRange }) => {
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

  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);

  const invoiceTypes = [
    { key: 'All', value: 'all' },
    { key: 'Purchase Invoice', value: 'INV' },
    { key: 'Debit Note', value: 'DN' },
    { key: 'Credit Note', value: 'CN' },
    { key: 'Payment Transaction', value: 'PYMNT' },
    // { key: 'Credit Opening Balance', value: 'COB' },
    // { key: 'Debit Opening Balance', value: 'DOB' },
  ];

  const [selectedType, setSelectedInvoiceType] = useState<{
    key: string;
    value: string;
  }>({ key: 'All', value: 'all' });
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const modalRef = React.useRef(null);

  useEffect(() => {
    const transactionTypeFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.ledgerTransactionType
    );
    fetch({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      filter: JSON.stringify({
        transactionType: transactionTypeFilter,
      }),
      pageNo: pageNo,
      pageSize: 20,
      sortBy: '',
      sortDirection: 'DESC',
    });
  }, [dateRange, appliedFilters, pageNo]);

  useEffect(() => {
    let ledgerListData = response?.data?.partyAccountBook ?? [];
    if (pageNo !== 1) {
      ledgerListData = response?.data?.partyAccountBook
        ? [...ledgerList, ...response?.data?.partyAccountBook]
        : [...ledgerList];
    }
    const sortedData = ledgerListData ? [...ledgerListData] : [];
    const sortFunctions = {
      date: (a, b) =>
        new Date(a?.transactionDate)?.getTime() -
        new Date(b?.transactionDate)?.getTime(),
      credited: (a, b) => b?.creditAmount - a?.creditAmount,
      debited: (a, b) => b?.debitAmount - a?.debitAmount,
      balance: (a, b) => b?.balance - a?.balance,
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
  }, [response?.data?.partyAccountBook, config]);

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

  const filterApplied = React.useMemo(
    () =>
      appliedFilters?.listInputItem?.['Transaction Type']?.filter(
        (i) => i?.selected
      )?.length > 0,
    [appliedFilters?.listInputItem]
  );

  useEffect(() => {
    appliedFilters?.listInputItem?.['Transaction Type']?.filter(
      (i) => i?.selected
    )?.length > 0 && setSelectedInvoiceType({ key: 'All', value: 'all' });
  }, [appliedFilters?.listInputItem]);

  return ledgerList?.length === 0 && config.loading ? (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      <ActivityIndicator size={'large'} />
    </View>
  ) : (
    <>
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
                disabled={filterApplied}
                onPress={() => setSelectedInvoiceType(i)}
                style={[
                  globalStyles.borderRd20,
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.p6,
                  globalStyles.pH14,
                  globalStyles.mH2,
                  {
                    borderWidth: 1,
                    borderColor:
                      selectedType?.value === i?.value
                        ? colors['lightTheme'].black
                        : colors['lightTheme'].darkGrey,
                    backgroundColor:
                      selectedType?.value === i?.value
                        ? colors['lightTheme'].black
                        : colors['lightTheme'].transparent,
                    opacity: filterApplied ? 0.5 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    {
                      color:
                        selectedType?.value === i?.value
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
      <FlashList
        data={
          selectedType?.value === 'all'
            ? ledgerList
            : ledgerList?.filter(
                (i) => i?.transactionType === selectedType?.value
              )
        }
        estimatedItemSize={90}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.2}
        ListFooterComponent={
          config.paginatedLoading && <ActivityIndicator size={'large'} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={globalStyles.pH12}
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
