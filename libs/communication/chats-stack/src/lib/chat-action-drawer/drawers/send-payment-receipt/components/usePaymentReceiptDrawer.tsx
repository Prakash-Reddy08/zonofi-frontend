import {
  closeChatActionDrawer,
  ColumnConfig,
  dispatch,
  getAppliedFilters,
  getCurrentChannel,
  getSearchKey,
  getSelectedCustomerDetails,
  getSelectedFilterIds,
  getSelectedFilterValues,
  getWorkspaceId,
  ListInputItemOptions,
  PaymentList,
  PrincipalPaymentsColumnKey,
  updateAppliedFilters,
  updateListInputItem,
  useAppSelector,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { isEmpty } from 'lodash';
import { useLocation } from 'react-router-dom';
import { CheckboxNavigate, SHARED_SVGS } from '@zonofi/shared';
import { MessageType } from '@zonofi/common';
import { PaymentStatusTags } from '@zonofi/seller-design-system';
import { ZoAvatar } from '@zonofi/zo-components';

export const usePaymentReceiptDrawer = ({ publishMessage }) => {
  const appliedFilters = useAppSelector(getAppliedFilters);
  const location = useLocation();
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState('createdDate');
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [openCalender, setOpenCalender] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageSize, setPageSize] = useState(20);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [selectedOptions, setSelectedOption] = useState([]);
  const defaultDateRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const [dateSelectionRange, setDateSelectionRange] = useState(
    location.state?.dateSelectionRange ?? defaultDateRange
  );
  const [sortDirection, setSortDirection] = useState('DESC');
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);

  const inviteId = selectedCustomerDetails?.id || currentChannel?.customerId;
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const getSelectedValues = (key) =>
    getSelectedFilterValues(appliedFilters, key);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();

  const endDate = `${moment(
    new Date(moment().format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 23:59:59`;

  const startDate = `${moment(
    new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 00:00:00`;

  const getpaymentStatus = getSelectedIds(
    ListInputItemOptions.paymentStatus
  )[0];

  const sellerPaymentActionConfig: Record<
    PrincipalPaymentsColumnKey,
    ColumnConfig
  > = {
    paymentId: {
      name: 'Payment Id',
      isCheckboxField: getpaymentStatus === 'P' ? true : false,
      isComponent: true,
    },
    docType: {
      name: 'Doc Type',
    },
    paymentDate: {
      name: 'Payment Date',
    },
    customerName: {
      name: 'Customer Name',
      // field: 'avatarNameStatus',
      isComponent: true,
    },
    // typeOfPayment: {
    //   name: 'Type Of Payment',
    // },
    modeOfPayment: {
      name: 'Payment Mode',
    },
    amount: {
      name: 'Amount',
      sortField: 'amount',
    },
    status: {
      name: 'Status',
      isComponent: true,
    },
  };

  const getPaymentsData = async (action: string) => {
    console.log(getpaymentStatus, 'return the status');
    const requestObject = {
      endDate: !isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')} 23:59:59`
        : endDate,
      startDate: !isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD')} 00:00:00`
        : startDate,
      pageNo: pageNo,
      pageSize: pageSize,
      searchKey: searchText,
      sellerWorkspaceId: workspaceId,
      ...(getpaymentStatus ? { status: getpaymentStatus } : []),
      ...(inviteId ? { inviteId } : []),
      includeSettlement: true,
    };
    fetchPayments(requestObject);
  };
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  useEffect(() => {
    if (getpaymentStatus !== 'P') {
      setSelectedOption([]);
    }
  }, [getpaymentStatus]);

  const formatInvoices = (eachInvoice: any[]) => {
    if (!Array.isArray(eachInvoice) || eachInvoice.length === 0) return '';
    if (typeof eachInvoice?.[0] === 'string') {
      return eachInvoice.join(', ');
    } else if (typeof eachInvoice?.[0] === 'object') {
      return eachInvoice
        .map((eachObject) => eachObject?.docNumber)
        .filter(Boolean)
        .join(', ');
    }
    return '';
  };

  const handlePaymentreceipt = () => {
    dispatch(
      updateListInputItem({
        key: ListInputItemOptions.paymentStatus,
        value: [
          { id: 'P', value: 'Paid', selected: true },
          { id: 'F', value: 'Failed', selected: false },

          {
            id: 'C',
            value: 'Created',
            selected: false,
          },
          {
            id: 'CNF',
            value: 'Confirmed',
            selected: false,
          },
          {
            id: 'N',
            value: 'Cancelled',
            selected: false,
          },
        ],
      })
    );
    dispatch(updateAppliedFilters());
  };

  const sendPaymentReceipt = () => {
    const selectedIdOptions = new Set(selectedOptions.map((each) => each?.id));
    let filteredSelectedData: any = [];

    if (paymentsResponse?.data?.payments) {
      filteredSelectedData = paymentsResponse?.data?.payments
        .filter((eachPayment) => selectedIdOptions.has(eachPayment?.id))
        .map((eachPayment) => {
          return {
            // Map to return only specific fields
            paymentId: eachPayment?.paymentRefCode,
            paymentDate: eachPayment?.paymentDate,
            amount: eachPayment?.amountPaid,
            status: eachPayment?.status,
            paymentType: eachPayment?.paymentMode,
            invoiceRefCode: formatInvoices(eachPayment?.invoices),
            paymentRefCode: eachPayment?.paymentRefCode,
          };
        });
    }
    publishMessage(MessageType.PAYMENT_RECEIPT, filteredSelectedData);
    onCloseActionDrawer();
  };
  const handlePress = (item) => {
    if (selectedOptions.some((obj) => obj.id === item?.id)) {
      setSelectedOption(selectedOptions.filter((x) => x.id !== item?.id));
    } else {
      setSelectedOption([...selectedOptions, { id: item?.id }]);
    }
  };
  const PaymentsList = paymentsResponse?.data?.payments
    ? paymentsResponse?.data?.payments
    : [];

  const getRowCellDataMap = () => {
    return PaymentsList?.map((item: PaymentList) => {
      return {
        paymentId:
          getpaymentStatus === 'P' ? (
            <CheckboxNavigate
              title={item?.paymentRefCode && item?.paymentRefCode}
              textOverflowLimit={25}
              image={
                <button
                  onClick={() => handlePress(item)}
                  style={{
                    paddingRight: 20,
                    paddingLeft: 5,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={
                      selectedOptions.some((obj) => obj.id === item.id)
                        ? SHARED_SVGS.CheckBoxBlueSVG
                        : SHARED_SVGS.CheckBoxDefault
                    }
                    alt="Check icon"
                  />
                </button>
              }
              isHyperLink={false}
              navigate={() => {
                // handleNavigate(item?.id);
              }}
            />
          ) : (
            <span
              style={{
                cursor: 'pointer',
              }}
              className="primary-font-regular"
            >
              {item?.paymentRefCode && item?.paymentRefCode}
            </span>
          ),
        // title: item?.paymentRefCode || '<Not Available>',
        // image: null,
        // isHyperLink: false,
        // // navigate: () =>
        // //   handleNavigate(
        // //     item?.id
        // //     // item?.paymentRefCode
        // //   ),
        docType: item?.doctype ?? '-',
        paymentDate: moment(item?.paymentDate).format('Do MMM, YYYY'),
        // customerName: {
        //   companyName: item?.customerName ? item.customerName : '-',
        //   profilePic: '',
        //   status: '',
        //   isHyperLink: false,
        //   onClick: () => {},
        //   textOverflowLimit: 25,
        // },
        customerName: (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ZoAvatar title={item?.customerName || ''} />
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
            >
              <div style={{ fontSize: '14px' }}>
                {item?.customerName || '-'}
              </div>
            </div>
          </div>
        ),
        typeOfPayment: item?.paymentType ?? '-',
        modeOfPayment: item?.paymentMode ?? '-',
        amount: item?.amountPaid,
        status: <PaymentStatusTags paymentStatus={item?.status} />,
      };
    });
  };

  useEffect(() => {
    if (paymentsResponse?.data && paymentsResponse?.isSuccess) {
      setStartRecord(paymentsResponse?.data?.startRecord);
      setEndRecord(paymentsResponse?.data?.endRecord);
      setTotalCount(paymentsResponse?.data?.total);
    }
  }, [paymentsResponse]);

  useEffect(() => {
    getPaymentsData('');
  }, [
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
    appliedFilters,
    dateSelectionRange,
    searchText,
  ]);
  return {
    pageNo,
    sortBy,
    searchText,
    startRecord,
    endRecord,
    dateSelectionRange,
    sortDirection,
    selectedDateFilters,
    openCalender,
    totalCount,
    workspaceId,
    pageSize,
    showSearchCard,
    isSearchShow,
    setPageNo,
    setSortBy,
    setStartRecord,
    setEndRecord,
    setTotalCount,
    setIsSearchShow,
    setOpenCalender,
    setPageSize,
    setShowSearchCard,
    setDateSelectionRange,
    setSortDirection,
    paymentsResponse,
    getRowCellDataMap,
    selectedOptions,
    sendPaymentReceipt,
    getPaymentsData,
    handlePaymentreceipt,
    sellerPaymentActionConfig,
  };
};
