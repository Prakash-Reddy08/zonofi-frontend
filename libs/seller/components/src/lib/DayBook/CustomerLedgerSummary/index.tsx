import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates } from '../helpers/helpers';
import { connect } from 'react-redux';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  dayBookOperations,
  userOperations,
  dispatch,
  updateInviteId,
  getCustomerPartyAccount,
  getCustomerSearchList,
  getCustomerState,
} from '@zonofi/seller-store';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import { useNavigation } from '@react-navigation/native';

const CustomerLedgerSummary = (props) => {
  const { workspaceId, customerLederSummary, downloadCustomerLedgerSummary } =
    props;
  const customerState = useAppSelector(getCustomerState);
  const user = userOperations.getUser();
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const navigation = useNavigation();
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY
    ];
  const [isDownload, setIsDownload] = useState(true);
  const [data, setData] = useState([]);
  const dayBookData = useAppSelector(getDayBookState);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 10);
  const [pageNo, setPageNo] = useState(1);
  useEffect(() => {
    async function getData() {
      const response = await customerLederSummary({
        workspaceId: workspaceId,
        startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
          .thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
        pageNo: pageNo,
      });
      setStartRecord(response?.startRecord);
      setEndRecord(response?.endRecord);
      setTotalCount(response?.totalRecords);
    }

    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date, pageNo]);

  useEffect(() => {
    const data = dayBookData?.customerLederSummary?.records?.map(
      (object, index) => {
        return { ...object, id: index };
      }
    );
    setData(data);
  }, [dayBookData?.customerLederSummary]);

  const handleDownload = async (type) => {
    setIsDownload(false);
    let toDate;
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    const response = await downloadCustomerLedgerSummary({
      workspaceId: workspaceId,
      startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
        .thisFiscalStart,
      endDate: toDate,
      format: type,
    });
    if (response?.status === 200) {
      if (response?.data) {
        DocumentDownloaderWeb.downloadText(
          response.data,
          `customer_ledger_summary.${type === 'CSV' ? 'csv' : 'pdf'}`
        );
        setIsDownload(true);
      }
    }
  };

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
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
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingLeft: 17,
                }}
              >
                Customer Name
              </div>
            </div>
          );
        },
        accessor: (data) => {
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
                  handleClickCustomer(data.inviteId, data.customerName);
                }}
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'left',
                  paddingLeft: 17,
                }}
              >
                <span style={{ borderBottom: '1px solid white' }}>
                  {_.trim(data?.customerName) ?? '-'}
                </span>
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
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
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
                justifyContent: 'right',

                marginLeft: '1.2%',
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
                justifyContent: 'right',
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
                justifyContent: 'right',
                marginLeft: '3.9%',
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
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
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
                justifyContent: 'right',
                marginLeft: '7.4%',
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
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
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
                justifyContent: 'right',
                marginLeft: '8%',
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
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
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
                justifyContent: 'right',
                marginLeft: '11%',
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
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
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
                justifyContent: 'right',
                marginLeft: '14%',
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
                {data?.countOfDebitTransaction ?? '-'}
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
      data={data ?? []}
      title={'Customer ledger summary'}
      navigation={() => {}}
      segment={SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY}
      handleDownload={handleDownload}
      isDownload={isDownload}
      noDataMessage={'No Customer Ledger Summary Data Found'}
      isLoading={dayBookData?.customerLederSummaryLoadingState}
      startRecord={startRecord}
      endRecord={endRecord}
      totalCount={totalCount}
      lastPage={lastPage}
      pageNo={pageNo}
      onNextPage={onNextPage}
      onPreviousPage={onPreviousPage}
      setPageNo={setPageNo}
      showPagination={true}
    />
  );
};

const mapDispatchToProps = {
  customerLederSummary: dayBookOperations.getCustomerLederSummary,
  downloadCustomerLedgerSummary:
    //@ts-ignore
    dayBookOperations.downloadCustomerLedgerSummary,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  //@ts-ignore
  return {
    workspaceId: workspaceId,
  };
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(CustomerLedgerSummary);
