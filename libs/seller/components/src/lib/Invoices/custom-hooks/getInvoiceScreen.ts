import { ParamListBase, RouteProp } from '@react-navigation/native';
import { AxiosResponse } from 'axios';
import _ from 'lodash';
import moment from 'moment-timezone';
import React from 'react';
import {
  InvoicesEntity,
  PaymentInvoices,
  PaymentInvoicesPayloadProps,
} from '@zonofi/seller-store';
import {
  mapSummaryStatusToInitialIdInvoice,
  splitStrToKeyValuePairInvoice,
} from '../helpers/helpers';
import {
  InvoiceAsyncStateStatus,
  InvoicesDateFilterOption,
} from '../types/enum';

const useInvoicePage = (
  date: {
    startDate: string;
    endDate: string;
  },
  route: RouteProp<ParamListBase, string>,
  sortValue: {
    sortDirection: string;
    sortBy: string;
  },
  searchDocText: {
    text: string;
    type: string;
  },
  searchCustomerText: {
    text: string;
    type: string;
  },
  searchDate: string,
  pageNo: number,
  workspaceId: string,
  pageLimit: number,
  customerCode: string[],
  customerIds: string[],
  customerGroupId: string[],
  pendingAmount: string,
  pendingAmountOperation: string
) => {
  const getInvoiceRecords = async (
    setRecordRanges: (
      value: React.SetStateAction<{
        startRecord: number;
        endRecord: number;
        totalRecords: number;
      }>
    ) => void,
    setFetchInvoiceRecordsLoading: (
      value: React.SetStateAction<{
        loading: boolean;
        error: string;
      }>
    ) => void,
    selectedStatusId: string,
    setTableData: (value: React.SetStateAction<InvoicesEntity[]>) => void,
    getPaymentInvoiceRecords: (
      payload: PaymentInvoicesPayloadProps
    ) => Promise<AxiosResponse<PaymentInvoices>>
  ) => {
    const routeNameToCode = (routeName: string) => {
      switch (routeName) {
        case 'all':
          return '';
        case 'paid':
          return 'PD';
        case 'unPaid':
          return 'UD';
        case 'overDue':
          return 'OD';
        default:
          return '';
      }
    };

    const routeName = mapSummaryStatusToInitialIdInvoice(selectedStatusId);
    const searchDocString = `${searchDocText.type}: ${searchDocText.text}`;
    const searchCustomerString = `${searchCustomerText.type}: ${searchCustomerText.text}`;
    const searchDocObject = splitStrToKeyValuePairInvoice(searchDocString);
    const searchCustomerObject =
      splitStrToKeyValuePairInvoice(searchCustomerString);
    let requestObject: PaymentInvoicesPayloadProps = {
      endDate: `${moment(date.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      startDate: `${moment(date.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,

      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortValue.sortBy,
      sortDirection: sortValue.sortDirection,
      workspaceId: workspaceId,
    };

    if (routeNameToCode(routeName)) {
      requestObject.invoiceStatus = routeNameToCode(routeName);
    }

    if (
      (searchDocText.text && searchDocText.type) ||
      (searchCustomerText.text && searchCustomerText.type)
    ) {
      requestObject = {
        ...searchDocObject,
        ...searchCustomerObject,
        ...requestObject,
      };
    } else if (searchDate) {
      requestObject = { invoiceDate: searchDate, ...requestObject };
    }
    if (customerCode?.length > 0) {
      requestObject = { customerCode: customerCode, ...requestObject };
    }
    if (customerGroupId?.length > 0) {
      requestObject = { customerGroupId: customerGroupId, ...requestObject };
    }
    if (customerIds?.length > 0) {
      requestObject = { customerIds: customerIds, ...requestObject };
    }
    if (pendingAmount?.length > 0) {
      requestObject = { pendingAmount: pendingAmount, ...requestObject };
    }
    if (pendingAmountOperation?.length > 0) {
      requestObject = {
        pendingAmountOperation: pendingAmountOperation,
        ...requestObject,
      };
    }

    console.log(requestObject, searchDate);

    const response = await getPaymentInvoiceRecords(requestObject);

    if (response) {
      if (response.status === InvoiceAsyncStateStatus.SUCCESS) {
        if (response.data) {
          if (response.data.totalInvoices < 20) {
            setRecordRanges({
              endRecord: response.data.totalInvoices,
              startRecord: response.data.startRecord,
              totalRecords: response.data.totalInvoices,
            });
          } else {
            setRecordRanges({
              endRecord: response.data.endRecord,
              startRecord: response.data.startRecord,
              totalRecords: response.data.totalInvoices,
            });
          }
          if (_.isEmpty(response.data.invoices)) {
            setFetchInvoiceRecordsLoading({
              error: 'You do not have any invoices.',
              loading: false,
            });
            setTableData(response.data.invoices);
          } else {
            setTableData(response.data.invoices);
            if (response.data.totalInvoices < 20) {
              setRecordRanges({
                endRecord: response.data.totalInvoices,
                startRecord: response.data.startRecord,
                totalRecords: response.data.totalInvoices,
              });
            } else {
              setRecordRanges({
                endRecord: response.data.endRecord,
                startRecord: response.data.startRecord,
                totalRecords: response.data.totalInvoices,
              });
            }
            setFetchInvoiceRecordsLoading({
              error: '',
              loading: false,
            });
          }
        }
      } else {
        setFetchInvoiceRecordsLoading({
          error: 'We are facing some problem to fetch your data',
          loading: false,
        });
      }
    } else {
      setFetchInvoiceRecordsLoading({
        loading: false,
        error: 'There seems to  be some problem',
      });
    }
  };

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
    // setDate: (
    //   value: React.SetStateAction<{
    //     startDate: string;
    //     endDate: string;
    //   }>,
    // ) => void,
    updateInvoiceFilterInfo: (
      startDate: string,
      endDate: string,
      selecteId: string
    ) => void,
    openDateRangePickerModal: boolean,
    currentFY: any
  ) => {
    switch (selectedDateId) {
      case InvoicesDateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case InvoicesDateFilterOption.This_Month:
        updateInvoiceFilterInfo(
          moment().startOf('month').format('DD/MM/YYYY').toString(),
          moment().endOf('month').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.This_Quarter:
        updateInvoiceFilterInfo(
          moment().startOf('quarter').format('DD/MM/YYYY').toString(),
          moment().endOf('quarter').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.This_Year:
        updateInvoiceFilterInfo(
          moment()
            .set({ year: currentFY.startYear, month: 3 })
            .startOf('month')
            .format('DD/MM/YYYY')
            .toString(),
          moment()
            .set({ year: currentFY.endYear, month: 2 })
            .endOf('month')
            .format('DD/MM/YYYY')
            .toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.This_Week:
        updateInvoiceFilterInfo(
          moment().startOf('week').format('DD/MM/YYYY').toString(),
          moment().endOf('week').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.Yesterday:
        updateInvoiceFilterInfo(
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case InvoicesDateFilterOption.Today:
        updateInvoiceFilterInfo(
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
    const dateString = `?startDate=${moment(startDate, 'DD/MM/YYYY').format(
      'DDMMYYYY'
    )}&endDate=${moment(endDate, 'DD/MM/YYYY').format(
      'DDMMYYYY'
    )}&labelId=${selectedId}`;
    const initialId = mapSummaryStatusToInitialIdInvoice(paymentStatus);
    window.history.pushState(
      {},
      '',
      `/admin/payments/invoices/${initialId}${dateString}`
    );
  };
  return {
    getInvoiceRecords,
    previosPage,
    nextPage,
    getSelectedDate,
    navigateToFilterPathName,
  };
};

export default useInvoicePage;
