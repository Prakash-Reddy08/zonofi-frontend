import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates } from '../helpers/helpers';
import { useNavigation, useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  userOperations,
  workspacesOperations,
  dayBookOperations,
  dispatch,
  updateInviteId,
  ledgerInformation,
  invoiceInformation,
  paymentInformation,
  getCustomerSearchList,
  getCustomerState,
  getCustomerPartyAccount,
} from '@zonofi/seller-store';
import { Pressable, Text } from 'react-native';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import {
  getInvoicePaymentStatusAsset,
  PaymentInvoicesStatusParamCode,
  getFitlerSelectionOptionQueryParamCode,
} from '../../Invoices';
import { SVGS } from '../../Assets';

const OutStandingByRoute = ({
  getRoute,
  workspace,
  downloadOutstandingSummary,
}) => {
  const route = useRoute();
  const navigation = useNavigation();
  const customerState = useAppSelector(getCustomerState);
  const user = userOperations.getUser();
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY
    ];
  const dayBookData = useAppSelector(getDayBookState);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 20);
  const [pageNo, setPageNo] = useState(1);
  const [show, setShow] = useState({
    due: false,
    invoice: false,
  });
  const [sortBy, setSort] = useState({
    sortBy: '',
    sortDirection: true,
  });

  const getData = async () => {
    const payload = {
      sellerWorkspaceId: workspace?.id,
      startDate:
        date?.type === 'Select Date'
          ? `${moment(date?.startDate, 'DD/MM/YYYY').format(
              'YYYY-MM-DD'
            )} 00:00:00`
          : `${
              getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
                .thisFiscalStart
            } 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      customerGroupId: route.params['routeId'],
      pageNo: pageNo,
      sortBy: sortBy.sortBy !== '' ? sortBy.sortBy : 'invoiceAmount',
      sortDirection: sortBy.sortDirection ? 'DESC' : 'ASC',
    };
    const res = await getRoute(payload);
    setStartRecord(res?.startRecord);
    setEndRecord(res?.endRecord);
    setTotalCount(res?.totalInvoices);
  };
  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const [isDownload, setIsDownload] = useState(true);

  const handleDownload = async (type) => {
    setIsDownload(false);
    let toDate;
    let fromDate;
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    fromDate =
      date?.type === 'Select Date'
        ? moment(date?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
        : getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY')).thisFiscalStart;
    const response = await downloadOutstandingSummary({
      sellerWorkspaceId: workspace?.id,
      startDate: fromDate,
      endDate: toDate,
      customerGroupId: route.params['routeId'],
      format: type,
    });
    if (response?.status === 200) {
      if (response?.data) {
        DocumentDownloaderWeb.downloadText(
          response.data,
          `${route.params['routeId']}.${type === 'CSV' ? 'csv' : 'pdf'}`
        );
        setIsDownload(true);
      }
    }
  };

  const setValue = (val) => {
    setSort({
      sortBy: val,
      sortDirection: !sortBy.sortDirection,
    });
  };

  const handleClickCustomer = (inviteId, customerName) => {
    dispatch(updateInviteId(inviteId));
    dispatch(
      getCustomerSearchList({
        workspaceId: user.workspaceId,
        searchKey: customerName,
      })
    );
    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      workspaceId: user.workspaceId,
      inviteId: inviteId,
      dates: ledgerDate,
    };

    dispatch(getCustomerPartyAccount(payloadObj));

    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('customers', {
      screen: 'profile',
    });
  };
  const columns = useMemo(
    () => [
      {
        id: 'dueDate',
        Header: () => {
          const getSvgComponent = (flip) => {
            console.log(flip);
            return flip ? (
              <img
                alt=""
                src={SVGS.SortByIcon}
                style={{
                  transform: 'rotate(180deg)',
                  marginLeft: '5px',
                  marginTop: '2px',
                }}
              />
            ) : (
              <img
                alt=""
                src={SVGS.SortByIcon}
                style={{ marginLeft: '5px', marginTop: '2px' }}
              />
            );
          };
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
                width: '50%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 16,
                }}
              >
                Due Date
              </div>
              <Pressable
                onPress={() => {
                  setShow({ ...show, due: !show.due });
                  setValue('dueDate');
                }}
              >
                {getSvgComponent(show.due)}
              </Pressable>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '99%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {moment(data?.dueDate).format('Do MMM, YYYY') ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'invoiceNumber',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                width: '80%',
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Invoice Number
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '80%',
                justifyContent: 'left',
                marginLeft: '3.5%',
              }}
            >
              <div
                onClick={() => {
                  navigation.reset({
                    //@ts-ignore
                    routes: [{ name: 'payments' }],
                  });
                  //@ts-ignore
                  navigation.navigate('invoices', {
                    screen: 'details',
                    params: {
                      id: data.id,
                      inviteId: data.inviteId,
                    },
                  });
                }}
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'left',
                  width: '80%',
                }}
              >
                <span style={{ borderBottom: '1px solid white' }}>
                  {data?.docNumber ?? '-'}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        id: 'invoiceDate',
        Header: () => {
          const getSvgComponent = (flip) => {
            return flip ? (
              <img
                alt=""
                src={SVGS.SortByIcon}
                style={{
                  transform: 'rotate(180deg)',
                  marginLeft: '5px',
                  marginTop: '2px',
                }}
              />
            ) : (
              <img
                alt=""
                src={SVGS.SortByIcon}
                style={{ marginLeft: '5px', marginTop: '2px' }}
              />
            );
          };
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
                width: '80%',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Invoice Date
              </div>
              <Pressable
                onPress={() => {
                  setShow({ ...show, invoice: !show.due });
                  setValue('invoiceDate');
                }}
              >
                {getSvgComponent(show.invoice)}
              </Pressable>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '80%',
                justifyContent: 'center',
                marginLeft: '5.4%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {moment(data?.invoiceDate).format('Do MMM, YYYY') ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'customerName',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
                width: '80%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Customer Name
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '80%',
                marginLeft: '8.2%',
                justifyContent: 'left',
              }}
            >
              <div
                onClick={() => {
                  handleClickCustomer(data.inviteId, data.customerName);
                }}
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'left',
                }}
              >
                <span style={{ borderBottom: '1px solid white' }}>
                  {_.trim(data?.customerName) ?? '-'}
                </span>
              </div>
            </div>
          );
        },
        alignment: 'flex-start',
      },
      {
        id: 'invoiceAmount',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                justifyContent: 'flex-end',
                display: 'flex',
                alignItems: 'center',
                marginRight: '15%',
                width: '72%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Invoice Amount
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                marginLeft: '8%',

                width: '74%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'right',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    fontWeight: 500,
                    color: Colors.zonoWhite,
                    textAlign: 'center',
                  }}
                >
                  <sup>₹</sup>
                  {data?.invoiceAmount
                    ? (+data?.invoiceAmount)
                        .toFixed(2)
                        .toString()
                        .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                    : '0.00'}
                </div>
              </div>
            </div>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'paidAmount',
        Header: () => {
          return (
            <div
              style={{
                width: '61%',
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                justifyContent: 'flex-end',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Paid Amount
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                width: '73%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    fontWeight: 500,
                    color: Colors.zonoWhite,
                    textAlign: 'center',
                  }}
                >
                  <sup>₹</sup>
                  {data?.paidAmount
                    ? (+data?.paidAmount)
                        .toFixed(2)
                        .toString()
                        .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                    : '0.00'}
                </div>
              </div>
            </div>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'status',
        Header: () => {
          return (
            <div
              style={{
                width: '40%',
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                }}
              >
                Status
              </div>
            </div>
          );
        },
        accessor: (data) => {
          let isOverDue =
            (data?.invoiceStatus === PaymentInvoicesStatusParamCode.Pending ||
              data?.invoiceStatus ===
                PaymentInvoicesStatusParamCode.PartiallyPaid) &&
            moment().diff(data?.dueDate, 'days') > 0;
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '60%',
                justifyContent: 'left',
                marginLeft: '16%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                }}
              >
                <Text
                  style={{
                    textAlign: 'left',
                    textAlignVertical: 'center',
                  }}
                >
                  {getInvoicePaymentStatusAsset(
                    getFitlerSelectionOptionQueryParamCode(
                      isOverDue
                        ? PaymentInvoicesStatusParamCode.OverDue
                        : data?.invoiceStatus,
                      false
                    )
                  )}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: 'Fira Sans',
                    marginLeft: 4,
                    textAlignVertical: 'center',
                    lineHeight: 15,
                    color: Colors.zonoWhite,
                    textAlign: 'left',
                  }}
                >
                  {data?.invoiceStatus === 'PP' && isOverDue
                    ? 'Partially Paid'
                    : getFitlerSelectionOptionQueryParamCode(
                        isOverDue
                          ? PaymentInvoicesStatusParamCode.OverDue
                          : data?.invoiceStatus,
                        false
                      )}
                </Text>
              </div>
            </div>
          );
        },
        alignment: 'flex-start',
      },
    ],
    [show, sortBy]
  );

  useEffect(() => {
    getData();
  }, [date, workspace?.id, pageNo, sortBy]);

  return (
    <ViewAll
      columns={columns}
      data={dayBookData?.outstandingRouteSummary?.invoices ?? []}
      title={'Outstanding by route'}
      navigation={() => {}}
      startRecord={startRecord}
      endRecord={endRecord}
      totalCount={totalCount}
      lastPage={lastPage}
      pageNo={pageNo}
      onNextPage={onNextPage}
      onPreviousPage={onPreviousPage}
      segment={SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY}
      setPageNo={setPageNo}
      showPagination={true}
      handleDownload={handleDownload}
      isDownload={isDownload}
      disableDownload={
        dayBookData?.outstandingRouteSummary?.invoices?.length > 0
      }
      noDataMessage={'No Outstanding By Route Data Found'}
      isLoading={dayBookData?.outstandingRouteSummaryLoadingState}
    />
  );
};

const mapDispatchToProps = {
  getRoute: dayBookOperations.getOutstandingRouteSummary,
  downloadOutstandingSummary: dayBookOperations.downloadOutstandingSummary,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  return {
    workspace: workspace,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OutStandingByRoute);
