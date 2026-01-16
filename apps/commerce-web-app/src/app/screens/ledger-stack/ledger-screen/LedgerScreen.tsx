import {
  checkRouteType,
  colors,
  LinearGradientCard,
  highlight,
  TableSkeleton,
  ThemeContext,
  EmptyViewNew,
  SHARED_PNGS,
  CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import React, {
  useState,
  useEffect,
  useContext,
  useMemo,
  useCallback,
} from 'react';
import { LedgerList } from '@zonofi/commerce-ledger-stack';
import { cloneDeep, isEmpty } from 'lodash';
import {
  getSelectedFilterIds,
  ListInputItemOptions,
  CustomerRecordsEntity,
  dispatch,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  updateListLength,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useGetCustomerLedgerMutation,
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetLedgerTransactionsQuery,
  getSelectedPrincipalAccount,
  getConfigByTableKey,
  getSearchKey,
  getAppliedFilters,
  clearAppliedFilter,
  getSelectedCustomerDetails,
  PartyAccountBook,
  useLazyGetConfigDetailsQuery,
  ConfigModule,
  CreditLimitStrategy,
  updateColumnToggleState,
  useGetLoggedInUserType,
  PrincipalLedgerResponse,
  useLazyGetLedgerTrailBalanceSummaryQuery,
  getLedgerCreditLimit,
  getLedgerLastUpdatedDate,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { View } from 'react-native';
import { SummaryCardHeader } from '@zonofi/commerce-common';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { LedgerSearchCard } from './LedgerSearchCard';
import { TouchableOpacity } from 'react-native';
import { LedgerDownloadAction } from './LedgerDownloadAction';
import _ from 'lodash';
import { ZoButton } from '@zonofi/zo-components';

const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

interface ListItem {
  id: string;
  name: string;
}

export const LedgerScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);

  const customerLedgerCreditLimit = useAppSelector(getLedgerCreditLimit);
  const customerLedgerLastUpdateDate = useAppSelector(getLedgerLastUpdatedDate);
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
  const [fetchDivisions, divisionsResponse] = useGetCustomerLedgerMutation();
  const [fetchSearch, searchResponse] = useGetCustomerLedgerMutation();
  const [fetchLedgerSummaryAPI, fetchLedgerSummaryAPIResponse] =
    useLazyGetLedgerTrailBalanceSummaryQuery();
  const [summaryData, setSummaryData] = useState<PrincipalLedgerResponse>();
  const [toPaymentDetails, setToPaymentDetails] = useState(false);
  const [selectedFilter, setSelectedFilter] = React.useState<
    Map<string, string>
  >(new Map());
  const [divisions, setDivisions] = useState<ListItem[]>([]);
  const [selectedDivisionId, setSelectedDivisionId] = useState<string>('all');
  const [selectedDivisionName, setSelectedDivisionName] = useState<string>();
  const [filteredLedgerData, setFilteredLedgerData] = useState([]);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  // const [fetchLedgerBalance, ledgerBalanceResponse] =
  //   useLazyGetPrincipalLedgerBalanceQuery();

  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [openModal, setOpenModal] = useState(false);
  const [pageSize, setPageSize] = useState(location.state?.pageSize ?? 20);
  const [pageNo, setPageNo] = useState(location.state?.pageNo ?? 1);
  const [sortBy, setSortBy] = useState('date');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [openCalender, setOpenCalender] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [getConfigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();
  const [selected, setSelected] = useState('');

  const [dateSelectionRange, setDateSelectionRange] = useState(
    location.state?.dateSelectionRange ?? defaultDateRange
  );
  const loggedInUserType = useGetLoggedInUserType();
  const [selectedTab, setSelectedTab] = useState(0);
  const startDate = moment(
    new Date(
      moment(customerLedgerLastUpdateDate || new Date())
        .subtract(30, 'days')
        .format('YYYY-MM-DD')
    ).toString()
  ).format('YYYY-MM-DD');
  const endDate = moment(
    new Date(
      moment(customerLedgerLastUpdateDate || new Date()).format('YYYY-MM-DD')
    ).toString()
  ).format('YYYY-MM-DD');

  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const columnKey = selectedTab === 1 ? 'ledgerOutstanding' : 'ledger';
  const ledgerColumnConfig = useAppSelector(getConfigByTableKey(columnKey));
  const showCreditLimit =
    configDetailsRes?.data?.config?.displayCreditLimitStrategy ===
    CreditLimitStrategy.DIVISON_CREDIT_LIMIT;

  const getOutstandingList = (list: PartyAccountBook[]) =>
    list?.filter((x) => x?.balance !== 0 && x.transactionType !== 'PYMNT');

  const outstandingData = getOutstandingList(response.data?.partyAccountBook);

  const tabs = ['All', `Outstanding (${outstandingData?.length ?? 0})`];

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

  useEffect(() => {
    getConfigDetails({
      workspaceId:
        loggedInUserType === 'distributor'
          ? principalWorkspaceDetails.sellerId
          : workspaceId,
      module: ConfigModule.CREDIT_LIMIT,
      rollback: false,
    });
  }, []);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  // const summaryData = useMemo(
  //   () => ledgerBalanceResponse?.data || summaryData,
  //   [ledgerBalanceResponse, summaryData]
  // );

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const commonPayload = useMemo(() => {
    const formattedStartDate = !_.isEmpty(selectedDateFilters)
      ? moment(dateSelectionRange.startDate).format('YYYY-MM-DD')
      : startDate;
    const formattedEndDate = !_.isEmpty(selectedDateFilters)
      ? moment(dateSelectionRange.endDate).format('YYYY-MM-DD')
      : endDate;
    const inviteId =
      params.id ||
      selectedCustomerDetails.id ||
      principalWorkspaceDetails?.inviteId;
    const sellerWorkspaceId = workspaceId;
    const getFilters = (additional: any) =>
      getSelectedIds(ListInputItemOptions.ledgerTransactionType)?.length > 0
        ? JSON.stringify({
            erpTransactionType: getSelectedIds(
              ListInputItemOptions.ledgerTransactionType
            ),
          })
        : additional;

    return {
      sellerWorkspaceId,
      inviteId,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
      filter:
        selectedTab == 0
          ? getFilters('')
          : getFilters(
              JSON.stringify({ transactionType: ['INV', 'CN', 'DN'] })
            ),
    };
  }, [
    params,
    principalWorkspaceDetails,
    selectedCustomerDetails,
    selectedTab,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  useEffect(() => {
    const ledgerListData =
      selectedTab === 1
        ? getOutstandingList(response.data?.partyAccountBook)
        : response.data?.partyAccountBook;

    const sortedData = [
      ...((ledgerListData || ledgerTransactionResponse?.data?.records) ?? []),
    ];
    const sortFunctions = {
      date: (a, b) =>
        new Date(b?.transactionDate)?.getTime() -
        new Date(a?.transactionDate)?.getTime(),
      credited: (a, b) => b?.creditAmount - a?.creditAmount,
      debited: (a, b) => b?.debitAmount - a?.debitAmount,
      balance: (a, b) => b?.balance - a?.balance,
    };
    if (sortBy) {
      sortedData.sort(sortFunctions[sortBy]);
      if (sortDirection === 'DESC') {
        sortedData.reverse();
      }
    }
    setFilteredLedgerData(sortedData);
  }, [sortBy, sortDirection]);

  const additionalColumns = Object.keys(ledgerColumnConfig)
    .filter((key) => ledgerColumnConfig[key].isAdditional)
    .map((filteredKey) => ({
      ...ledgerColumnConfig[filteredKey],
      key: filteredKey,
    }));

  useEffect(() => {
    const ledgerListData =
      selectedTab === 1
        ? getOutstandingList(response.data?.partyAccountBook)
        : response.data?.partyAccountBook;

    if (
      (response?.data && response?.isSuccess) ||
      ledgerTransactionResponse?.data?.records
    ) {
      setFilteredLedgerData(
        ledgerListData || ledgerTransactionResponse?.data?.records
      );
    }
  }, [response || ledgerTransactionResponse]);

  const ledgerDownLoadOptions = useMemo(
    () => ({
      ...commonPayload,
      searchKey,
      pageNo,
      pageSize,
    }),
    [commonPayload, searchKey, pageNo, pageSize]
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

  const onSelectCustomer = (id: string) => {
    setSelectedCustomer(
      customersResponse.data?.customers?.find((x) => x.id === id)
    );
    setOpenModal(false);
  };

  const isZonoIndiaV1 = false;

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
    // Rename to "Closing Balance" with DR/CR prefix (DR for positive, CR for negative)
    const closingBalanceValue = summaryData?.closingBalance ?? 0;
    return {
      heading: 'Closing Balance',
      value: closingBalanceValue, // Pass signed value to let SummaryCard handle DR/CR prefix
      color: theme.text.primary,
      isButton: true,
      buttonAction: () => {
        dispatch(clearAppliedFilter());
        setSelectedTab(1);
      },
    };
  }, [summaryData, isCfaOrPrincipalView]);

  let cards = [
    {
      heading: 'Opening Balance',
      value: summaryData?.openingBalance ?? 0,
      color: theme.text.primary,
      isButton: false,
    },
    firstCardConfig,
  ];

  if (
    showCreditLimit &&
    selectedDivisionId !== '' &&
    selectedDivisionId !== 'all'
  ) {
    cards = [
      {
        heading: 'Credit Limit',
        value: summaryData?.creditLimit ?? 0,
        color: theme.text.primary,
        isButton: false,
        buttonAction: () => {},
      },
      ...cards,
    ];
  } else if (showCreditLimit === false) {
    cards = [
      {
        heading: 'Credit Limit',
        value: summaryData?.creditLimit ?? 0,
        color: theme.text.primary,
        isButton: false,
        buttonAction: () => {},
      },
      ...cards,
    ];
  }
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

  useEffect(() => {
    if (Object.keys(appliedFilters)?.length > 0) {
      Object.keys(appliedFilters?.listInputItem ?? [])?.map((key) => {
        if (
          appliedFilters?.listInputItem[key]?.every(
            (x) => x?.selected === false
          )
        ) {
          setSelected('');
        }
      });
    }
  }, [appliedFilters]);

  useEffect(() => {
    if (showCreditLimit) {
      const payloadData = {
        ...commonPayload,
        startDate: moment(
          new Date(moment().subtract(365, 'days').format('YYYY-MM-DD'))
        ).format('YYYY-MM-DD'),
        endDate: moment(new Date(moment().format('YYYY-MM-DD'))).format(
          'YYYY-MM-DD'
        ),
        searchKey: '',
        sortDirection: sortDirection,
      };
      fetchDivisions(payloadData);
    }
  }, [Object.keys(appliedFilters)?.length && appliedFilters, showCreditLimit]);

  const getLedgerData = (eventType: string) => {
    const payload = {
      ...commonPayload,
      pageSize,
      pageNo: searchKey ? 1 : pageNo,
      searchKey,
      sortDirection: sortDirection,
    };

    const payloadData =
      showCreditLimit && selectedDivisionId !== 'all'
        ? {
            ...payload,
            divisionId: selectedDivisionId ?? '',
          }
        : payload;

    const fetchFunc =
      searchKey && eventType !== 'keyEnter' ? fetchSearch : fetch;

    fetchFunc(payloadData);
    fetchLedgerSummaryAPI({
      ...commonPayload,
    });
  };

  useEffect(() => {
    if (divisionsResponse?.data && divisionsResponse?.isSuccess) {
      const data =
        divisionsResponse?.data?.divisionData?.map((x) => ({
          id: x?.divisionId,
          name: x?.divisionName,
        })) ?? [];

      if (data?.length > 0) {
        data?.unshift({ id: 'all', name: 'All Divisions' });
      }
      setDivisions(data);
    }
  }, [divisionsResponse]);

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
    pageNo,
    principalWorkspaceDetails.sellerId,
    selectedFilter,
    pageSize,
    Object.keys(appliedFilters)?.length && appliedFilters,
    searchKey,
    selectedDivisionId,
    selectedTab,
  ]);

  useEffect(() => {
    setSortDirection('DESC');
    (selected !== 'Credited' || selectedTab === 1) &&
      dispatch(clearAppliedFilter());
    let heading =
      summaryData?.outStandingBalance || summaryData?.outStandingBalance > 0
        ? 'To Receive'
        : 'To Pay';
    (selected !== 'Credited' || selectedTab === 1) &&
      (selected !== heading || selectedTab === 0) &&
      setSelected('');
  }, [selectedTab]);

  useEffect(() => {
    if (isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  useEffect(() => {
    if (fetchLedgerSummaryAPIResponse?.isSuccess) {
      // Keep original opening balance value - prefix logic in SummaryCard will handle the transformation
      // API returns Credits - Debits, but we display as Debits - Credits with inverted prefix logic
      const apiOpeningBalance =
        fetchLedgerSummaryAPIResponse?.data?.openingBalance ?? 0;
      setSummaryData({
        creditLimit: customerLedgerCreditLimit,
        openingBalance: apiOpeningBalance, // Keep original value, prefix will be inverted in SummaryCard
        closingBalance: fetchLedgerSummaryAPIResponse?.data?.closingBalance,
        outStandingBalance: fetchLedgerSummaryAPIResponse?.data?.netBalance,
      });
    }
  }, [fetchLedgerSummaryAPIResponse, customerLedgerCreditLimit]);

  const getModifiedConfig = (ledgerColumnConfig) => {
    const newLedgerConfig = cloneDeep(ledgerColumnConfig);
    newLedgerConfig.credited.headerExtra.details = isCfaOrPrincipalView
      ? 'Credited amount: Payment & Credit Note Transaction'
      : 'Credited amount: Invoice & Debit Note Transaction';
    if (selectedTab == 0) {
      newLedgerConfig.debited.headerExtra.details = isCfaOrPrincipalView
        ? 'Debited amount: Invoice & Debit Note Transaction'
        : 'Debited amount: Payment & Credit Note Transaction';
    }
    return newLedgerConfig;
  };

  const navLedger = useCallback(() => {
    navigate(CFA_COMMERCE_APP_ROUTES.LEDGERS_CUSTOMERS_LIST);
  }, []);

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <SummaryCardHeader
        heading={'Ledger'}
        description={selectedCustomerDetails?.name || ''}
        cards={cards}
        setSelected={setSelected}
        selected={selected}
        onClose={navLedger}
      />

      <LinearGradientCard
        cardStyle={{
          borderRadius: 8,
          flex: 1,
          zIndex: -1,
        }}
      >
        <>
          <View style={{ paddingHorizontal: 20 }}>
            <CustomHeader
              heading={{ text: '' }}
              left={showCreditLimit ? [`allDivisions`, 'tabs'] : ['tabs']}
              right={
                selectedTab === 1
                  ? ['search', 'filter', 'calendar', 'other', 'pagination']
                  : [
                      'search',
                      'filter',
                      'columns',
                      'calendar',
                      'other',
                      'pagination',
                    ]
              }
              pagination={{
                startRecord: isZonoIndiaV1
                  ? (ledgerTransactionResponse?.data?.startRecord ?? 0)
                  : (response?.data?.startRecord ?? 0),
                endRecord: isZonoIndiaV1
                  ? (ledgerTransactionResponse?.data?.endRecord ?? 0)
                  : (response?.data?.endRecord ?? 0),
                totalRecords: isZonoIndiaV1
                  ? (ledgerTransactionResponse?.data?.totalCount ?? 0)
                  : (response?.data?.totalPartyAccountBook ?? 0),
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
              tabs={{
                setSelectedTab: setSelectedTab,
                selectedTab: selectedTab,
                tabContent: tabs,
                selectedDropDown: selectedDivisionName
                  ? selectedDivisionName
                  : 'All Divisions',
                dropDownTabs: [
                  selectedDivisionName ? selectedDivisionName : 'All Divisions',
                ],
              }}
              listItemsDropDownData={{
                selectedId: selectedDivisionId,
                setSelectedId: (id: string) => {
                  setSelectedDivisionId(id);
                  setSelectedDivisionName(
                    divisions?.find((x) => x?.id === id).name
                  );
                },
                listItems: divisions,
              }}
              filter={{
                listInputItemOptions: [
                  selectedTab === 0
                    ? ListInputItemOptions.ledgerTransactionType
                    : ListInputItemOptions.outstandingTransactionType,
                ],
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
              calendar={{
                dateSelectionRange: dateSelectionRange,
                setDateSelectionRange: setDateSelectionRange,
                open: openCalender,
                setOpen: setOpenCalender,
              }}
              extraJSXElements={[
                <TouchableOpacity
                  style={{ justifyContent: 'center' }}
                  disabled={isEmpty(response.data?.partyAccountBook)}
                >
                  <LedgerDownloadAction
                    downLoadOptions={ledgerDownLoadOptions}
                    companyName={selectedCustomerDetails?.name}
                    dateSelectionRange={dateSelectionRange}
                    isDisabled={isEmpty(response.data?.partyAccountBook)}
                  />
                </TouchableOpacity>,
              ]}
              columnsFilter={{
                columns: additionalColumns,
                setColumns: (val) => {
                  dispatch(
                    updateColumnToggleState({
                      key: columnKey,
                      toggleColumn: val.key,
                    })
                  );
                },
              }}
            />
          </View>
          <AppliedSmartFilterView />
          {customersResponse.isFetching ||
          ledgerTransactionResponse.isFetching ||
          response?.isUninitialized ||
          response.isLoading ? (
            <div style={{ display: 'flex', flex: 1 }}>
              <TableSkeleton columnCount={5} />
            </div>
          ) : !isEmpty(filteredLedgerData) ? (
            <LedgerList
              ledgers={filteredLedgerData}
              isSales={isCfaOrPrincipalView}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSelectedId={setSelectedId}
              setSortDirection={setSortDirection}
              columnConfig={getModifiedConfig(ledgerColumnConfig)}
              handleNavigate={(id) => {
                setToPaymentDetails(true);
                navigateToPaymentDetails(id);
              }}
            />
          ) : searchKey ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any ledgers matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : !isEmpty(
              Object.entries(appliedFilters).filter(
                ([key]) => key !== 'sortField'
              )
            ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant ledgers.'}
              button={
                <ZoButton
                  onClick={() => {
                    dispatch(clearAppliedFilter());
                  }}
                  label={'Clear Filter'}
                  className="clear-filter-btn primary-font-semibold"
                />
              }
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoLedgersImage}
              heading={'No Ledger Records Available'}
              text={
                'No ledger records to show. Once transactions are linked, this section will reflect balances and running statements.'
              }
              textContainerStyles={{
                width: '630px',
              }}
            />
          )}
        </>
      </LinearGradientCard>
    </View>
  );
};
