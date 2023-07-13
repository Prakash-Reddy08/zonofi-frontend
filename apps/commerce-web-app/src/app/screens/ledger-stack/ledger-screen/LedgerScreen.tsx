import {
  checkRouteType,
  Environment,
  getConfigValue,
  getFormattedDate,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext, useMemo } from 'react';
import {
  LedgerEmptyElement,
  LedgerHeader,
  LedgerList,
  SearchCustomerModal,
} from '@zonofi/commerce-ledger-stack';
import _ from 'lodash';
import {
  CustomerRecordsEntity,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  getWorkspaceId,
  PrincipalLedgerResponse,
  updateListLength,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useGetCustomerLedgerMutation,
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetLedgerTransactionsQuery,
  useLazyGetPrincipalLedgerBalanceQuery,
  getLedgerSearchKey,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';

export const LedgerScreen: React.FC = () => {
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState(false);
  const [searchKey, setSearchKey] = useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchLedgerTransaction, ledgerTransactionResponse] =
    useLazyGetLedgerTransactionsQuery();
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerSearchRecordsQuery();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const searchTerm = useAppSelector(getLedgerSearchKey)

  console.log('searchTerm', searchTerm)

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerRecordsEntity>();
  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [summaryData, setSummaryData] = useState<PrincipalLedgerResponse>();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [selectedFilter, setSelectedFilter] = React.useState<
  Map<string, string>
>(new Map());

  const jnjPrincipalWorkspaceIds: string[] =
    getConfigValue('JNJ_PRINCIPAL_IDs')?.split(',');

  const env = getConfigValue('ENV');

  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [fetchLedgerBalance, ledgerBalanceResponse] =
    useLazyGetPrincipalLedgerBalanceQuery();

  const pageSize = 20;
  const [pageNo, setPageNo] = useState(1);

  const navigateToPaymentDetails = (id: string) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type
      )}/ledger/details?paymentId=${id}`
    );
  };

  const fetchV1Ledger = () => {
    fetchLedgerTransaction({
      workspaceId: workspaceId,
      params: {
        partyWorkspaceId: selectedPrincipal.id,
        fromDate: getCurrentFinancialYearDates('DD/MM/YYYY').thisFiscalStart,
        toDate: getCurrentFinancialYearDates('DD/MM/YYYY').thisFiscalEnd,
        paginate: true,
        pageNo: pageNo,
        searchKey: searchTerm,
        filter:
          selectedFilter.size > 0
            ? JSON.stringify({
                voucherType: Array.from(selectedFilter.keys()),
              })
            : '',
      },
    });
  };

  const getCurrentFinancialYearDates = (format: string) => {
    let thisFiscalStart: string, thisFiscalEnd: string;
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment(dateSelectionRange.startDate).format(format);
      thisFiscalEnd = moment(dateSelectionRange.endDate).format(format);
    } else {
      thisFiscalStart = moment(dateSelectionRange.startDate)
        .subtract(1, 'year')
        .format(format);
      thisFiscalEnd = moment(dateSelectionRange.endDate).format(format);
    }
    return {
      thisFiscalStart,
      thisFiscalEnd,
    };
  };

  useEffect(() => {
    if (response?.isSuccess && response?.data?.partyAccountBook) {
      dispatch(updateListLength(response?.data?.partyAccountBook?.length));
    }
    if (ledgerTransactionResponse?.isSuccess && ledgerTransactionResponse?.data?.records) {
      dispatch(updateListLength(ledgerTransactionResponse?.data?.records?.length));
    }
  }, [response, ledgerTransactionResponse]);

  useEffect(() => {
    if (checkRouteType(principalWorkspaceDetails?.type) === 'sales') {
      fetchCustomers({
        workspaceId: principalWorkspaceDetails?.sellerId ?? '',
        searchKey: searchKey,
      });
    }
  }, [searchKey, principalWorkspaceDetails]);

  useEffect(() => {
    if (
      customersResponse.isSuccess &&
      customersResponse.data &&
      customersResponse.data.customers
    ) {
      setSelectedCustomer(customersResponse.data.customers[0]);
    }
  }, [customersResponse]);

  const onSelectCustomer = (id: string) => {
    setSelectedCustomer(
      customersResponse.data?.customers?.find((x) => x.id === id)
    );
    setOpenModal(false);
  };

  const isZonoIndiaV1 = useMemo(
    () =>
      env !== Environment.PHARMAQA &&
      jnjPrincipalWorkspaceIds?.includes(
        selectedPrincipal?.principalWorkspaceId
      ),
    [selectedPrincipal?.principalWorkspaceId]
  );

  useFocusEffect(
    React.useCallback(() => {
      const formattedStartDate = moment(dateSelectionRange.startDate).format(
        'YYYY-MM-DD'
      );
      const formattedEndDate = moment(dateSelectionRange.endDate).format(
        'YYYY-MM-DD'
      );
      const inviteId =
        selectedCustomer?.id || principalWorkspaceDetails?.inviteId;
      const sellerWorkspaceId = principalWorkspaceDetails?.sellerId;

      const commonPayload = {
        sellerWorkspaceId,
        startDate: formattedStartDate,
        endDate: formattedEndDate,
      };

      const payload = {
        ...commonPayload,
        pageSize,
        pageNo,
        inviteId,
      };

      const summaryPayload = {
        ...commonPayload,
        includeOpeningBalance: true,
        inviteId,
      };

      if (isZonoIndiaV1) {
        fetchLedgerBalance({
          workspaceId: workspaceId,
          params: {
            partyWorkspaceId: selectedPrincipal?.id,
            fromDate:
              getCurrentFinancialYearDates('DD/MM/YYYY')?.thisFiscalStart,
            toDate: getCurrentFinancialYearDates('DD/MM/YYYY')?.thisFiscalEnd,
          },
        });
        fetchV1Ledger();
      } else {
        fetch(payload);
        fetchSummary(summaryPayload);
      }
    }, [
      selectedCustomer,
      dateSelectionRange,
      pageNo,
      principalWorkspaceDetails,
      selectedFilter,
      searchTerm
    ])
  );

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data) {
      const customer = summaryResponse?.data?.customers[0];
      setSummaryData({
        openingBalance: customer?.openingBalance,
        creditAmount: customer?.totalCredit,
        debitAmount: customer?.totalDebit,
        closingBalance: customer?.closingBalance,
      });
    }
  }, [summaryResponse]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
        padding: 8,
        paddingTop: 0,
        overflow: 'hidden',
      }}
    >
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          overflow: 'hidden',
          height: '100%',
        }}
      >
        {customersResponse.isFetching ||
        ledgerTransactionResponse.isFetching ? (
          <LoadingSpinner size={'large'} />
        ) : _.isEmpty(customersResponse.data?.customers) &&
          _.isEmpty(principalWorkspaceDetails?.customerId) ? (
          <LedgerEmptyElement setOpenModal={setOpenModal} />
        ) : (
          <>
            <LedgerHeader
              setOpenModal={setOpenModal}
              selectedCustomer={selectedCustomer}
              dateSelectionRange={dateSelectionRange}
              setDateSelectionRange={setDateSelectionRange}
              startRecord={
                isZonoIndiaV1
                  ? ledgerTransactionResponse?.data?.startRecord ?? 0
                  : response?.data?.startRecord ?? 0
              }
              endRecord={
                isZonoIndiaV1
                  ? ledgerTransactionResponse?.data?.endRecord ?? 0
                  : response?.data?.endRecord ?? 0
              }
              totalRecords={
                isZonoIndiaV1
                  ? ledgerTransactionResponse?.data?.totalCount ?? 0
                  : response?.data?.totalPartyAccountBook ?? 0
              }
              pageNo={pageNo}
              lastPage={Math.ceil(
                isZonoIndiaV1
                  ? ledgerTransactionResponse?.data?.totalCount
                  : response?.data?.totalPartyAccountBook / pageSize
              )}
              setPageNo={setPageNo}
              voucherTypes={ledgerTransactionResponse?.data?.voucherTypes ?? [] }
              summaryData={ledgerBalanceResponse?.data || summaryData}
              setSelectedFilter={setSelectedFilter}
              selectedFilter={selectedFilter}
            />
            {response.isLoading ? (
              <LoadingSpinner size={'large'} />
            ) : (
              <LedgerList
                ledgers={
                  response.data?.partyAccountBook ||
                  ledgerTransactionResponse?.data?.records
                }
                navigateToPaymentDetails={navigateToPaymentDetails}
                isSales={
                  checkRouteType(principalWorkspaceDetails?.type) === 'sales'
                }
              />
            )}
          </>
        )}
        {selectedCustomer?.id && (
          <SearchCustomerModal
            openModal={openModal}
            onClose={() => setOpenModal(false)}
            initialSelectedCustomerId={selectedCustomer.id}
            customerList={customersResponse.data?.customers}
            onSelectCustomer={onSelectCustomer}
            searchKey={searchKey}
            setSearchKey={setSearchKey}
          />
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
