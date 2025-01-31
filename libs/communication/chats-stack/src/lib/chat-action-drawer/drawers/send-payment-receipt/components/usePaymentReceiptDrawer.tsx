import {
  closeChatActionDrawer,
  dispatch,
  getAppliedFilters,
  getCurrentChannel,
  getSearchKey,
  getSelectedFilterIds,
  getSelectedFilterValues,
  getWorkspaceId,
  ListInputItemOptions,
  PaymentList,
  useAppSelector,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { isEmpty } from 'lodash';
import { useLocation } from 'react-router-dom';
import { CheckboxNavigate, SHARED_SVGS } from '@zonofi/shared';
import { MessageType } from '@zonofi/common';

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

  const inviteId = currentChannel?.customerId;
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

  const getPaymentsData = async (action: string) => {
    const status = getSelectedIds(ListInputItemOptions.paymentStatus)[0];
    const requestObject = {
      endDate: !isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.endDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 23:59:59`
        : endDate,
      startDate: !isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.startDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 00:00:00`
        : startDate,
      pageNo: pageNo,
      pageSize: pageSize,
      sellerWorkspaceId: workspaceId,
      ...(status ? { status } : []),
      ...(inviteId ? { inviteId } : []),
      includeSettlement: true,
    };
    fetchPayments(requestObject);
    // if (action === 'fetch') {
    //   fetchPayments(requestObject);
    //   fetchPaymentsSummaryData(requestObject);
    // } else if (action === 'search') {
    //   searchPayments({
    //     ...requestObject,
    //     searchKey: searchText,
    //   });
    // } else if (action === 'keyEnter') {
    //   enterPayments({
    //     ...requestObject,
    //     searchKey: searchText,
    //   });
    // } else if (action === 'download') {
    //   downloadPayments({
    //     ...requestObject,
    //     isCsv: true,
    //   });
    // }
  };
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const sendPaymentReceipt = () => {
    const selectedIdOptions = new Set(selectedOptions.map((each) => each?.id));
    let filteredSelectedData: any = [];

    if (paymentsResponse?.data?.payments) {
      filteredSelectedData = paymentsResponse?.data?.payments
        .filter((eachPayment) => selectedIdOptions.has(eachPayment?.id))
        .map((eachPayment) => ({
          // Map to return only specific fields
          paymentId: eachPayment?.paymentRefCode,
          paymentDate: eachPayment?.paymentDate,
          amount: eachPayment?.amountPaid,
          paymentType: eachPayment?.paymentMode,
          invoiceRefCode: eachPayment?.invoices.join(', '),
          paymentRefCode: eachPayment?.paymentRefCode,
        }));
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
        paymentId: (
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
        customerName: {
          companyName: item?.customerName ? item.customerName : '-',
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        typeOfPayment: item?.paymentType ?? '-',
        modeOfPayment: item?.paymentMode ?? '-',
        amount: item?.amountPaid,
        // status: <PaymentStatusTags paymentStatus={item?.status} />,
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
  };
};
