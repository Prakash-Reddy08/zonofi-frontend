import {
  ColumnConfig,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  InvoiceRequest,
  ListInputItemOptions,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useGrowCustomerInvoices = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');
  const loggedInUserType = useGetLoggedInUserType();

  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);

  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [sortBy, setSortBy] = useState('invoiceDate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const getSelectedIds = (key: ListInputItemOptions) =>
    getSelectedFilterIds(appliedFilters, key);

  const [openCalender, setOpenCalender] = useState(false);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const [fetchInvoicesAPI, fetchInvoicesAPIResponse] =
    useLazyGetInvoiceListQuery();

  const endDate = `${moment(
    new Date(moment().format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 23:59:59`;

  const startDate = `${moment(
    new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 00:00:00`;

  const columnConfig: Record<string, ColumnConfig> = {
    invoiceNumberDate: {
      name: 'Invoice No. & Date',
      isComponent: true,
    },
    dueDate: {
      name: 'Due Date',
      sortField: 'dueDate',
      alignment: 'flex-end',
    },
    customerName: {
      name: 'Customer Name',
      isComponent: true,
    },
    invoiceAmount: {
      name: 'Invoice Amount',
      sortField: 'invoiceAmount',
      alignment: 'flex-end',
    },
    status: {
      name: 'Status',
      isComponent: true,
    },
  };

  const fetchInvoiceAPIFn = (isSearch: boolean) => {
    const invoiceStatus = getSelectedIds(ListInputItemOptions.invoiceStatus)[0];
    let requestObject: InvoiceRequest = {
      endDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.endDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 23:59:59`
        : endDate,
      startDate: !_.isEmpty(selectedDateFilters)
        ? `${moment(dateSelectionRange?.startDate, 'DD/MM/YYYY').format(
            'YYYY-MM-DD'
          )} 00:00:00`
        : startDate,
      pageNo: isSearch ? 1 : pageNo,
      ...(isSearch ? { searchKey: searchText ?? '' } : {}),
      pageSize,
      sortBy: sortBy,
      sortDirection: sortDirection,
      ...(invoiceStatus ? { invoiceStatus } : []),
      workspaceId: workspaceId,
      ...(loggedInUserType === 'distributor'
        ? { inviteId: customerId ?? '' }
        : []),
      dispatchFilter: _.isEmpty(invoiceStatus),
    };

    if (invoiceStatus?.length > 0) {
      requestObject = {
        invoiceStatus,
        ...requestObject,
      };
    }

    fetchInvoicesAPI(requestObject);
  };
  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  useEffect(() => {
    fetchInvoiceAPIFn(false);
  }, [pageNo, sortBy, sortDirection, pageSize, workspaceId, appliedFilters]);

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    fetchInvoicesAPIResponse,
    columnConfig,
    fetchInvoiceAPIFn,
    loggedInUserType,
    dateSelectionRange,
    setDateSelectionRange,
    setOpenCalender,
    openCalender,
  };
};
