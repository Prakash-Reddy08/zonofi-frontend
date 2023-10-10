import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  DownloadLedgerModal,
  EmptyStateView,
  LedgerInfoCard,
  LedgerSummary,
  ListInputItemOptions,
  RNSmartFilter,
  SVGS,
  SortDirection,
  SortField,
  Strings,
  colors,
  downloadFile,
  getSelectedFilterIds,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import {
  PartyAccountBook,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useGetCustomerLedgerMutation,
  useLazyDownloadLedgerQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import moment, { Moment } from 'moment';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const ICON_SIZE = 28;

export const LedgerScreen: React.FC<
  QuickLinksStackNavProps<'LedgerScreen'>
> = ({ navigation }) => {
  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [downloadLedger, downloadResponse] = useLazyDownloadLedgerQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKey = useAppSelector(getSearchKey);

  const [dateRange, setDateRange] = useState<{
    startDate: Moment;
    endDate: Moment;
  }>({
    startDate: moment().subtract(30, 'days'),
    endDate: moment(),
  });
  const [sortField, setSortField] = useState<SortField>({
    field: 'transactionDate',
    direction: SortDirection.DESCENDING,
  });
  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);

  const filterRef = React.useRef<BottomSheetModal>(null);
  const downloadRef = React.useRef<BottomSheetModal>(null);

  const showFilter = React.useCallback(() => {
    filterRef.current?.present();
  }, []);

  const showDownloadModal = React.useCallback(() => {
    downloadRef.current?.present();
  }, []);
  const hideDownloadModal = React.useCallback(() => {
    downloadRef.current?.close();
  }, []);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();

  const transactionTypeFilter = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.ledgerTransactionType
  );
  const payload = {
    sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
    inviteId: selectedPrincipal?.inviteId,
    startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
    endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
    filter:
      transactionTypeFilter.length > 0
        ? JSON.stringify({
            transactionType: transactionTypeFilter,
          })
        : '',
  };

  useEffect(() => {
    fetchSummary({ ...payload, includeOpeningBalance: true });
  }, [dateRange, appliedFilters]);

  useEffect(() => {
    fetch({
      ...payload,
      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortField?.field,
      sortDirection: sortField?.direction,
      searchKey: '',
    });
  }, [pageNo, sortField, dateRange, appliedFilters]);

  const onDownload = (type: string) => {
    downloadLedger({
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      downloadContentType: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && downloadResponse.data) {
      downloadFile(
        'ledger_report',
        downloadResponse?.originalArgs?.downloadContentType,
        downloadResponse?.data
      );
    }
  }, [downloadResponse]);

  useEffect(() => {
    resetPageNo();
  }, [sortField, dateRange, appliedFilters, searchKey]);

  useEffect(() => {
    paginate(response, response?.data?.partyAccountBook, () => {});
  }, [response]);

  const handleEndReached = () => {
    if (!_.isEmpty(response?.data?.partyAccountBook)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !_.isUndefined(response?.data)
    ) {
      if (pageNo === 1) {
        setLedgerList(response?.data?.partyAccountBook);
      } else {
        setLedgerList((prevData) => [
          ...prevData,
          ...(response?.data?.partyAccountBook || []),
        ]);
      }
    }
  }, [response, config]);

  const summaryData = summaryResponse?.data?.customers[0];

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
          globalStyles.mB12,
        ]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.mH12,
            globalStyles.mV12,
          ]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={[globalStyles.mH4]}
            >
              <Icon
                name="left"
                type="antdesign"
                size={ICON_SIZE}
                color={colors['lightTheme'].secondary}
              />
            </TouchableOpacity>
            <Text
              style={[
                globalStyles.poppinSemiBold18,
                { color: colors['lightTheme'].textTertiary },
              ]}
            >
              {Strings.LEDGER}
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity>
              <Icon
                type="feather"
                name="search"
                size={ICON_SIZE}
                color={colors['lightTheme'].secondary}
                style={[globalStyles.mH12]}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={showFilter}>
              <Icon
                name="sliders"
                type="font-awesome"
                size={ICON_SIZE}
                color={colors['lightTheme'].secondary}
                style={[globalStyles.mH12]}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={showDownloadModal}>
              <Icon
                name="download"
                type="feather"
                size={ICON_SIZE}
                color={colors['lightTheme'].secondary}
                style={[globalStyles.mH12]}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mH12]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.DATE_RANGE_X.replace(
            'X',
            `${moment(dateRange.startDate).format('D MMM')} - ${moment(
              dateRange.endDate
            ).format('D MMM')}`
          )}
        </Text>
        <TouchableOpacity>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.CHANGE_DATE}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={[globalStyles.mV6]}>
        <LedgerSummary
          closingBalance={summaryData?.closingBalance}
          creditAmount={summaryData?.totalCredit}
          debitAmount={summaryData?.totalDebit}
          isLoading={summaryResponse?.isLoading}
        />
      </View>
      {ledgerList?.length === 0 && config.loading ? (
        <View
          style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}
        >
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <FlatList
          data={ledgerList}
          renderItem={({ item }) => <LedgerInfoCard item={item} />}
          keyExtractor={(item) => item.id}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.0001}
          ListFooterComponent={
            config.paginatedLoading && <ActivityIndicator size={'large'} />
          }
          showsVerticalScrollIndicator={false}
          style={[globalStyles.mH12]}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText="No Transactions Found"
            />
          )}
        />
      )}
      <RNSmartFilter
        ref={filterRef}
        listInputItemOptions={[ListInputItemOptions.ledgerTransactionType]}
      />
      <DownloadLedgerModal
        ref={downloadRef}
        onClose={hideDownloadModal}
        onDownload={onDownload}
        isLoading={downloadResponse?.isLoading}
      />
    </SafeAreaView>
  );
};
