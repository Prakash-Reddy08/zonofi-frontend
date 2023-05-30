import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { updateDateFilters } from '../helpers/helpers';
import {
  getDateFilters,
  useLazyGetCollectionByTeamMembersQuery,
  SelectedDateFilterType,
  useAppSelector,
  getWorkspaceId,
  useLazyDownloadCollectionByTeamMembersQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, downloadText } from '@zonofi/shared';

const ViewAllCollection = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date =
    selectedDateFilters[SelectedDateFilterType.TEAM_MEMBER_COLLECTION];
  const [fetch, response] = useLazyGetCollectionByTeamMembersQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [dateKey, setDateKey] = useState(true);
  const [isDownload, setIsDownload] = useState(true);
  const [downloadFile, downloadResponse] =
    useLazyDownloadCollectionByTeamMembersQuery();
  const [downloadType, setDownloadType] = useState('');
  const navigateDetailPage = (teamMemeberId) => {
    updateDaybookFilterInfo();
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('daybook', {
      screen: 'teamCollectionSummary',
      params: {
        teamMemeberId: teamMemeberId,
      },
    });
  };

  const updateDaybookFilterInfo = () => {
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION_SUMMARY,
      date?.startDate,
      date.endDate,
      date.type
    );
  };

  useEffect(() => {
    async function getData() {
      fetch({
        workspaceId: workspaceId,
        startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }
    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date]);

  useEffect(() => {
    const data = response?.data?.records?.map((object) => {
      return { ...object, id: object.teamMemberId };
    });
    setData(data);
  }, [response?.data]);

  const handleDownload = async (type) => {
    setDownloadType(type);
    setIsDownload(false);
    let fromDate;
    let toDate;
    fromDate = moment(date?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    downloadFile({
      workspaceId: workspaceId,
      startDate: fromDate,
      endDate: toDate,
      format: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && !downloadResponse?.isFetching) {
      downloadText(
        downloadResponse?.data,
        `collection_by_team_members.${downloadType === 'CSV' ? 'csv' : 'pdf'}`
      );
      setIsDownload(true);
    }
  }, [downloadResponse]);

  const columns = useMemo(
    () => [
      {
        id: 'member',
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
                Team Member
              </div>
            </div>
          );
        },
        accessor: (data, navigateDetailPage) => {
          return (
            <div
              style={{
                width: '10rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'left',
                paddingTop: 10,
                paddingBottom: 10,
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
                  textAlign: 'center',
                  paddingLeft: 17,
                  paddingTop: 8,
                  paddingBottom: 8,
                }}
              >
                <span
                  // onClick={() => navigateDetailPage(data?.id)}
                  style={{
                    borderBottom: '1px solid white',
                    textAlign: 'left',
                  }}
                >
                  {data?.teamMemberName ?? '-'}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        id: 'collected',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                width: '11.5rem',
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
                Amount Collected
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
                  color: theme.text.primary,
                  textAlign: 'left',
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
                Number of Customers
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
                marginLeft: '5.3%',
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
                {data?.noOfCustomer ?? '-'}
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
                Number of Invoices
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
                marginLeft: '7.9%',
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
    ],
    []
  );

  return (
    <ViewAll
      columns={columns}
      data={data ?? []}
      title={'Collection by team members'}
      navigation={navigateDetailPage}
      cardTitle={'Total Amount'}
      cardAmount={response?.data?.totalAmount ?? 0}
      cardTeamMember={'Team Members'}
      cardCount={response?.data?.totalTeamMembers ?? '-'}
      segment={SelectedDateFilterType.TEAM_MEMBER_COLLECTION}
      setDateKey={setDateKey}
      dateKey={dateKey}
      handleDownload={handleDownload}
      isDownload={isDownload}
      noDataMessage={'No Todays Collection By Team Members Data Found'}
      isLoading={response?.isSuccess}
    />
  );
};

export default ViewAllCollection;
