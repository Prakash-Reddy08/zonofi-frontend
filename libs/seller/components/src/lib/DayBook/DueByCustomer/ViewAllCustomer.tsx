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
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  dayBookOperations,
  dispatch,
  updateInviteId,
} from '@zonofi/seller-store';
import Card from '../ViewAll/Card';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../Assets';
import { Pressable } from 'react-native';

const ViewAllCustomer = (props) => {
  const { dueByCustomerReport, workspaceId, downloadDueByCustomers } = props;
  const dayBookData = useAppSelector(getDayBookState);
  const navigation = useNavigation();
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.DUE_BY_CUSTOMER
    ];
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

  useEffect(() => {
    async function getData() {
      const response = await dueByCustomerReport({
        workspaceId: workspaceId,
        startDate: getFiscalDates().thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
        pageNo: pageNo,
        sortBy: sortBy.sortBy !== '' ? sortBy.sortBy : 'DueDate',
        sortDirection: sortBy.sortDirection ? 'DESC' : 'ASC',
      });
      setStartRecord(response?.startRecord);
      setEndRecord(response?.endRecord);
      setTotalCount(response?.totalCustomers);
    }
    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date, pageNo, sortBy]);

  useEffect(() => {
    const data = dayBookData?.dueByCustomerReport?.records?.map((object) => {
      return { ...object, id: object.inviteId };
    });
    setData(data);
  }, [dayBookData?.dueByCustomerReport]);

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const handleDownload = async (type) => {
    setIsDownload(false);
    let toDate;
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    const response = await downloadDueByCustomers({
      workspaceId: workspaceId,
      startDate: getFiscalDates().thisFiscalStart,
      endDate: toDate,
      format: type,
    });
    if (response?.status === 200) {
      if (response?.data) {
        DocumentDownloaderWeb.downloadText(
          response.data,
          `due_by_customers.csv`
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
                  paddingLeft: 19,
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
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
                marginLeft: '2%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  paddingLeft: 17,
                }}
              >
                {moment(data?.dueDate).format('DD MMM, YYYY') ?? '-'}
              </div>
            </div>
          );
        },
      },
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
                marginLeft: '2%',
                justifyContent: 'center',
              }}
            >
              <div
                onClick={() => {
                  dispatch(updateInviteId(data.inviteId));
                  navigation.reset({
                    //@ts-ignore
                    routes: [{ name: 'payments' }],
                  });
                  //@ts-ignore
                  navigation.navigate('customers', {
                    screen: 'profile',
                  });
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
                marginLeft: '4.9%',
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
                <span style={{ borderBottom: '1px solid white' }}>
                  {data?.customerName ?? '-'}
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
                marginLeft: '7.4%',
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
                marginLeft: '8.3%',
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
          amount={dayBookData?.dueByCustomerReport?.totalCustomers ?? 0}
          color={Colors.zonoNeonGreen}
        />
        <Card
          title={'Total Invoices'}
          amount={dayBookData?.dueByCustomerReport?.totalInvoices ?? 0}
          color={Colors.zonoMellowYellow}
        />
        <Card
          title={'Total Due Amount'}
          amount={dayBookData?.dueByCustomerReport?.totalAmount ?? 0}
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
      isLoading={dayBookData?.dueByCustomerReportLoadingState}
      SummaryCards={SummaryCards}
    />
  );
};

const mapDispatchToProps = {
  downloadDueByCustomers: dayBookOperations.downloadDueByCustomers,
};

export default connect(null, mapDispatchToProps)(ViewAllCustomer);
