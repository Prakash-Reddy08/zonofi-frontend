import React, { useContext, useEffect, useState } from 'react';
import { Text, View, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  PaymentPaymentSummaryStatus,
  PaymentsList,
  PaymentSummaryCardGroup,
  PaymentsSearchCard,
} from '@zonofi/commerce-masters-stack';

import moment from 'moment-timezone';
import { useNavigate, useLocation } from 'react-router-dom';
import EStyleSheet from 'react-native-extended-stylesheet';

import {
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  ListInputItemOptions,
  TableSkeleton,
  getSelectedFilterIds,
  getSelectedFilterValues,
} from '@zonofi/shared';
import {
  UseTableConfigSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import {
  dispatch,
  getAppliedFilters,
  getSearchKey,
  PaymentInvoicesPayloadProps,
  updateSearchKey,
  useAppSelector,
  updateColumnToggleState,
  getPrincipalWorkspaceDetails,
  useGetCustomerPaymentsMutation,
  getWorkspaceId,
  PaymentList,
  useLazyGetPaymentDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import {
  CustomHeader,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

export const PaymentsScreen: React.FC = () => {
  const appliedFilters = useAppSelector(getAppliedFilters);
  const currentTheme = useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal.spaceName;
  const { theme } = currentTheme;
  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();
  const [searchPayments, searchPaymentsResponse] =
    useGetCustomerPaymentsMutation();
  const [enterPayments, enterPaymentsResponse] =
    useGetCustomerPaymentsMutation();

  const [fetchPaymentsSummaryData, paymentsSummaryDataResponse] =
    useLazyGetPaymentDetailsQuery();

  const [isSearchShow, setIsSearchShow] = useState(false);
  const [openCalender, setOpenCalender] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageSize, setPageSize] = useState(20);
  const [showSearchCard, setShowSearchCard] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  const defaultDateRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const loggedInUserType = useGetLoggedInUserType();
  const loginType =
    loggedInUserType === 'principal'
      ? 'principal'
      : loggedInUserType === 'cfa'
      ? 'cfa'
      : 'customer';

  useEffect(() => {
    if (paymentsResponse?.data && paymentsResponse?.isSuccess) {
      setStartRecord(paymentsResponse?.data?.startRecord);
      setEndRecord(paymentsResponse?.data?.endRecord);
      setTotalCount(paymentsResponse?.data?.total);
    }
  }, [paymentsResponse]);
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState('createdDate');
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);

  const [dateSelectionRange, setDateSelectionRange] = useState(
    location.state?.dateSelectionRange ?? defaultDateRange
  );
  const [sortDirection, setSortDirection] = useState('DESC');

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const getSelectedValues = (key) =>
    getSelectedFilterValues(appliedFilters, key);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const endDate = `${moment(
    new Date(moment().format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 23:59:59`;

  const startDate = `${moment(
    new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 00:00:00`;

  const columnConfig = UseTableConfigSelector('Payments');

  const renderSearchCard = (item: PaymentList, searchKey: string) => {
    return (
      <PaymentsSearchCard
        id={item?.id}
        date={item?.createdDate}
        paymentId={item?.paymentRefCode}
        status={item?.status}
        customerName={item?.customerName}
        amount={String(item?.amountPaid)}
        paymentType={item?.paymentType}
      />
    );
  };

  const inviteId = getSelectedIds(
    ListInputItemOptions.cfaPrincipalCustomers
  )[0];

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  useEffect(() => {
    if (enterPaymentsResponse?.data && enterPaymentsResponse?.isSuccess) {
      setIsSearchShow(true);
    }
  }, [enterPaymentsResponse]);

  const getPaymentsData = async (action: string) => {
    const status = getSelectedIds(ListInputItemOptions.paymentStatus)[0];
    const requestObject = {
      endDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.endDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 23:59:59`
        : endDate,
      startDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.startDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 00:00:00`
        : startDate,
      pageNo: pageNo,
      pageSize: pageSize,
      sellerWorkspaceId: selectedPrincipal.sellerId,
      ...(status ? { status } : []),
      ...(inviteId ? { inviteId } : []),
      includeSettlement: true,
    };
    if (action === 'fetch') {
      fetchPayments(requestObject);
      fetchPaymentsSummaryData(requestObject);
    } else if (action === 'search') {
      searchPayments({
        ...requestObject,
        searchKey: searchText,
      });
    } else if (action === 'keyEnter') {
      enterPayments({
        ...requestObject,
        searchKey: searchText,
      });
    }
  };

  useEffect(() => {
    getPaymentsData('fetch');
  }, [
    pageNo,
    sortBy,
    sortDirection,
    pageSize,
    selectedPrincipal.sellerId,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getPaymentsData('keyEnter');
  };

  useEffect(() => {
    if (searchText?.length > 2) {
      getPaymentsData('search');
    } else if (searchText?.length === 0) {
      getPaymentsData('fetch');
      setIsSearchShow(false);
    }
  }, [searchText]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const navigateDetailPage = (id: string) => {
    const path =
      loggedInUserType === 'distributor'
        ? CUSTOMER_COMMERCE_APP_ROUTES?.PAYMENTS_VIEW_DETAILS.method(
            id,
            selectedPrincipalName
          )
        : CFA_COMMERCE_ROUTES_VARIABLES.PAYMENT_VIEW_DETAILS(id);
    navigate(path, {
      state: {
        paymentId: id,
        pathName: location.pathname,
        pageSize,
        pageNo,
        dateSelectionRange,
      },
    });
  };

  const summaryData = [
    {
      id: PaymentPaymentSummaryStatus.Total_Succesfull_Payments,
      amount: String(
        paymentsSummaryDataResponse?.data?.successfulPaymentAmount ?? 0
      ),
    },
    {
      id: PaymentPaymentSummaryStatus.Total_Pending_Payments,
      amount: String(
        paymentsSummaryDataResponse?.data?.pendingPaymentAmount ?? 0
      ),
    },
    {
      id: PaymentPaymentSummaryStatus.Total_Failed_Payment,
      amount: String(
        paymentsSummaryDataResponse?.data?.failedPaymentAmount ?? 0
      ),
    },
  ];

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const listData =
    isSearchShow && enterPaymentsResponse?.isSuccess
      ? enterPaymentsResponse?.data?.payments
      : paymentsResponse?.data?.payments;

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <View
        style={[
          styles.summaryCard,
          {
            margin: 8,
          },
        ]}
      >
        <Text
          style={{
            fontSize: 20,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginLeft: 10,
          }}
        >
          Payments
        </Text>
        <PaymentSummaryCardGroup summaryData={summaryData} />
      </View>
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          height: '100%',
          marginHorizontal: 8,
          borderRadius: 4,
        }}
      >
        <View style={{ paddingHorizontal: 20, paddingVertical: 4 }}>
          <CustomHeader
            left={[]}
            right={[
              'search',
              'filter',
              'columns',
              'calendar',
              'other',
              'pagination',
            ]}
            filter={{
              listInputItemOptions: [ListInputItemOptions.paymentStatus],
              stringInputItemOptions: [],
            }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            search={{
              renderSearchCard: renderSearchCard,
              handleKeyEnter: handleKeyEnter,
              showSearchCard: showSearchCard,
              searchData: searchPaymentsResponse?.data?.payments ?? [],
              isLoading: searchPaymentsResponse?.isLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by customer name, Invoice Number',
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: `${loginType}Payments`,
                    toggleColumn: val.key,
                  })
                );
              },
            }}
          />
          <AppliedSmartFilterView />
        </View>

        <View
          style={{
            borderRadius: 4,
            zIndex: -2,
            height: '79%',
          }}
        >
          {enterPaymentsResponse?.isLoading || paymentsResponse?.isLoading ? (
            <View
              // @ts-ignore
              style={{ height: '72vh' }}
            >
              <TableSkeleton
                // columnCount={Object?.keys(columnConfig)?.length}
                columnCount={5}
              />
            </View>
          ) : paymentsResponse?.data?.payments?.length > 0 ? (
            <PaymentsList
              paymentsList={listData}
              columnConfig={columnConfig}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              handleNavigate={navigateDetailPage}
            />
          ) : (
            <EmptyView
              image={SVGS.NoSchemeIcon}
              header={'No Payments available.'}
              subHeader={''}
              minHeight={'75vh'}
            />
          )}
        </View>
      </LinearGradient>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '62rem',
  },
  summaryCard: {
    flexDirection: 'row',
    wdth: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
  },
});

export default PaymentsScreen;
