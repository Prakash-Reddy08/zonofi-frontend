import React, { useEffect, useMemo, useState } from 'react';
import { Colors } from '../colors';
import _isUndefined from 'lodash/isUndefined';
import _ from 'lodash';
import { CardName, ViewAll } from '../ViewAll';
import moment from 'moment';
import { getFiscalDates } from '../helpers/helpers';
import { useNavigation, useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  dayBookOperations,
  userOperations,
  workspacesOperations,
  dispatch,
  updateInviteId,
  getCustomerState,
  getCustomerPartyAccount,
  ledgerInformation,
  invoiceInformation,
  paymentInformation,
} from '@zonofi/seller-store';
import { Pressable, Text, View } from 'react-native';
import { DocumentDownloader as DocumentDownloaderWeb } from '@zonofi/seller-helpers';
import {
  getInvoicePaymentStatusAsset,
  PaymentInvoicesStatusParamCode,
  getFitlerSelectionOptionQueryParamCode,
} from '../../Invoices';
import Card from '../ViewAll/Card';
import { SVGS } from '../../Assets';

const TeamMemberOutstanding = ({
  getOutstandingByTeamMember,
  workspace,
  downloadOutstandingSummary,
}) => {
  const route = useRoute();
  const navigation = useNavigation();
  const customerState = useAppSelector(getCustomerState);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[
      SelectedDateFilterType.TEAM_MEMBER_OUTSTANDING
    ];
  const dayBookData = useAppSelector(getDayBookState);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const lastPage = Math.ceil(totalCount / 20);
  const [pageNo, setPageNo] = useState(1);
  const [show, setShow] = useState({
    due: false,
    invoice: false,
    invAmount: false,
    paidAmount: false,
  });
  const [sortBy, setSort] = useState({
    sortBy: '',
    sortDirection: true,
  });

  const getData = async () => {
    const payload = {
      sellerWorkspaceId: workspace?.id,
      startDate: `${getFiscalDates().thisFiscalStart} 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      teamMemberId: route.params['teamMemberId'],
      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortBy.sortBy !== '' ? sortBy.sortBy : 'DueDate',
      sortDirection: sortBy.sortDirection ? 'DESC' : 'ASC',
    };
    const res = await getOutstandingByTeamMember(payload);
    setStartRecord(res?.startRecord);
    setEndRecord(res?.endRecord);
    setTotalCount(res?.totalInvoices);
  };
  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  const [isDownload, setIsDownload] = useState(true);

  const handleDownload = async (type) => {
    setIsDownload(false);
    let toDate;
    toDate = moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD');

    const response = await downloadOutstandingSummary({
      sellerWorkspaceId: workspace?.id,
      startDate: getFiscalDates().thisFiscalStart,
      endDate: toDate,
      teamMemberId: route.params['teamMemberId'],
      format: type,
    });
    if (response?.status === 200) {
      if (response?.data) {
        DocumentDownloaderWeb.downloadText(
          response.data,
          `${route.params['teamMemberId']}.${type === 'CSV' ? 'csv' : 'pdf'}`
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
        id: 'invoiceDate',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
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
                Invoice Date
              </div>
              <Pressable
                onPress={() => {
                  setShow({ ...show, invoice: !show.due });
                  setValue('invoiceDate');
                }}
              >
                {getSvgComponent(show.invoice)}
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
                flexDirection: 'row',
              }}
            >
              {/* <View
                style={{
                  width: '18px',
                  display: 'flex',
                  justifyContent: 'center',
                  marginLeft: '5%',
                }}
              >
                {data?.isSelected ? (
                  <img src={SVGS.CheckBoxGreenSVG} />
                ) : (
                  <img src={SVGS.CheckBox} />
                )}
              </View> */}
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  paddingLeft: 16,
                }}
              >
                {moment(data?.invoiceDate).format('Do MMM, YYYY') ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'invoiceNumber',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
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
                  paddingLeft: 5,
                }}
              >
                Invoice Number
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
              }}
            >
              <div
                onClick={() => {
                  navigation.reset({
                    //@ts-ignore
                    routes: [{ name: 'payments' }],
                  });
                  //@ts-ignore
                  navigation.navigate('invoices', {
                    screen: 'details',
                    params: {
                      id: data.id,
                      inviteId: data.inviteId,
                    },
                  });
                }}
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                  textAlign: 'center',
                  padding: '16px',
                }}
              >
                <span style={{ borderBottom: '1px solid white' }}>
                  {data?.docNumber ?? '-'}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        id: 'customerName',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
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
                  paddingLeft: 3,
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
                  // textAlign: 'center',
                  padding: '16px',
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
        id: 'dueDate',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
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
                  paddingLeft: 16,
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
                display: 'flex',
                alignItems: 'center',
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
                {moment(data?.dueDate).format('Do MMM, YYYY') ?? '-'}
              </div>
            </div>
          );
        },
      },
      {
        id: 'invoiceAmount',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                justifyContent: 'flex-end',
                display: 'flex',
                alignItems: 'center',
                marginRight: '15%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingRight: '3px',
                }}
              >
                Invoice Amount
              </div>
              <Pressable
                onPress={() => {
                  setShow({ ...show, paidAmount: !show.paidAmount });
                  setValue('invoiceAmount');
                }}
              >
                {getSvgComponent(show.paidAmount)}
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
                justifyContent: 'flex-end',
                marginRight: '16%',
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
                  {data?.invoiceAmount
                    ? (+data?.invoiceAmount)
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
      {
        id: 'paidAmount',
        Header: () => {
          return (
            <div
              style={{
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
                justifyContent: 'flex-end',
                display: 'flex',
                alignItems: 'center',
                marginRight: '30%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  fontSize: 12,
                  color: '#9295a5',
                  paddingRight: '3px',
                }}
              >
                Paid Amount
              </div>
              <Pressable
                onPress={() => {
                  setShow({ ...show, due: !show.due });
                  setValue('paidAmount');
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
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                marginRight: '26%',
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
                  {data?.paidAmount
                    ? (+data?.paidAmount)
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
      {
        id: 'status',
        Header: () => {
          return (
            <div
              style={{
                width: '20%',
                height: 30,
                borderBottomWidth: 2,
                borderBottomColor: '#292933',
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
                Status
              </div>
            </div>
          );
        },
        accessor: (data) => {
          let isOverDue =
            (data?.invoiceStatus === PaymentInvoicesStatusParamCode.Pending ||
              data?.invoiceStatus ===
                PaymentInvoicesStatusParamCode.PartiallyPaid) &&
            moment().diff(data?.dueDate, 'days') > 0;
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '60%',
                marginLeft: '12%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontWeight: 500,
                  color: Colors.zonoWhite,
                }}
              >
                <Text style={{ textAlignVertical: 'center' }}>
                  {getInvoicePaymentStatusAsset(
                    getFitlerSelectionOptionQueryParamCode(
                      isOverDue
                        ? PaymentInvoicesStatusParamCode.OverDue
                        : data?.invoiceStatus,
                      false
                    )
                  )}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: 'Fira Sans',
                    marginLeft: 4,
                    textAlignVertical: 'center',
                    lineHeight: 15,
                    color: Colors.zonoWhite,
                  }}
                >
                  {data?.invoiceStatus === 'PP' && isOverDue
                    ? 'Partially Paid'
                    : getFitlerSelectionOptionQueryParamCode(
                        isOverDue
                          ? PaymentInvoicesStatusParamCode.OverDue
                          : data?.invoiceStatus,
                        false
                      )}
                </Text>
              </div>
            </div>
          );
        },
        alignment: 'flex-start',
      },
    ],
    [show, sortBy]
  );

  const SummaryCards = () => {
    return (
      <>
        <CardName
          title={'Name'}
          subTitle={`${
            dayBookData?.outstandingByTeamMember?.summary?.teamMemberName ?? '-'
          } ${
            dayBookData?.outstandingByTeamMember?.summary?.teamMemberMobile ??
            '-'
          }`}
          address={'Nagol'}
          color={Colors.maximumBlue}
        />
        <Card
          title={'Customers'}
          amount={
            dayBookData?.outstandingByTeamMember?.summary?.customerCount ?? 0
          }
          color={Colors.maximumBlue}
        />
        <Card
          title={'Invoices Due'}
          amount={
            dayBookData?.outstandingByTeamMember?.summary?.totalInvoices ?? 0
          }
          color={Colors.zonoMellowYellow}
        />

        <Card
          title={'Total Amount'}
          amount={
            dayBookData?.outstandingByTeamMember?.summary
              ?.totalInvoicesAmount ?? 0
          }
          color={Colors.zonoNeonGreen}
        />
        <Card
          title={'Paid'}
          amount={
            dayBookData?.outstandingByTeamMember?.summary
              ?.totalPaidInvoiceAmount ?? 0
          }
          color={Colors.zonoMellowYellow}
        />
        <Card
          title={'Unpaid'}
          amount={
            dayBookData?.outstandingByTeamMember?.summary
              ?.totalUnpaidInvoiceAmount ?? 0
          }
          color={Colors.zonoBrightRed}
        />
      </>
    );
  };

  useEffect(() => {
    getData();
  }, [date, workspace?.id, pageNo, sortBy]);

  return (
    <ViewAll
      columns={columns}
      data={dayBookData?.outstandingByTeamMember?.invoices ?? []}
      title={'Outstanding by team member'}
      navigation={() => {}}
      startRecord={startRecord}
      endRecord={endRecord}
      totalCount={totalCount}
      lastPage={lastPage}
      pageNo={pageNo}
      onNextPage={onNextPage}
      onPreviousPage={onPreviousPage}
      segment={SelectedDateFilterType.TEAM_MEMBER_OUTSTANDING}
      setPageNo={setPageNo}
      showPagination={true}
      handleDownload={handleDownload}
      isDownload={isDownload}
      disableDownload={
        dayBookData?.outstandingByTeamMember?.invoices?.length > 0
      }
      noDataMessage={'No Outstanding By Team Member Data Found'}
      isLoading={dayBookData?.outstandingByTeamMemberLoadingState}
      SummaryCards={SummaryCards}
    />
  );
};

const mapDispatchToProps = {
  getOutstandingByTeamMember: dayBookOperations.getOutstandingByTeamMember,
  downloadOutstandingSummary: dayBookOperations.downloadOutstandingSummary,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  return {
    workspace: workspace,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(TeamMemberOutstanding);
