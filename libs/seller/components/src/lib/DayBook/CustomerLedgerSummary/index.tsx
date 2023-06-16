import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates } from '../helpers/helpers';
import {
  getDateFilters,
  useLazyGetCustomerLedgerSummaryQuery,
  SelectedDateFilterType,
  useAppSelector,
  getWorkspaceId,
  useLazyDownloadCustomerLedgerSummaryQuery,
  dispatch,
  updateInviteId,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext, colors, downloadText } from '@zonofi/shared';

const CustomerLedgerSummary = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // const customerState = useAppSelector(getCustomerState);
  const selectedDateFilters = useAppSelector(getDateFilters);
  const navigation = useNavigation();
  const date =
    selectedDateFilters[SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARYY];
  const [isDownload, setIsDownload] = useState(true);
  const [data, setData] = useState([]);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 10);
  const [pageNo, setPageNo] = useState(1);
  const [downloadType, setDownloadType] = useState('');
  const [fetch, response] = useLazyGetCustomerLedgerSummaryQuery();
  const [downloadFile, downloadResponse] =
    useLazyDownloadCustomerLedgerSummaryQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    async function getData() {
      fetch({
        workspaceId: workspaceId,
        startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
          .thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
        pageNo: pageNo,
        pageSize: 20,
      });
    }
    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date, pageNo]);

  useEffect(() => {
    if (response?.isSuccess) {
      const data = response?.data?.records?.map((object, index) => {
        return { ...object, id: index };
      });
      setData(data);
      setStartRecord(response?.data?.startRecord);
      setEndRecord(response?.data?.endRecord);
      setTotalCount(response?.data?.totalRecords);
    }
  }, [response]);

  const handleDownload = async (type) => {
    setDownloadType(type);
    setIsDownload(false);
    let toDate;
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    downloadFile({
      workspaceId: workspaceId,
      startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
        .thisFiscalStart,
      endDate: toDate,
      format: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && !downloadResponse?.isFetching) {
      downloadText(
        downloadResponse?.data,
        `customer_ledger_summary.${downloadType === 'CSV' ? 'csv' : 'pdf'}`
      );
      setIsDownload(true);
    }
  }, [downloadResponse]);

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const handleClickCustomer = (inviteId) => {
    dispatch(updateInviteId(inviteId));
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
        id: 'customer',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'left',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  color: colors.manatee.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  paddingLeft: 17,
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
                width: '12rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
                paddingTop: 13,
                paddingBottom: 13,
              }}
            >
              <div
                onClick={() => {
                  handleClickCustomer(data.inviteId);
                }}
                style={{
                  fontSize: 16,
                  color: theme.table.underline,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textDecoration: 'underline',
                  textAlign: 'left',
                  paddingLeft: 17,
                }}
              >
                  {_.trim(data?.customerName) ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'balance',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'right',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  color: colors.manatee.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                Opening Balance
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
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                }}
              >
                {data?.openingBalance ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'credit',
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
                  fontSize: 14,
                  color: colors.manatee.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                Total Credit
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
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                }}
              >
                {data?.totalCredit ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'debit',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'right',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  color: colors.manatee.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                Total Debit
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
                justifyContent: 'right'
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                }}
              >
                {data?.totalDebit ?? '-'}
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
                width: '10rem',
                justifyContent: 'right',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  color: colors.manatee.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                Amount To Pay/Receive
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
                marginLeft: '8%',
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                }}
              >
                {data?.amountToPayOrReceive ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'credit-count',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'right',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  color: colors.manatee.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                Credit Transactions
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
                marginLeft: '11%',
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                }}
              >
                {data?.countOfCreditTransaction ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'debit-count',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'right',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  color: colors.manatee.color,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                Debit Transactions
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
                marginLeft: '14%',
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                {data?.countOfDebitTransaction ?? '-'}
              </div>
            </div>
          );
        },
      },
    ],
    [theme]
  );

  return (
    <ViewAll
      columns={columns}
      data={data ?? []}
      title={'Customer ledger summary'}
      navigation={() => {}}
      segment={SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARYY}
      handleDownload={handleDownload}
      isDownload={isDownload}
      noDataMessage={'No Customer Ledger Summary Data Found'}
      isLoading={response?.isSuccess}
      startRecord={startRecord}
      endRecord={endRecord}
      totalCount={totalCount}
      lastPage={lastPage}
      pageNo={pageNo}
      onNextPage={onNextPage}
      onPreviousPage={onPreviousPage}
      setPageNo={setPageNo}
      showPagination={true}
      tableHeaderRowStyle={{
        padding: '10px 0px'
      }}
    />
  );
};

export default CustomerLedgerSummary;
