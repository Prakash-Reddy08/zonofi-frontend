import {
  checkRouteType,
  colors,
  ComingSoon,
  getConfigValue,
  getFormattedAmount,
  getSelectedFilterIds,
  highlight,
  LinearGradientCard,
  ListInputItemOptions,
  LoadingSpinner,
  TableSkeleton,
  ThemeContext,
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
  getSelectedPrincipalAccount,
  getConfigByTableKey,
  getSearchKey,
  addListInputItems,
  getAppliedFilters,
  clearAppliedFilter,
  getSelectedCustomerDetails,
  PartyAccountBook,
  useLazyGetConfigDetailsQuery,
  ConfigModule,
  CreditLimitStrategy,
  updateColumnToggleState,
  updateListSearchInputItem,
  updateAppliedFilters,
  updateListInputItem,
  updateCalendarInputItem,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { Text, View } from 'react-native';
import { SummaryCardHeader } from '@zonofi/commerce-masters-stack';
import { SummaryDetailCard } from './ledgerSummaryDetailCard';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import { LedgerActionHeader } from './LedgerActionHeader';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { LedgerSearchCard } from './LedgerSearchCard';
import { TouchableOpacity } from 'react-native';
import { LedgerDownloadAction } from './LedgerDownloadAction';
import _ from 'lodash';
import { PaymentsHelpSection } from 'libs/seller/components/src/lib/DayBook/PaymentHelpSection/PaymentsHelpSection';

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
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [summaryData, setSummaryData] = useState<PrincipalLedgerResponse>();
  const [toPaymentDetails, setToPaymentDetails] = useState(false);
  const [selectedFilter, setSelectedFilter] = React.useState<
    Map<string, string>
  >(new Map());
  const [divisions, setDivisions] = useState<ListItem[]>([]);
  const [selectedDivisionIds, setSelectedDivisionIds] = useState<string[]>([
    'all',
  ]);
  const [selectedDivisionName, setSelectedDivisionName] = useState<string>();
  const [filteredLedgerData, setFilteredLedgerData] = useState([]);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchLedgerBalance, ledgerBalanceResponse] =
    useLazyGetPrincipalLedgerBalanceQuery();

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
    new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')).toString()
  ).format('YYYY-MM-DD');
  const endDate = moment(
    new Date(moment().format('YYYY-MM-DD')).toString()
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
        divisions,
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

  const ledgerSummaryData = useMemo(
    () => ledgerBalanceResponse?.data || summaryData,
    [ledgerBalanceResponse, summaryData]
  );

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
    const sellerWorkspaceId = principalWorkspaceDetails?.sellerId;
    const getFilters = (additional: any) =>
      getSelectedIds(ListInputItemOptions.ledgerTransactionType).length > 0
        ? JSON.stringify({
            transactionType: getSelectedIds(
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
    

    const getKey = (sortKey: string) => {
      switch (sortKey) {
        case 'date':
          return 'transactionDate'
        case 'credited':
          return 'creditAmount'
        case 'debited':
          return 'balance'
        case 'documentNumber':
          return 'docNumber'
        case 'division':
          return 'divisionName'
         case 'documentType':
          return 'transactionType'
         case 'referenceNumber':
          return 'chequeNumber'
         case 'clearingDate':
          return 'clearingDate'
         case 'clearingDoc':
          return 'clearingDocNum'
         case 'invoiceReference':
           return 'invoiceRefNum'
        default:
          return ''
      }
    }


    const sortFunctions = {
      date: (a, b) =>
        new Date(b?.transactionDate)?.getTime() -
        new Date(a?.transactionDate)?.getTime(),
      credited: (a, b) => b?.creditAmount - a?.creditAmount,
      debited: (a, b) => b?.debitAmount - a?.debitAmount,
      balance: (a, b) => b?.balance - a?.balance,
      documentNumber: (a, b) =>
        a?.docNumber?.localeCompare(b?.docNumber, undefined, { numeric: true }),
      division: (a, b) =>
        b?.divisionName?.localeCompare(a?.divisionName, undefined, {
          numeric: false,
        }),
      documentType: (a, b) =>
        b?.transactionType?.localeCompare(a?.transactionType, undefined, {
          numeric: false,
        }),
      referenceNumber: (a, b) =>
        b?.chequeNumber?.localeCompare(a?.chequeNumber, undefined, {
          numeric: true,
        }),
      clearingDate: (a, b) =>
        new Date(b?.clearingDate)?.getTime() -
        new Date(a?.clearingDate)?.getTime(),
      clearingDoc: (a, b) =>
        b?.clearingDocNum?.localeCompare(a?.clearingDocNum, undefined, {
          numeric: true,
        }),
      invoiceReference: (a, b) =>
        b?.invoiceRefNum?.localeCompare(a?.invoiceRefNum, undefined, {
          numeric: true,
        }),
    };
    if (sortBy) {
      const sortedList = sortedData?.map((x) => x[getKey(sortBy)])
      const allValuesSame = (arr) => sortedList.every(v => v === arr[0]);
      console.log('allValuesSame', allValuesSame(sortedList), sortedList )
      if (!allValuesSame(sortedList)){
        sortedData.sort(sortFunctions[sortBy]);
        if (sortDirection === 'DESC') {
          sortedData.reverse();
        }
      }
    }
    setFilteredLedgerData(sortedData);
  }, [
    sortBy,
    sortDirection,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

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

  const connectedPOD = useGetConnectedPOD();

  const isZonoIndiaV1 = useMemo(
    () => connectedPOD.pod === 'zono-india',
    [connectedPOD]
  );

  useEffect(() => {
    if (!_.isEmpty(location.state?.dateSelectionRange)) {
      setTimeout(() => {
        dispatch(
          updateCalendarInputItem({
            key: `${moment(
              location.state?.dateSelectionRange?.startDate
            ).format('DD MMMM YYYY')} - ${moment(
              location.state?.dateSelectionRange?.endDate
            ).format('DD MMMM YYYY')}`,
            value: 'Applied Date',
          })
        );
        dispatch(updateAppliedFilters());
      }, 1000);
    }
  }, []);

  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';

  const fetchV1Ledger = () => {
    fetchLedgerTransaction({
      workspaceId: workspaceId,
      params: {
        partyWorkspaceId: selectedPrincipal.id,
        fromDate: getCurrentFinancialYearDates('DD/MM/YYYY').thisFiscalStart,
        toDate: getCurrentFinancialYearDates('DD/MM/YYYY').thisFiscalEnd,
        paginate: true,
        pageNo: pageNo,
        ...(selectedTab === 1 ? { isOutstanding: true } : {}),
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

  const loggedInUser = useGetLoggedInUserType();
  const firstCardConfig = useMemo(() => {
    let heading =
      ledgerSummaryData?.outStandingBalance ||
      summaryData?.outStandingBalance > 0
        ? 'To Receive'
        : 'To Pay';
    if (loggedInUser === 'distributor') {
      heading =
        ledgerSummaryData?.outStandingBalance ||
        summaryData?.outStandingBalance > 0
          ? 'To Pay'
          : 'To Receive';
    }
    let color =
      heading === 'To Receive'
        ? colors.middleGreen.color
        : theme.orderStatusTags.cancelled.text;
    if (loggedInUser === 'distributor') {
      color =
        heading !== 'To Receive'
          ? colors.middleGreen.color
          : theme.orderStatusTags.cancelled.text;
    }
    return {
      heading,
      value: Math.abs(ledgerSummaryData?.outStandingBalance ?? 0),
      color,
      isButton: true,
      buttonAction: () => {
        dispatch(clearAppliedFilter());
        setSelectedTab(1);
      },
    };
  }, [ledgerSummaryData, isCfaOrPrincipalView, theme]);

  let cards = [
    {
      heading: 'Opening Balance',
      value: ledgerSummaryData?.openingBalance ?? 0,
      color: theme.text.primary,
      isButton: false,
    },
    {
      heading: 'Credited',
      value: ledgerSummaryData?.creditAmount ?? 0,
      color: colors.mariGold.color,
      isButton: true,
      buttonAction: () => {
        setSelectedTab(0);
        dispatch(
          updateListInputItem({
            value: [
              {
                id: 'PYMNT',
                value: 'Payment Transaction',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
            ],
            key: ListInputItemOptions.ledgerTransactionType,
          })
        );
        dispatch(updateAppliedFilters());
      },
    },
    {
      heading: 'Debited',
      value: ledgerSummaryData?.debitAmount ?? 0,
      color: colors.middleGreen.color,
      isButton: true,
      buttonAction: () => {
        dispatch(
          updateListInputItem({
            value: [
              {
                id: 'CN',
                value: 'Credit Note',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
              {
                id: 'DN',
                value: 'Debit Note',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
              {
                id: 'INV',
                value: 'Purchase Invoice',
                selected: true,
                icon: '',
                parentId: '',
                eitherOr: false,
              },
            ],
            key: ListInputItemOptions.ledgerTransactionType,
          })
        );

        dispatch(updateAppliedFilters());
      },
    },
    firstCardConfig,
  ];

  if (showCreditLimit && !selectedDivisionIds?.includes('all')) {
    cards = [
      {
        heading: 'Credit Limit',
        value: ledgerSummaryData?.creditLimit ?? 0,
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
        value: ledgerSummaryData?.creditLimit ?? 0,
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
          appliedFilters?.listInputItem[key].every((x) => x?.selected === false)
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
      ...(selectedTab === 1 ? { isOutstanding: true } : {}),
    };
    const summaryPayload = {
      ...commonPayload,
      includeOpeningBalance: true,
    };

    let payloadData =
      showCreditLimit && !selectedDivisionIds?.includes('all')
        ? {
            ...payload,
            divisionIds: selectedDivisionIds ?? [],
          }
        : payload;
    let payloadSummaryData =
      showCreditLimit && !selectedDivisionIds?.includes('all')
        ? {
            ...summaryPayload,
            divisionIds: selectedDivisionIds ?? [],
          }
        : summaryPayload;

    if (isZonoIndiaV1) {
      fetchLedgerBalance({
        workspaceId: workspaceId,
        params: {
          partyWorkspaceId: selectedPrincipal?.id,
          fromDate: getCurrentFinancialYearDates('DD/MM/YYYY')?.thisFiscalStart,
          toDate: getCurrentFinancialYearDates('DD/MM/YYYY')?.thisFiscalEnd,
        },
      });
      fetchV1Ledger();
    } else {
      const fetchFunc =
        searchKey && eventType !== 'keyEnter' ? fetchSearch : fetch;
      fetchFunc(payloadData);
      fetchSummary(payloadSummaryData);
    }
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
    dateSelectionRange,
    Object.keys(appliedFilters)?.length && appliedFilters,
    searchKey,
    selectedDivisionIds,
    selectedTab,
  ]);

  useEffect(() => {
    setSortDirection('DESC');
    (selected !== 'Credited' || selectedTab === 1) &&
      dispatch(clearAppliedFilter());
    // console.log('selected', selected)
    let heading =
      ledgerSummaryData?.outStandingBalance ||
      summaryData?.outStandingBalance > 0
        ? 'To Receive'
        : 'To Pay';
    if (loggedInUser === 'distributor') {
      heading =
        ledgerSummaryData?.outStandingBalance ||
        summaryData?.outStandingBalance > 0
          ? 'To Pay'
          : 'To Receive';
    }
    (selected !== 'Credited' || selectedTab === 1) &&
      (selected !== heading || selectedTab === 0) &&
      setSelected('');
  }, [selectedTab]);

  useEffect(() => {
    if (
      _.isEmpty(selectedDateFilters) &&
      _.isEmpty(location.state?.dateSelectionRange)
    ) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data) {
      const customer = summaryResponse?.data?.customers[0];
      setSummaryData({
        openingBalance: customer?.openingBalance,
        creditAmount: customer?.totalCredit,
        debitAmount: customer?.totalDebit,
        closingBalance: customer?.closingBalance,
        creditLimit: customer?.creditLimit,
        outStandingBalance: customer?.outStandingBalance,
      });
    }
  }, [summaryResponse]);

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

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%', zIndex: -1 }}>
      {isProdEnv ? (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginVertical: '3vh',
          }}
        >
          <Text
            style={{
              ...theme.fontConfig.bold,
              fontSize: 20,
              color: theme.text.primary,
              paddingLeft: 12,
            }}
          >
            Ledgers
          </Text>
        </View>
      ) : (
        <SummaryCardHeader
          heading={'Ledger'}
          cards={cards}
          setSelected={setSelected}
          selected={selected}
        />
      )}

      <LinearGradientCard
        cardStyle={{
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
          zIndex: -1,
        }}
      >
        {isProdEnv ? (
          <ComingSoon featureName="Ledger" />
        ) : (
          <>
            <View style={{ paddingHorizontal: 20, marginVertical: 6.8 }}>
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
                tabs={{
                  setSelectedTab: setSelectedTab,
                  selectedTab: selectedTab,
                  tabContent: tabs,
                  selectedDropDown: selectedDivisionName
                    ? selectedDivisionName
                    : 'All Divisions',
                  dropDownTabs: [
                    selectedDivisionName
                      ? selectedDivisionName
                      : 'All Divisions',
                  ],
                }}
                listItemsDropDownData={{
                  selectedIds: selectedDivisionIds,
                  setSelectedId: (id: string) => {
                    if (id === 'all') {
                      setSelectedDivisionIds(['all']);
                    } else {
                      if (selectedDivisionIds?.includes(id)) {
                        setSelectedDivisionIds(
                          selectedDivisionIds?.filter(
                            (x) => x !== id && x !== 'all'
                          )
                        );
                      } else {
                        setSelectedDivisionIds(
                          [...selectedDivisionIds, id]?.filter(
                            (x) => x !== 'all'
                          )
                        );
                      }
                    }

                    setSelectedDivisionName(
                      divisions?.find((x: { id: string }) => x?.id === id).name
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
                  placeholderText:
                    'Search by Document Number, Reference Number, Billing Doc No, Clearing Doc No',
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
                      companyName={
                        summaryResponse?.data?.customers?.[0]?.companyName
                      }
                      isDisabled={isEmpty(response.data?.partyAccountBook)}
                    />
                  </TouchableOpacity>,
                ]}
                columnsFilter={{
                  columns: additionalColumns,
                  setColumns: (val: { key: any }) => {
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
            response.isLoading ? (
              <View style={{ height: '72vh' }}>
                <TableSkeleton
                  // columnCount={Object?.keys(columnConfig)?.length}
                  columnCount={5}
                />
              </View>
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
            ) : (
              <EmptyView
                image={SVGS.NoProducts}
                header={'No Transaction Found'}
                subHeader={''}
                minHeight={'75vh'}
              />
            )}
          </>
        )}
      </LinearGradientCard>
    </View>
  );
};
