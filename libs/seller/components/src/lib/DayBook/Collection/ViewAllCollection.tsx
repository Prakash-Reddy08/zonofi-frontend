import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { ViewAll } from '../ViewAll';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { updateDateFilters } from '../helpers/helpers';
import {
  DocumentDownloader as DocumentDownloaderWeb,
  currencyFormat,
} from '@zonofi/seller-helpers';
import { connect } from 'react-redux';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  dayBookOperations,
} from '@zonofi/seller-store';

const ViewAllCollection = (props) => {
  const {
    workspace,
    collectionByTeamMemberData,
    downloadCollectionByTeamMembers,
  } = props;
  const dayBookData = useAppSelector(getDayBookState);
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION
    ];
  const [dateKey, setDateKey] = useState(true);
  const [isDownload, setIsDownload] = useState(true);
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
    //if (_.isEmpty(dayBookData?.todaysCollectionByTeamMember?.records)) {
    async function getData() {
      await collectionByTeamMemberData({
        workspaceId: workspace?.id,
        startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }
    if (workspace?.id) {
      getData();
    }
    //}
  }, [workspace?.id, date]);

  useEffect(() => {
    const data = dayBookData?.todaysCollectionByTeamMember?.records?.map(
      (object) => {
        return { ...object, id: object.teamMemberId };
      }
    );
    setData(data);
  }, [dayBookData?.todaysCollectionByTeamMember]);

  const handleDownload = async (type) => {
    setIsDownload(false);
    let fromDate;
    let toDate;
    fromDate = moment(date?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD');
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    const response = await downloadCollectionByTeamMembers({
      workspaceId: workspace?.id,
      startDate: fromDate,
      endDate: toDate,
      format: type,
    });
    if (response?.status === 200) {
      if (response?.data) {
        DocumentDownloaderWeb.downloadText(
          response.data,
          `collection_by_team_members.${type === 'CSV' ? 'csv' : 'pdf'}`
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
                  color: Colors.zonoWhite,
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
                  color: Colors.zonoWhite,
                  textAlign: 'left',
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
                  color: Colors.zonoWhite,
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
      cardAmount={dayBookData?.todaysCollectionByTeamMember?.totalAmount ?? 0}
      cardTeamMember={'Team Members'}
      cardCount={
        dayBookData?.todaysCollectionByTeamMember?.totalTeamMembers ?? '-'
      }
      segment={SelectedDateFilterType.TEAM_MEMBER_COLLECTION}
      setDateKey={setDateKey}
      dateKey={dateKey}
      handleDownload={handleDownload}
      isDownload={isDownload}
      noDataMessage={'No Todays Collection By Team Members Data Found'}
      isLoading={dayBookData?.todaysCollectionByTeamMemberLoadingState}
    />
  );
};

const mapDispatchToProps = {
  downloadCollectionByTeamMembers:
    dayBookOperations.downloadCollectionByTeamMembers,
};

export default connect(null, mapDispatchToProps)(ViewAllCollection);
