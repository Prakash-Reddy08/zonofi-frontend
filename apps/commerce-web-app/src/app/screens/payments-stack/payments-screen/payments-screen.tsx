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
import { useNavigate } from 'react-router-dom';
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

  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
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
    //
  };

  const summaryData = [
    {
      id: PaymentPaymentSummaryStatus.Total_Succesfull_Payments,
      amount:
        String(paymentsSummaryDataResponse?.data?.successfulPaymentAmount) ??
        '0',
    },
    {
      id: PaymentPaymentSummaryStatus.Total_Pending_Payments,
      amount:
        String(paymentsSummaryDataResponse?.data?.pendingPaymentAmount) ?? '0',
    },
    {
      id: PaymentPaymentSummaryStatus.Total_Failed_Payment,
      amount:
        String(paymentsSummaryDataResponse?.data?.failedPaymentAmount) ?? '0',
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
              listInputItemOptions: [],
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
            <View style={{ height: '72vh' }}>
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
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ce4837',
    bottom: 22,
    left: 24,
    borderRadius: 4,
    width: '452rem',
    height: '79rem',
    position: 'absolute',
  },
  textView: {
    flexBasis: '65%',
  },
  title: {
    marginLeft: 10,
    marginTop: 12,
    color: 'white',
    fontSize: 12,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  message: {
    fontSize: 14,
    marginTop: 5,
    color: 'white',
    marginLeft: 10,
    marginBottom: 11,
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '500',
    }),
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: 14,
    justifyContent: 'center',
    flexBasis: '20%',
  },
  dismissText: {
    color: 'white',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  modalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#24252ee3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    width: '412px',
    margin: 'auto',
    borderRadius: 12,
    backgroundColor: '#21222b',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  loginButton: {
    width: '280rem',
    height: '56rem',
    borderRadius: '6rem',
    border: 'none',
    marginHorizontal: '15rem',
    marginVertical: '25rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '62rem',
  },
  modalUploadHistory: {
    width: '80%',
    height: '90%',
    borderRadius: 12,
    backgroundColor: '#21222b',
  },
  invoiceHeader: {
    height: '8.75%',
    flexDirection: 'row',
  },
  summaryCard: {
    flexDirection: 'row',
    wdth: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
  },
  invoiceTable: {
    height: '100%',
    overflow: 'hidden',
    borderRadius: 4,
    zIndex: -3,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
});

export default PaymentsScreen;
