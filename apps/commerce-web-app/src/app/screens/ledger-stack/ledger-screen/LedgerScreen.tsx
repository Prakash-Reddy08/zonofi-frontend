import {
  ALL_ROUTES_VARIABLES,
  checkRouteType,
  colors,
  getFormattedAmount,
  getSelectedFilterIds,
  highlight,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, {
  useState,
  useEffect,
  useContext,
  useMemo,
  useCallback,
} from 'react';
import {
  LedgerEmptyElement,
  LedgerHeader,
  LedgerList,
  SearchCustomerModal,
} from '@zonofi/commerce-ledger-stack';
import _, { isEmpty } from 'lodash';
import {
  CustomerRecordsEntity,
  dispatch,
  getPrincipalWorkspaceDetails,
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
  getSelectedPrincipalAccount,
  getConfigByTableKey,
  getSearchKey,
  ListInputItemOptions,
  addListInputItems,
  getAppliedFilters,
  clearAppliedFilter,
  getSelectedCustomerDetails,
  PartyAccountBook,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
  UseTableConfigSelector,
} from '@zonofi/seller-utilities';
import { View } from 'react-native';
import { SummaryCardHeader } from '@zonofi/commerce-masters-stack';
import { SummaryDetailCard } from './ledgerSummaryDetailCard';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { LedgerActionHeader } from './LedgerActionHeader';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { LedgerSearchCard } from './LedgerSearchCard';

const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

const ledgerTransactionFilterList = [
  { id: 'INV', value: 'Purchase Invoice', selected: false },
  {
    id: 'PYMNT',
    value: 'Payment Transaction',
    selected: false,
  },
  {
    id: 'CN',
    value: 'Credit Note',
    selected: false,
  },
  {
    id: 'DN',
    value: 'Debit Note',
    selected: false,
  },
];

export const LedgerScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchLedgerTransaction, ledgerTransactionResponse] =
    useLazyGetLedgerTransactionsQuery();
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerSearchRecordsQuery();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerRecordsEntity>();
  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchSearch, searchResponse] = useGetCustomerLedgerMutation();
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [summaryData, setSummaryData] = useState<PrincipalLedgerResponse>();

  const [selectedFilter, setSelectedFilter] = React.useState<
    Map<string, string>
  >(new Map());

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchLedgerBalance, ledgerBalanceResponse] =
    useLazyGetPrincipalLedgerBalanceQuery();

  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [openModal, setOpenModal] = useState(false);
  const [pageSize, setPageSize] = useState(location.state?.pageSize ?? 20);
  const [pageNo, setPageNo] = useState(location.state?.pageNo ?? 1);
  const [sortBy, setSortBy] = useState('transactionDate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);

  const [dateSelectionRange, setDateSelectionRange] = useState(
    location.state?.dateSelectionRange ?? defaultDateRange
  );
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const ledgerColumnConfig = useAppSelector(getConfigByTableKey('ledger'));
  const isCfaOrPrincipalView = useGetLoggedInUserType() !== 'distributor';
  const navigateToPaymentDetails = (id: string) => {
    navigate(`${location.pathname}/paymentDetails/${id}`, {
      state: {
        pageSize,
        pageNo,
        dateSelectionRange,
      },
    });
  };

  const ledgerSummaryData = useMemo(
    () => ledgerBalanceResponse?.data || summaryData,
    [ledgerBalanceResponse, summaryData]
  );

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    setPageNo(1);
    getLedgerData('keyEnter');
  };

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const onSelectCustomer = (id: string) => {
    setSelectedCustomer(
      customersResponse.data?.customers?.find((x) => x.id === id)
    );
    setOpenModal(false);
  };

  const connectedPOD = useGetConnectedPOD();

  const isZonoIndiaV1 = useMemo(
    () => connectedPOD.pod === 'Zono' && connectedPOD.version === 1,
    [connectedPOD]
  );

  const fetchV1Ledger = () => {
    fetchLedgerTransaction({
      workspaceId: workspaceId,
      params: {
        partyWorkspaceId: selectedPrincipal.id,
        fromDate: getCurrentFinancialYearDates('DD/MM/YYYY').thisFiscalStart,
        toDate: getCurrentFinancialYearDates('DD/MM/YYYY').thisFiscalEnd,
        paginate: true,
        pageNo: pageNo,
        searchKey: searchKey,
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

  const firstCardConfig = useMemo(() => {
    const heading = isCfaOrPrincipalView
      ? ledgerSummaryData?.closingBalance > 0
        ? 'To Receive'
        : 'To Pay'
      : ledgerSummaryData?.closingBalance < 0
      ? 'To Receive'
      : 'To Pay';

    const color =
      heading === 'To Receive'
        ? colors.middleGreen.color
        : theme.orderStatusTags.cancelled.text;

    return {
      heading,
      value: getFormattedAmount(
        Math.abs(ledgerSummaryData?.closingBalance ?? 0)
      ),
      color,
    };
  }, [ledgerSummaryData, isCfaOrPrincipalView, theme]);

  const cards = [
    firstCardConfig,
    {
      heading: 'Opening Balance',
      value: getFormattedAmount(ledgerSummaryData?.openingBalance ?? 0),
      color: theme.text.primary,
    },
    {
      heading: 'Debited',
      value: getFormattedAmount(
        (isCfaOrPrincipalView
          ? ledgerSummaryData?.creditAmount
          : ledgerSummaryData?.debitAmount) ?? 0
      ),
      color: colors.mariGold.color,
    },
    {
      heading: 'Credited',
      value: getFormattedAmount(
        (isCfaOrPrincipalView
          ? ledgerSummaryData?.debitAmount
          : ledgerSummaryData?.creditAmount) ?? 0
      ),
      color: colors.middleGreen.color,
    },
  ];

  const renderSearchCard = (item: PartyAccountBook, searchKey: string) => {
    return (
      <LedgerSearchCard
        docNumber={highlight(item?.docNumber, searchKey)}
        date={
          item?.transactionDate
            ? moment(item.transactionDate).format('DD/MM/YYYY')
            : '-'
        }
      />
    );
  };

  const getLedgerData = useCallback(
    (eventType: string) => {
      const formattedStartDate = moment(dateSelectionRange.startDate).format(
        'YYYY-MM-DD'
      );
      const formattedEndDate = moment(dateSelectionRange.endDate).format(
        'YYYY-MM-DD'
      );
      const inviteId =
        params.id ||
        selectedCustomerDetails.id ||
        selectedCustomer?.id ||
        principalWorkspaceDetails?.inviteId;
      const sellerWorkspaceId = principalWorkspaceDetails?.sellerId;

      const commonPayload = {
        sellerWorkspaceId,
        startDate: formattedStartDate,
        endDate: formattedEndDate,
        filter:
          getSelectedIds(ListInputItemOptions.ledgerTransactionType).length > 0
            ? JSON.stringify({
                transactionType: getSelectedIds(
                  ListInputItemOptions.ledgerTransactionType
                ),
              })
            : '',
      };

      const payload = {
        ...commonPayload,
        pageSize,
        pageNo: searchKey ? 1 : pageNo,
        inviteId,
        searchKey,
        sortBy: sortBy,
        sortDirection: sortDirection,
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
        const fetchFunc = searchKey && eventType !== 'keyEnter'? fetchSearch : fetch;
        fetchFunc(payload);
        fetchSummary(summaryPayload);
      }
    },
    [
      searchKey,
      pageNo,
      pageSize,
      appliedFilters,
      sortBy,
      sortDirection,
      dateSelectionRange,
    ]
  );

  useEffect(() => {
    if (response?.isSuccess && response?.data?.partyAccountBook) {
      dispatch(updateListLength(response?.data?.partyAccountBook?.length));
    }
    if (
      ledgerTransactionResponse?.isSuccess &&
      ledgerTransactionResponse?.data?.records
    ) {
      dispatch(
        updateListLength(ledgerTransactionResponse?.data?.records?.length)
      );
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

  useEffect(() => {
    if (searchKey) {
      setShowSearchCard(true);
    }
    getLedgerData('fetchData');
  }, [
    selectedCustomer,
    dateSelectionRange,
    pageNo,
    principalWorkspaceDetails,
    selectedFilter,
    pageSize,
    appliedFilters,
    sortBy,
    sortDirection,
    searchKey,
  ]);

  useEffect(() => {
    dispatch(
      addListInputItems({
        inputItems: ledgerTransactionFilterList,
        key: ListInputItemOptions.ledgerTransactionType,
      })
    );

    return () => {
      dispatch(clearAppliedFilter());
    };
  }, []);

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
    <View style={{ padding: 8, paddingTop: 0, height: '100%', zIndex: -1 }}>
      <LedgerActionHeader
        dateSelectionRange={dateSelectionRange}
        setDateSelectionRange={setDateSelectionRange}
      />
      <SummaryCardHeader
        heading={'Ledger'}
        // extraCard={
        //   <SummaryDetailCard
        //     toPay={ledgerSummaryData?.closingBalance ?? 0}
        //     totalCreditLimit={
        //       (ledgerSummaryData?.closingBalance ?? 0) +
        //       (ledgerSummaryData?.creditAmount ?? 0)
        //     }
        //   />
        // }
        cards={cards}
      />
      <LinearGradientCard
        cardStyle={{
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
          zIndex: -1,
        }}
      >
        <CustomHeader
          heading={{ text: 'Transactions' }}
          left={['heading']}
          right={['search', 'filter', 'pagination']}
          pagination={{
            startRecord: isZonoIndiaV1
              ? ledgerTransactionResponse?.data?.startRecord ?? 0
              : response?.data?.startRecord ?? 0,
            endRecord: isZonoIndiaV1
              ? ledgerTransactionResponse?.data?.endRecord ?? 0
              : response?.data?.endRecord ?? 0,
            totalRecords: isZonoIndiaV1
              ? ledgerTransactionResponse?.data?.totalCount ?? 0
              : response?.data?.totalPartyAccountBook ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              isZonoIndiaV1
                ? ledgerTransactionResponse?.data?.totalCount
                : response?.data?.totalPartyAccountBook / pageSize
            ),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.ledgerTransactionType],
          }}
          search={{
            renderSearchCard,
            searchData: searchResponse?.data?.partyAccountBook,
            showSearchCard: showSearchCard,
            handleKeyEnter: handleKeyEnter,
            isLoading: searchResponse?.isLoading,
            placeholderText: 'Search by Document Number',
            onCancelSearch: () => {
              setPageNo(1);
            },
          }}
        />
        <AppliedSmartFilterView />
        {/* <LinearGradientCard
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
                voucherTypes={
                  ledgerTransactionResponse?.data?.voucherTypes ?? []
                }
                summaryData={ledgerBalanceResponse?.data || summaryData}
                setSelectedFilter={setSelectedFilter}
                selectedFilter={selectedFilter}
              /> */}
        {customersResponse.isFetching ||
        ledgerTransactionResponse.isFetching ||
        response.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : !isEmpty(response.data?.partyAccountBook) ? (
          <LedgerList
            ledgers={
              response.data?.partyAccountBook ||
              ledgerTransactionResponse?.data?.records
            }
            isSales={isCfaOrPrincipalView}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            columnConfig={ledgerColumnConfig}
            handleNavigate={navigateToPaymentDetails}
          />
        ) : (
          <EmptyView
            image={SVGS.NoProducts}
            header={'No Transaction Found'}
            subHeader={''}
          />
        )}
        {/* </>
          )} */}
        {/* {selectedCustomer?.id && (
            <SearchCustomerModal
              openModal={openModal}
              onClose={() => setOpenModal(false)}
              initialSelectedCustomerId={selectedCustomer.id}
              customerList={customersResponse.data?.customers}
              onSelectCustomer={onSelectCustomer}
              searchKey={newSearchKey}
              setSearchKey={setNewSearchKey}
            />
          )} */}
        {/* </LinearGradientCard> */}
      </LinearGradientCard>
    </View>
  );
};
