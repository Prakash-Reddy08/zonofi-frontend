import React, { useContext } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates } from '../helpers/helpers';
import {
  useLazyGetDueByCustomersReportQuery,
  getDateFilters,
  SelectedDateFilterType,
  useAppSelector,
  useLazyDownloadDueByCustomersQuery,
  getWorkspaceId,
  dispatch,
  updateInviteId,
  getCustomerState,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerPartyAccountQuery,
} from '@zonofi/seller-rtk-store';
import Card from '../ViewAll/Card';
import { SVGS } from '../../Assets';
import { Pressable } from 'react-native';
import {
  ALL_ROUTES,
  ThemeContext,
  downloadText,
  getZonoMoneyRoute,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

const ViewAllCustomer = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.DUE_BY_CUSTOMER];
  const workspaceId = useAppSelector(getWorkspaceId);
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
        startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
          .thisFiscalStart,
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
    const toDate = moment(date?.endDate, 'DD/MM/YYYY');

    downloadFile({
      workspaceId: workspaceId,
      startDate: getFiscalDates(toDate).thisFiscalStart,
      endDate: toDate.format('YYYY-MM-DD'),
      format: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && !downloadResponse?.isFetching) {
      downloadText(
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

  const [getCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();
  const [getCustomerList] = useLazyGetCustomerListQuery();
  const customerState = useAppSelector(getCustomerState);

  const handleClickCustomer = async (inviteId) => {
    dispatch(updateInviteId(inviteId));
    await getCustomerList({
      workspaceId: workspaceId,
    });
    const ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: inviteId,
      startDate: ledgerDate.startDate,
      endDate: ledgerDate.endDate,
    };
    await getCustomerPartyAccount(payloadObj);

    navigate(
      getZonoMoneyRoute(
        ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
        ALL_ROUTES.CUSTOMER_PROFILE.path
      )
    );
  };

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
                  handleClickCustomer(data.inviteId);
                }}
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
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
                  color: theme.text.primary,
                }}
                onClick={() => {
                  handleClickCustomer(data.inviteId);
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
                  color: theme.text.primary,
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
                  color: theme.text.primary,
                }}
              >
                <div
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    fontWeight: 500,
                    color: theme.text.primary,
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
