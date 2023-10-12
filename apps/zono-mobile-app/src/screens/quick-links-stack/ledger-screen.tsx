import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  DownloadLedgerModal,
  LedgerSearchModal,
  LedgerSummary,
  LedgerView,
  ListInputItemOptions,
  RNSmartFilter,
  Strings,
  colors,
  downloadFile,
  getSelectedFilterIds,
  globalStyles,
} from '@zonofi/zono-app';
import {
  getAppliedFilters,
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useLazyDownloadLedgerQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { DatePickerModal } from 'react-native-paper-dates';

const ICON_SIZE = 22;

export const LedgerScreen: React.FC<
  QuickLinksStackNavProps<'LedgerScreen'>
> = ({ navigation }) => {
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [downloadLedger, downloadResponse] = useLazyDownloadLedgerQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);

  const searchRef = React.useRef<BottomSheetModal>(null);
  const filterRef = React.useRef<BottomSheetModal>(null);
  const downloadRef = React.useRef<BottomSheetModal>(null);

  const showFilter = React.useCallback(() => {
    filterRef.current?.present();
  }, []);

  const showSearchModal = React.useCallback(() => {
    searchRef.current?.present();
  }, []);

  const showDownloadModal = React.useCallback(() => {
    downloadRef.current?.present();
  }, []);
  const hideDownloadModal = React.useCallback(() => {
    downloadRef.current?.close();
  }, []);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const transactionTypeFilter = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.ledgerTransactionType
  );

  useEffect(() => {
    fetchSummary({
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
      includeOpeningBalance: true,
    });
  }, [dateRange, appliedFilters]);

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
            <TouchableOpacity onPress={showSearchModal}>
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
        <TouchableOpacity onPress={() => setOpenDateRange(true)}>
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
      <LedgerView dateRange={dateRange} />
      <LedgerSearchModal ref={searchRef} dateRange={dateRange} />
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
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="save"
      />
    </SafeAreaView>
  );
};
