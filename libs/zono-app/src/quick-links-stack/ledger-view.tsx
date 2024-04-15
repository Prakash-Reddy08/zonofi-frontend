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
} from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  getSelectedFilterIds,
  usePagination,
} from '../helpers';
import moment from 'moment';
import _ from 'lodash';
import { FlashList } from '@shopify/flash-list/src';
import { DateRange } from '../types';
import { ACTUAL_HEIGHT, Strings, ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import Divider from '../common/divider';
import Icon from 'react-native-easy-icon';
import { HeaderWithSub } from '../bottom-navigation-stack';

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

  const navigation = useNavigation();

  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);
  const [initialData, setInitialData] = useState<PartyAccountBook[]>([]);

  const invoiceTypes = [
    'All',
    // 'Purchase Invoice',
    'Debit Note',
    'Credit Note',
    'Payment Transaction',
  ];

  const [selectedType, setSelectedInvoiceType] = useState('All');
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
    const ledgerListData = initialData;
    const sortedData = ledgerListData ? [...ledgerListData] : [];
    const sortFunctions = {
      date: (a, b) =>
        new Date(b?.transactionDate).getTime() -
        new Date(a?.transactionDate).getTime(),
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
  }, [sortField]);

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters]);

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
        setInitialData(response?.data?.partyAccountBook);
      } else {
        setInitialData((prevData) => [
          ...prevData,
          ...(response?.data?.partyAccountBook || []),
        ]);
        setLedgerList((prevData) => [
          ...prevData,
          ...(response?.data?.partyAccountBook || []),
        ]);
      }
    }
  }, [response, config]);

  const getItem = (i) => {
    if (
      selectedType === 'Credit Note' &&
      i?.creditAmount > 0 &&
      i?.transactionType === 'INV'
    ) {
      return true;
    } else if (
      selectedType === 'Debit Note' &&
      i?.debitAmount > 0 &&
      i?.transactionType === 'INV'
    ) {
      return true;
    } else if (
      selectedType === 'Payment Transaction' &&
      i?.paymentId &&
      i?.transactionType !== 'INV'
    ) {
      return true;
    } else {
      return false;
    }
  };

  const renderItem = React.useCallback(({ item }) => {
    return (
      <LedgerInfoCard
        item={item}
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
                      selectedType === i
                        ? colors['lightTheme'].black
                        : colors['lightTheme'].darkGrey,
                    backgroundColor:
                      selectedType === i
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
                        selectedType === i
                          ? colors['lightTheme'].white
                          : colors['lightTheme'].darkGrey,
                    },
                  ]}
                >
                  {i}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
      <FlashList
        data={
          selectedType === 'All'
            ? ledgerList
            : ledgerList?.filter((i) => getItem(i))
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
