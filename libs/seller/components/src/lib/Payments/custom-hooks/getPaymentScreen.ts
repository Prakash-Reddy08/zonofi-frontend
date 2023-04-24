import { ParamListBase, RouteProp } from '@react-navigation/native';
import { AxiosResponse } from 'axios';
import _ from 'lodash';
//todo
import moment from 'moment-timezone';
import React from 'react';
import { mapSummaryStatusToInitialIdPayment } from '../helpers';

// removed seller store

// import {
//   PaymentsTransactionsEntity,
//   PaymentsTransactionsPayloadProps,
//   PaymentsTransactionsResponse,
// } from '@zonofi/seller-store';
import {
  PaymentAsyncStateStatus,
  PaymentsDateFilterOption,
} from '../types/enums';
import { getFiscalDates } from '../../Home/helpers';

const usePaymentPage = (
  date: {
    startDate: string;
    endDate: string;
  },
  route: RouteProp<ParamListBase, string>,
  sortValue: {
    sortDirection: string;
    sortBy: string;
  },
  searchText: string,
  searchDate: string,
  pageNo: number,
  sellerWorkspaceId: string,
  pageLimit: number
) => {
  // const getInvoiceRecords = async (
  //   setRecordRanges: (
  //     value: React.SetStateAction<{
  //       startRecord: number;
  //       endRecord: number;
  //       totalRecords: number;
  //     }>
  //   ) => void,
    // setPageLimit: (value: React.SetStateAction<number>) => void,
    // setFetchInvoiceRecordsLoading: (
    //   value: React.SetStateAction<{
    //     loading: boolean;
    //     error: string;
    //   }>
    // ) => void,
    // selectedStatusId: string,
    // setTableData: (
    //   value: React.SetStateAction<PaymentsTransactionsEntity[]>
    // ) => void,
  //   getPaymentInvoiceRecords: (
  //     payload: PaymentsTransactionsPayloadProps
  //   ) => Promise<AxiosResponse<PaymentsTransactionsResponse>>
  // ) => {
  //   let requestObject: PaymentsTransactionsPayloadProps = {
  //     endDate: date.endDate,
  //     startDate: date.startDate,
  //     pageNo: pageNo,
  //     pageSize: 20,
  //     sellerWorkspaceId: sellerWorkspaceId,
  //     inviteId: '',
  //     status: '',
  //     searchKey: searchText,
  //   };

  //   const response = await getPaymentInvoiceRecords(requestObject);

  //   if (response) {
  //     if (response.status === PaymentAsyncStateStatus.SUCCESS) {
  //       if (response.data) {
  //         if (response.data.total < 20) {
  //           setRecordRanges({
  //             endRecord: response.data.total,
  //             startRecord: response.data.startRecord,
  //             totalRecords: response.data.total,
  //           });
  //         } else {
  //           setRecordRanges({
  //             endRecord: response.data.endRecord,
  //             startRecord: response.data.startRecord,
  //             totalRecords: response.data.total,
  //           });
  //         }
  //         const pageLimit = response.data.total / 20;
  //         setPageLimit(pageLimit);
  //         if (_.isEmpty(response.data.payments)) {
  //           setFetchInvoiceRecordsLoading({
  //             error: 'You do not have any invoices.',
  //             loading: false,
  //           });
  //           setTableData(response.data.payments);
  //         } else {
  //           setTableData(response.data.payments);
  //           if (response.data.total < 20) {
  //             setRecordRanges({
  //               endRecord: response.data.total,
  //               startRecord: response.data.startRecord,
  //               totalRecords: response.data.total,
  //             });
  //           } else {
  //             setRecordRanges({
  //               endRecord: response.data.endRecord,
  //               startRecord: response.data.startRecord,
  //               totalRecords: response.data.total,
  //             });
  //           }
  //           const pageLimit = response.data.total / 20;
  //           setPageLimit(pageLimit);
  //           setFetchInvoiceRecordsLoading({
  //             error: '',
  //             loading: false,
  //           });
  //         }
  //       }
  //     } else {
  //       setFetchInvoiceRecordsLoading({
  //         error: 'We are facing some problem to fetch your data',
  //         loading: false,
  //       });
  //     }
  //   } else {
  //     setFetchInvoiceRecordsLoading({
  //       loading: false,
  //       error: 'There seems to  be some problem',
  //     });
  //   }
  // };

  const previosPage = (
    pageNo: number,
    setPageNo: (value: React.SetStateAction<number>) => void
  ) => {
    if (pageNo > 1) {
      setPageNo(pageNo - 1);
    }
  };

  const nextPage = (
    pageNo: number,
    pageLimit: number,
    setPageNo: (value: React.SetStateAction<number>) => void
  ) => {
    if (pageNo < pageLimit) {
      setPageNo(pageNo + 1);
    }
  };

  const getSelectedDate = (
    selectedDateId: string,
    setOpenDateRangePickerModal: (value: React.SetStateAction<boolean>) => void,
    updatePaymentsFilterInfo: (
      startDate: string,
      endDate: string,
      selecteId: string
    ) => void,
    openDateRangePickerModal: boolean
  ) => {
    switch (selectedDateId) {
      case PaymentsDateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case PaymentsDateFilterOption.This_Month:
        updatePaymentsFilterInfo(
          moment().startOf('month').format('DD/MM/YYYY').toString(),
          moment().endOf('month').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Quarter:
        updatePaymentsFilterInfo(
          moment().startOf('quarter').format('DD/MM/YYYY').toString(),
          moment().endOf('quarter').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Year:
        updatePaymentsFilterInfo(
          moment(getFiscalDates().thisFiscalStart, 'YYYY-MM-DD').format(
            'DD/MM/YYYY'
          ),
          moment(getFiscalDates().thisFiscalEnd, 'YYYY-MM-DD').format(
            'DD/MM/YYYY'
          ),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Week:
        updatePaymentsFilterInfo(
          moment().startOf('week').format('DD/MM/YYYY').toString(),
          moment().endOf('week').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.Yesterday:
        updatePaymentsFilterInfo(
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.Today:
        updatePaymentsFilterInfo(
          moment().format('DD/MM/YYYY'),
          moment().format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      default:
        break;
    }
  };

  const navigateToFilterPathName = (
    paymentStatus: string,
    startDate: string,
    endDate: string,
    linkTo: (path: string) => void,
    selectedId: string
  ) => {
    console.log('navigateToFilter', startDate, endDate);
    const dateString = `?startDate=${moment(startDate, 'DDMMYYYY').format(
      'DDMMYYYY'
    )}&endDate=${moment(endDate, 'DDMMYYYY').format(
      'DDMMYYYY'
    )}&labelId=${selectedId}`;
    const initialId = mapSummaryStatusToInitialIdPayment(paymentStatus);
    window.history.pushState(
      {},
      '',
      `/admin/payments/invoices/${initialId}${dateString}`
    );
  };
  return {
    // getInvoiceRecords,
    previosPage,
    nextPage,
    getSelectedDate,
    navigateToFilterPathName,
  };
};

export default usePaymentPage;
