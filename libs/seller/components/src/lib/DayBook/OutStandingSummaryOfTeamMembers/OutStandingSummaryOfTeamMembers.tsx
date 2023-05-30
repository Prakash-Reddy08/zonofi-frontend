import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates, updateDateFilters } from '../helpers/helpers';
import {
  getDateFilters,
  useAppSelector,
  getOutstandingSummaryOfTeamMember,
  SelectedDateFilterType,
  getWorkspaceId,
  useLazyGetOutstandingSummaryOfTeamMembersQuery,
  useLazyDownloadTeamMemberOutstandingSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext, downloadText } from '@zonofi/shared';

const OutStandingSummaryOfTeamMembers = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date =
    selectedDateFilters[SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY];
  const [data, setData] = useState([]);
  const [isDownload, setIsDownload] = useState(true);
  const outstandingSummaryOfTeamMember = useAppSelector(
    getOutstandingSummaryOfTeamMember
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetch, response] = useLazyGetOutstandingSummaryOfTeamMembersQuery();
  const [download, downloadResponse] =
    useLazyDownloadTeamMemberOutstandingSummaryQuery();
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;

  useEffect(() => {
    async function getData() {
      fetch({
        workspaceId: workspaceId,
        startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
          .thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
        pageSize: 20,
        pageNo: pageNo,
      });
    }

    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date, pageNo]);

  useEffect(() => {
    const data = outstandingSummaryOfTeamMember?.records?.map(
      (object, index) => {
        return { ...object, id: object.teamMemberId };
      }
    );
    setData(data);
  }, [outstandingSummaryOfTeamMember]);

  const navigateDetailPage = (teamMemberId) => {
    updateDaybookFilterInfo();
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('daybook', {
      screen: 'outstandingByTeamMember',
      params: {
        teamMemberId: teamMemberId,
      },
    });
  };

  const updateDaybookFilterInfo = () => {
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_OUTSTANDING,
      moment(
        getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY')).thisFiscalStart,
        'YYYY-MM-DD'
      ).format('DD/MM/YYYY'),
      date.endDate,
      date.type
    );
  };

  const handleDownload = async (type) => {
    setIsDownload(false);
    let toDate;
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    download({
      workspaceId: workspaceId,
      startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
        .thisFiscalStart,
      endDate: toDate,
      format: type,
    });
  };

  useEffect(() => {
    if (downloadResponse?.isSuccess && !downloadResponse?.isFetching) {
      if (downloadResponse?.data) {
        downloadText(downloadResponse?.data, `outstanding_by_team_members.csv`);
        setIsDownload(true);
      }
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
                Team Member Name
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
                justifyContent: 'left',
                paddingTop: 13,
                paddingBottom: 13,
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
                }}
              >
                <span
                  style={{
                    borderBottom: '1px solid',
                    borderColor: theme.text.primary,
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
        id: 'mobile',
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
                Mobile Number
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
                marginLeft: '3%',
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
                {data?.teamMemberMobile ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'pending-customers',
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
                }}
              >
                Pending Customers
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
                justifyContent: 'left',
                marginLeft: '5%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
                  textAlign: 'center',
                  paddingLeft: 4,
                }}
              >
                {data?.noOfCustomers ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'pending-invoices',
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
                }}
              >
                Pending Invoices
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
                justifyContent: 'left',
                marginLeft: '7.4%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
                  textAlign: 'center',
                  paddingLeft: 4,
                }}
              >
                {data?.noOfDueInvoices ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'outstanding',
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
                Outstanding Amount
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
                marginLeft: '9.3%',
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
                  ?.toString()
                  .replace(/(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g, '$1,')}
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
      title={'Outstanding summary of team members'}
      navigation={navigateDetailPage}
      segment={SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY}
      handleDownload={handleDownload}
      isDownload={isDownload}
      noDataMessage={'No Outstanding Summary Of Team Members Data Found'}
      isLoading={response?.isSuccess}
      setPageNo={setPageNo}
      startRecord={response?.data?.startRecord ?? 0}
      endRecord={response?.data?.endRecord ?? 0}
    />
  );
};

export default OutStandingSummaryOfTeamMembers;
