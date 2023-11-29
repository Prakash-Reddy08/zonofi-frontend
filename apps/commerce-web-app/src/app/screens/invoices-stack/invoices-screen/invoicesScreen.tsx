import React, { useContext, useEffect, useState } from 'react';
import { Text, View, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  InvoicesList,
  InvoiceSummaryCardGroup,
  InvoicesSearchCard,
  InvoiceSummaryCardType,
  InvoicePaymentSummaryStatus,
} from '@zonofi/commerce-masters-stack';

import moment from 'moment-timezone';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import EStyleSheet from 'react-native-extended-stylesheet';

import {
  Button,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  LoadingSpinner,
  TableSkeleton,
} from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getSearchKey,
  Invoice,
  ListInputItemOptions,
  PaymentInvoicesPayloadProps,
  updateSearchKey,
  useAppSelector,
  useLazyGetDaybookSummaryQuery,
  useLazyGetInvoiceListQuery,
  useDownloadOrderInvoiceMutation,
  updateColumnToggleState,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, AlertMessage } from '@zonofi/shared';
import {
  CustomHeader,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import { CustomFooter, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';

interface searchInvoice {
  workspaceId: string;
  searchKey: string;
  inviteId?: string;
}

export const InvoicesScreen: React.FC = () => {
  const [getPaymentInvoiceRecords, invoicesResponse] =
    useLazyGetInvoiceListQuery();
  const [getPaymentInvoicesSearchList, searchResponse] =
    useLazyGetInvoiceListQuery();
  const [getPaymentInvoicesSearchEnterList, searchEnterResponse] =
    useLazyGetInvoiceListQuery();
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
  const [summaryCardGroupData, setSummaryCardGroupData] =
    useState<InvoiceSummaryCardType>();
  const [paymentAggregationGroupLoading, setPaymentAggregationGroupLoading] =
    useState({
      loading: false,
      error: '',
    });
  const [getPaymentAggregationResults] = useLazyGetDaybookSummaryQuery();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const currentTheme = useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal.spaceName;
  const { theme } = currentTheme;

  const loggedInUserType = useGetLoggedInUserType();

  useEffect(() => {
    if (invoicesResponse?.isSuccess && invoicesResponse?.data) {
      setStartRecord(invoicesResponse?.data?.startRecord);
      setEndRecord(invoicesResponse?.data?.endRecord);
      setTotalCount(invoicesResponse?.data?.totalInvoices);
    }
  }, [invoicesResponse]);
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState('invoiceDate');
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);
  const [downloadInvoice] = useDownloadOrderInvoiceMutation();

  const [loaders, setLoaders] = useState({
    pdf: false,
    message: false,
    id: '',
  });

  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [sortDirection, setSortDirection] = useState('DESC');
  const [selectedInvoiceIds, setSelectedInvoiceIds] = useState<
    { id: any; docNumber: any }[]
  >([]);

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

  const columnConfig = useAppSelector(getConfigByTableKey('invoices'));

  const renderSearchCard = (item: Invoice, searchKey: string) => {
    return (
      <InvoicesSearchCard
        InvoiceDate={item?.invoiceDate}
        docNumber={item?.docNumber}
        customerName={item?.customerName}
        dueOn={''}
        dueDate={item?.dueDate}
        invoiceAmount={item?.invoiceAmount}
      />
    );
  };

  const fetchInvoices = () => {
    let requestObject: PaymentInvoicesPayloadProps = {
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
      pageSize,
      sortBy: sortBy,
      sortDirection: sortDirection,
      workspaceId: selectedPrincipal.sellerId,
    };
    const invoiceStatus =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.invoiceStatus]?.filter(
        (x) => x.selected
      )[0]?.id;

    if (loggedInUserType === 'distributor') {
      requestObject.inviteId = selectedPrincipal.inviteId;
    }

    if (invoiceStatus?.length > 0) {
      requestObject = {
        invoiceStatus,
        ...requestObject,
      };
    }

    getPaymentInvoiceRecords(requestObject);
  };
  
  useEffect(() => {
    setPageNo(1)
  },[Object.keys(appliedFilters)?.length && appliedFilters])

  useEffect(() => {
    fetchInvoices();
  }, [
    pageNo,
    sortBy,
    sortDirection,
    pageSize,
    selectedPrincipal.sellerId,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  const getPaymentAggregationResultsFromServer = async () => {
    const response = await getPaymentAggregationResults({
      daybookSummaryRequest: {
        endDate: `${moment(dateSelectionRange.endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 23:59:59`,
        startDate: `${moment(dateSelectionRange.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 00:00:00`,
      },
      workspaceId: selectedPrincipal.sellerId,
    });
    if (response) {
      if (response.isSuccess) {
        if (response.data) {
          setSummaryCardGroupData({
            summaryCard: [
              {
                id: InvoicePaymentSummaryStatus.All_Payments,
                amount: response.data.total?.toString(),
              },
              {
                id: InvoicePaymentSummaryStatus.Paid,
                amount: response.data.paid.toString(),
              },
              {
                id: InvoicePaymentSummaryStatus.UnPaid,
                amount: response.data.unpaid.toString(),
              },
              {
                id: InvoicePaymentSummaryStatus.OverDue,
                amount: response.data.overdue.toString(),
              },
            ],
          });
          setPaymentAggregationGroupLoading({
            error: '',
            loading: false,
          });
        }
      } else {
        setPaymentAggregationGroupLoading({
          error: 'We are facing some problem to fetch some data',
          loading: false,
        });
      }
    } else {
      setPaymentAggregationGroupLoading({
        loading: false,
        error: 'There seems to  be some problem',
      });
    }
  };

  const handleDownload = async (id: string, docNumber: string) => {
    setLoaders((loaders) => ({
      ...loaders,
      pdf: true,
      id,
    }));
    try {
      const response = await downloadInvoice({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          invoiceIds: [id],
          downloadType: 'IL',
          downloadFormat: 'text/csv',
          includePayment: true,
          startDate: '',
          endDate: '',
        },
      });
      //@ts-ignore
      if (response?.data) {
        //@ts-ignore
        const blob = new Blob([response?.data], {
          type: 'text/csv',
        });
        const filename = `${docNumber}.csv`;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
      }
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
        id,
      }));
    } catch (error) {
      setLoaders((loaders) => ({
        ...loaders,
        pdf: false,
        id,
      }));
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const getInvoicesSearchList = (eventType) => {
    const payloadObj: searchInvoice = {
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchText,
    };
    if (loggedInUserType === 'distributor') {
      payloadObj.inviteId = selectedPrincipal.inviteId;
    }

    if (eventType === 'searchTerm') {
      getPaymentInvoicesSearchList(payloadObj);
    } else {
      const res = getPaymentInvoicesSearchEnterList(payloadObj);
      res.then((x) => {
        x.data?.invoices && setIsSearchShow(true);
      });
    }
  };

  React.useEffect(() => {
    if (searchText?.length > 2) {
      setShowSearchCard(true);
      getInvoicesSearchList('searchTerm');
    }

    if (searchText?.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchText]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getInvoicesSearchList('keyEnter');
  };

  useEffect(() => {
    setPaymentAggregationGroupLoading({
      error: '',
      loading: true,
    });
    setTimeout(() => {
      getPaymentAggregationResultsFromServer();
    }, 200);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const listData =
    isSearchShow && searchEnterResponse?.isSuccess
      ? searchEnterResponse?.data?.invoices
      : invoicesResponse?.data?.invoices;

  const navigateDetailPage = (id: string) => {
    const inviteId = listData?.find((x) => x.id === id)?.inviteId ?? '';
    loggedInUserType === 'distributor'
      ? navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_VIEW_DETAILS.method(
            id,
            inviteId,
            selectedPrincipalName
          )
        )
      : navigate(
          CFA_COMMERCE_ROUTES_VARIABLES.INVOICE_VIEW_DETAILS(id, inviteId)
        );
  };

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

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
          }}
        >
          Invoices
        </Text>
        <InvoiceSummaryCardGroup
          LoadingStatus={paymentAggregationGroupLoading}
          SummaryCards={summaryCardGroupData}
        />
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
        <View style={{ paddingHorizontal: 20 }}>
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
              listInputItemOptions: [ListInputItemOptions.invoiceStatus],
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
              searchData: searchResponse?.data?.invoices ?? [],
              isLoading: searchResponse?.isLoading,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by customer name, Invoice Number',
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: 'invoices',
                    toggleColumn: val.key,
                  })
                );
              },
            }}
          />
          <AppliedSmartFilterView />
        </View>
        {invoicesResponse?.isLoading || searchEnterResponse?.isLoading ? (
          <TableSkeleton
            // columnCount={Object?.keys(columnConfig)?.length}
            columnCount={5}
          />
        ) : listData?.length > 0 ? (
          <View
            style={{
              height: loggedInUserType !== 'distributor' ? '80.6vh' : '73vh',
              zIndex: -2,
            }}
          >
            <InvoicesList
              invoicesList={listData ?? []}
              columnConfig={columnConfig}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              setSelectedIds={setSelectedInvoiceIds}
              selectedIds={selectedInvoiceIds}
              setSortBy={setSortBy}
              handleNavigate={navigateDetailPage}
              handleDownload={handleDownload}
              loaders={loaders}
            />
          </View>
        ) : (
          <EmptyView
            image={SVGS.NoSchemeIcon}
            header={'No invoices available.'}
            subHeader={''}
          />
        )}
        {selectedInvoiceIds?.length > 0 && (
          <CustomFooter
            left={
              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >{`${selectedInvoiceIds.length} Invoices Selected`}</Text>
            }
            right={
              <Button
                variant={'gradient'}
                text={'Download'}
                onPress={() => {
                  selectedInvoiceIds?.map(
                    async (invoice) =>
                      await handleDownload(invoice.id, invoice.docNumber)
                  );
                }}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: '#fff',
                  },
                ]}
                style={styles.button}
                icon={
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 8, marginTop: 3 }}
                  />
                }
                isLoading={loaders?.pdf}
              />
            }
            top={'70%'}
          />
        )}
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
    // backgroundColor: Colors.zonoBlackishShade,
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

export default InvoicesScreen;
