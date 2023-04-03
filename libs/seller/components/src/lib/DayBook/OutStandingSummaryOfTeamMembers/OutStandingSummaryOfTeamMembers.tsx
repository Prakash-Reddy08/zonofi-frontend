import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates, updateDateFilters } from '../helpers/helpers';
import { connect } from 'react-redux';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  dayBookOperations,
  userOperations,
} from '@zonofi/seller-store';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import { useNavigation } from '@react-navigation/native';

const OutStandingSummaryOfTeamMembers = (props) => {
  const {
    workspaceId,
    outstandingTeamMemberSummary,
    downloadTemaMemberOutstandingSummary,
  } = props;
  const navigation = useNavigation();
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY
    ];
  const [data, setData] = useState([]);
  const [isDownload, setIsDownload] = useState(true);
  const dayBookData = useAppSelector(getDayBookState);
  useEffect(() => {
    async function getData() {
      await outstandingTeamMemberSummary({
        workspaceId: workspaceId,
        startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
          .thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }

    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date]);

  useEffect(() => {
    const data = dayBookData?.outstandingSummaryOfTeamMember?.records?.map(
      (object, index) => {
        return { ...object, id: object.teamMemberId };
      }
    );
    setData(data);
    console.log(dayBookData, 'dayBookData');
  }, [dayBookData?.outstandingSummaryOfTeamMember]);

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

    const response = await downloadTemaMemberOutstandingSummary({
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
          `outstanding_by_team_members.csv`
        );
        setIsDownload(true);
      }
    }
  };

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
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  paddingLeft: 17,
                }}
              >
                <span style={{ borderBottom: '1px solid white' }}>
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
                  color: Colors.zonoWhite,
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
                  color: Colors.zonoWhite,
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
                  color: Colors.zonoWhite,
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
                  color: Colors.zonoWhite,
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
      isLoading={dayBookData?.outstandingSummaryOfTeamMemberLoadingState}
    />
  );
};
const mapDispatchToProps = {
  outstandingTeamMemberSummary:
    dayBookOperations.getoutstandingSummaryOfTeamMembers,
  downloadTemaMemberOutstandingSummary:
    dayBookOperations.downloadTemaMemberOutstandingSummary,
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
)(OutStandingSummaryOfTeamMembers);
