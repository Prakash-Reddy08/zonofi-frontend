import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates, updateDateFilters } from '../helpers/helpers';
import {
  useLazyGetDueSellersByRoutesQuery,
  useLazyDownloadDueByRoutesQuery,
  SelectedDateFilterType,
  useAppSelector,
  getDateFilters,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext, downloadText } from '@zonofi/shared';

const ViewAllRoute = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.DUE_BY_ROUTE];

  const navigation = useNavigation();
  const [fetch, response] = useLazyGetDueSellersByRoutesQuery();
  const [downloadFile, downloadResponse] = useLazyDownloadDueByRoutesQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [downloadType, setDownloadType] = useState('');

  const [data, setData] = useState([]);
  const [isDownload, setIsDownload] = useState(true);

  const navigateDetailPage = (routeId) => {
    updateDaybookFilterInfo();
    navigation.reset({
      //@ts-ignore

      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('daybook', {
      screen: 'outstandingByRoute',
      params: {
        routeId: routeId,
      },
    });
  };
  const updateDaybookFilterInfo = () => {
    updateDateFilters(
      SelectedDateFilterType.OUTSTANDING_ROUTE_SUMMARY,
      moment(
        getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY')).thisFiscalStart,
        'YYYY-MM-DD'
      ).format('DD/MM/YYYY'),
      date.endDate,
      date.type
    );
  };
  useEffect(() => {
    //if (_.isEmpty(dayBookData?.dueByRoutes)) {
    async function getData() {
      fetch({
        workspaceId: workspaceId,
        startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
          .thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }
    if (workspaceId) {
      getData();
    }
    //}
  }, [workspaceId, date]);

  useEffect(() => {
    const data = response?.data?.records?.map((object) => {
      return { ...object, id: object.routeId };
    });
    setData(data);
  }, [response?.data]);

  const handleDownload = async (type) => {
    setDownloadType(type);
    setIsDownload(false);

    downloadFile({
      workspaceId: workspaceId,
      startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
        .thisFiscalStart,
      endDate: moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD'),
      format: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && !downloadResponse?.isFetching) {
      downloadText(
        downloadResponse?.data,
        `due_by_routes.${downloadType === 'CSV' ? 'csv' : 'pdf'}`
      );
      setIsDownload(true);
    }
  }, [downloadResponse]);

  const columns = useMemo(
    () => [
      {
        id: 'route',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '10rem',
                justifyContent: 'flex-start',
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
                  paddingLeft: '16px',
                }}
              >
                Route Name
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
                justifyContent: 'flex-start',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                <span
                  style={{
                    borderBottom: '1px solid',
                    borderColor: theme.text.primary,
                  }}
                >
                  {data?.routeName ?? '-'}
                </span>
              </div>
            </div>
          );
        },
      },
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
                marginLeft: '2%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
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
        id: 'customers',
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
                Number of Due Customers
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
                marginLeft: '4%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
                  textAlign: 'right',
                  padding: '16px',
                }}
              >
                {data?.noOfCustomers ?? '-'}
              </div>
            </div>
          );
        },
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
                Number of Due Invoices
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
                marginLeft: '7%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
                  textAlign: 'right',
                  padding: '16px',
                }}
              >
                {data?.noOfDueInvoices ?? '-'}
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
                Due Amount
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
                marginLeft: '9%',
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
                  {data?.dueAmount
                    ? (+data?.dueAmount)
                        .toFixed(2)
                        .toString()
                        .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                    : '0.00'}
                </div>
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
      title={'Due by routes'}
      navigation={navigateDetailPage}
      segment={SelectedDateFilterType.DUE_BY_ROUTE}
      handleDownload={handleDownload}
      isDownload={isDownload}
      noDataMessage={'No Route Data Found'}
      isLoading={response?.isSuccess}
    />
  );
};

export default ViewAllRoute;
