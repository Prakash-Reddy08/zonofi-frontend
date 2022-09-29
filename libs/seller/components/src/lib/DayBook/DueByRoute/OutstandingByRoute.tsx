import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates } from '../helpers/helpers';
import { useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  userOperations,
  workspacesOperations,
  dayBookOperations,
} from '@zonofi/seller-store';
import { Text } from 'react-native';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import {
  getInvoicePaymentStatusAsset,
  PaymentInvoicesStatusParamCode,
  getFitlerSelectionOptionQueryParamCode,
} from '../../Invoices';

const OutStandingByRoute = ({
  getRoute,
  workspace,
  downloadOutstandingSummary,
}) => {
  const route = useRoute();
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY
    ];
  const dayBookData = useAppSelector(getDayBookState);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 10);
  const [pageNo, setPageNo] = useState(1);

  useEffect(() => {
    getData();
  }, [date, workspace?.id, pageNo]);

  const getData = async () => {
    const payload = {
      sellerWorkspaceId: workspace?.id,
      startDate: `${getFiscalDates().thisFiscalStart} 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      customerGroupId: route.params['routeId'],
      pageNo: pageNo,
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
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    const response = await downloadOutstandingSummary({
      sellerWorkspaceId: workspace?.id,
      startDate: getFiscalDates().thisFiscalStart,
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

  const columns = useMemo(
    () => [
      {
        id: 'date',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'center',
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
                Due Date
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
                {moment(data?.dueDate).format('YYYY-MM-DD') ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'name',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'center',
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
                Customer Name
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
                {data?.customerName ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'number',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'center',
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
                Invoice Number
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
                {data?.docNumber ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'invoice-date',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'center',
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
                Invoice Date
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
                {moment(data?.invoiceDate).format('YYYY-MM-DD') ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'amount',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '6rem',
                justifyContent: 'center',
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
                Invoice Amount
              </div>
            </div>
          );
        },
        accessor: (data) => {
          return (
            <div
              style={{
                width: '6rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
                {data?.invoiceAmount ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'paid-amount',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '5rem',
                justifyContent: 'center',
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
                width: '6rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
                {data?.paidAmount ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'status',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '7rem',
                justifyContent: 'center',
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
                width: '11rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '2rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                }}
              >
                <Text style={{ textAlignVertical: 'center' }}>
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
                  }}
                >
                  {`${
                    data?.invoiceStatus === 'PP' && isOverDue
                      ? 'Partially Paid - '
                      : ''
                  } ${getFitlerSelectionOptionQueryParamCode(
                    isOverDue
                      ? PaymentInvoicesStatusParamCode.OverDue
                      : data?.invoiceStatus,
                    false
                  )}`}
                </Text>
              </div>
            </div>
          );
        },
      },
    ],
    []
  );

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
