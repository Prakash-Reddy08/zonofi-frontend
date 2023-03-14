import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import {
  currencyFormat,
  DocumentDownloader as DocumentDownloaderWeb,
} from '@zonofi/seller-helpers';
import { getFiscalDates } from '../helpers/helpers';
import { connect } from 'react-redux';
import {
  dispatch,
  updateInviteId,
  getCustomerState,
  userOperations,
  getCustomerPartyAccount,
  getCustomerSearchList,
} from '@zonofi/seller-store';
import {
  useLazyGetDueByCustomersReportQuery,
  getDateFilters,
  SelectedDateFilterType,
  useAppSelector,
  useLazyDownloadDueByCustomersQuery,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import Card from '../ViewAll/Card';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../Assets';
import { Pressable } from 'react-native';

const ViewAllCustomer = (props) => {
  const customerState = useAppSelector(getCustomerState);
  const user = userOperations.getUser();
  const navigation = useNavigation();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.DUE_BY_CUSTOMER];
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails).customerId;
  const [downloadFile, downloadResponse] = useLazyDownloadDueByCustomersQuery();
  const [data, setData] = useState([]);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 10);
  const [pageNo, setPageNo] = useState(1);
  const [isDownload, setIsDownload] = useState(true);
  const [show, setShow] = useState({
    due: false,
    invoice: false,
    amount: false,
  });
  const [sortBy, setSort] = useState({
    sortBy: '',
    sortDirection: true,
  });
  const [downloadType, setDownloadType] = useState('');
  const [fetch, response] = useLazyGetDueByCustomersReportQuery();

  useEffect(() => {
    async function getData() {
      fetch({
        workspaceId: workspaceId,
        startDate: getFiscalDates().thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
        pageNo: pageNo,
        sortBy: sortBy.sortBy !== '' ? sortBy.sortBy : 'amount',
        sortDirection: sortBy.sortDirection ? 'DESC' : 'ASC',
      });
    }
    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date, pageNo, sortBy]);

  useEffect(() => {
    if (response?.isSuccess) {
      setStartRecord(response?.data?.startRecord);
      setEndRecord(response?.data?.endRecord);
      setTotalCount(response?.data?.totalCustomers);
      if (response?.data?.records?.length > 0) {
        const data = response?.data?.records?.map((object) => {
          return { ...object, id: object.inviteId };
        });
        setData(data);
      }
    }
  }, [response]);

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const handleDownload = async (type) => {
    setDownloadType(type);
    setIsDownload(false);
    let toDate;
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    downloadFile({
      workspaceId: workspaceId,
      startDate: getFiscalDates().thisFiscalStart,
      endDate: toDate,
      format: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess) {
      DocumentDownloaderWeb.downloadText(
        downloadResponse?.data,
        `due_by_customers.${downloadType === 'CSV' ? 'csv' : 'pdf'}`
      );
      setIsDownload(true);
    }
  }, [downloadResponse]);

  const setValue = (val) => {
    setSort({
      sortBy: val,
      sortDirection: !sortBy.sortDirection,
    });
  };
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

  // const handleClickCustomer = (inviteId, customerName) => {
  //   dispatch(updateInviteId(inviteId));
  //   dispatch(
  //     getCustomerSearchList({
  //       workspaceId: user.workspaceId,
  //       searchKey: customerName,
  //     })
  //   );
  //   const ledgerDate = {
  //     startDate: customerState?.ledgerSearchFilterInputs.startDate,
  //     endDate: customerState?.ledgerSearchFilterInputs?.endDate,
  //   };
  //   const payloadObj = {
  //     workspaceId: user.workspaceId,
  //     inviteId: inviteId,
  //     dates: ledgerDate,
  //   };

  //   dispatch(getCustomerPartyAccount(payloadObj));

  //   navigation.reset({
  //     //@ts-ignore
  //     routes: [{ name: 'payments' }],
  //   });
  //   //@ts-ignore
  //   navigation.navigate('customers', {
  //     screen: 'profile',
  //   });
  // };

  const columns = useMemo(
    () => [
      {
        id: 'customerCode',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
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
                Customer Code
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
                onClick={() => {
                  // handleClickCustomer(data.inviteId, data.customerName);
                }}
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                }}
              >
                <span style={{ borderBottom: '1px solid white' }}>
                  {data?.customerCode ?? '-'}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        id: 'customer',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                display: 'flex',
                alignItems: 'center',
                width: '10rem',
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
                width: '10rem',
                marginLeft: '2.9%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                }}
                onClick={() => {
                  // handleClickCustomer(data.inviteId, data.customerName);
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
        id: 'invoices',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                display: 'flex',
                alignItems: 'center',
                width: '10rem',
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
                Number of Invoices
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
                width: '10rem',
                marginLeft: '5.4%',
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
                }}
              >
                {data?.noOfInvoices ?? '-'}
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
                display: 'flex',
                alignItems: 'center',
                width: '10rem',
                justifyContent: 'right',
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
                Due Amount
              </div>
              <Pressable
                onPress={() => {
                  setShow({ ...show, amount: !show.amount });
                  setValue('amount');
                }}
              >
                {getSvgComponent(show.amount)}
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
                width: '10rem',
                marginLeft: '7.3%',
                paddingBottom: 17,
                paddingTop: 17,
                justifyContent: 'right',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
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
                  {data?.amount
                    ? (+data?.amount)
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
    ],
    [show, sortBy]
  );

  const SummaryCards = () => {
    return (
      <>
        <Card
          title={'Total Customers'}
          amount={response?.data?.totalCustomers ?? 0}
          color={Colors.zonoNeonGreen}
        />
        <Card
          title={'Total Invoices'}
          amount={response?.data?.totalInvoices ?? 0}
          color={Colors.zonoMellowYellow}
        />
        <Card
          title={'Total Due Amount'}
          amount={response?.data?.totalAmount ?? 0}
          color={Colors.zonoBrightRed}
        />
      </>
    );
  };

  return (
    <ViewAll
      columns={columns}
      data={data ?? []}
      title={'Due by customers'}
      navigation={() => {}}
      startRecord={startRecord}
      endRecord={endRecord}
      totalCount={totalCount}
      lastPage={lastPage}
      pageNo={pageNo}
      onNextPage={onNextPage}
      onPreviousPage={onPreviousPage}
      segment={SelectedDateFilterType.DUE_BY_CUSTOMER}
      setPageNo={setPageNo}
      showPagination={true}
      handleDownload={handleDownload}
      isDownload={isDownload}
      noDataMessage={'No Customer Data Found'}
      isLoading={response?.isSuccess}
      SummaryCards={SummaryCards}
    />
  );
};

export default ViewAllCustomer;
