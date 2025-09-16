import React, { useEffect, useState } from 'react';
import {
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  OrderData,
  useAppSelector,
  useGetLoggedInUserType,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import {
  useReactTableCell,
  UseTableConfigSelector,
} from '@zonofi/seller-utilities';
import { SHARED_SVGS } from '@zonofi/shared';
import moment from 'moment';
import _ from 'lodash';
import './grow-customer-orders.scss';

export const useGrowCustomerOrders = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id') ?? '';
  const currentDate = new Date(moment().format());
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceId = useAppSelector(getWorkspaceId);
  const columnConfig = UseTableConfigSelector('Orders');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const searchText = useAppSelector(getSearchKey);
  const getSelectedIds = (key: ListInputItemOptions) =>
    getSelectedFilterIds(appliedFilters, key);

  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };

  const defaultInitialDates = {
    startDate:
      loggedInUserType?.toLowerCase() === 'distributor'
        ? new Date(moment().subtract(30, 'days').format())
        : new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(addDays(currentDate)),
  };

  const [ordersList, setOrdersList] = useState<OrderData[]>([]);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [sortBy, setSortBy] = useState('orderDate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);
  const [fetchOrdersListReq, fetchOrdersListRes] = useListOrdersMutation();

  const startDate = moment(defaultInitialDates.startDate).format().toString();
  const endDate = moment(defaultInitialDates.endDate).format().toString();

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'WaitingForCNF':
        return 'WAITING FOR CNF';
      default:
        return status;
    }
  };

  const columnsPrincipal = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const columnDistributor = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const columns =
    loggedInUserType !== 'principal' ? columnDistributor : columnsPrincipal;

  const fetchOrderList = (isSearch: boolean) => {
    fetchOrdersListReq({
      params: {
        workspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        customerId: customerId,
        pageNo: isSearch ? 1 : pageNo,
        pageSize: pageSize,
        skip: pageNo,
        sortBy: sortBy,
        ...(isSearch ? { searchKeyword: searchText ?? '' } : {}),
        sortDirection: sortDirection,
        includeInvoice: true,
        startDate: !_.isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange?.startDate).format().toString()
          : startDate,
        endDate: !_.isEmpty(selectedDateFilters)
          ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
          : endDate,
        filterModel: {
          headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: getSelectedIds(ListInputItemOptions.orderStatus),
          customerIds: [customerId],
          importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
          tagIds: getSelectedIds(ListInputItemOptions.Ztag)?.map((tagId) =>
            Number(tagId)
          ),
          sourceFilter:
            getSelectedIds(ListInputItemOptions.sourceFilter)?.[0] ?? '',
        },
      },
    });
  };

  useEffect(() => {
    fetchOrderList(false);
  }, [
    customerId,
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
    workspaceId,
    dateSelectionRange,
    appliedFilters,
  ]);

  useEffect(() => {
    if (fetchOrdersListRes?.isSuccess) {
      const data = fetchOrdersListRes?.data?.order ?? [];
      setOrdersList(data);
    }
  }, [fetchOrdersListRes]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange(defaultInitialDates);
    }
  }, []);

  return {
    columns,
    getStatus,
    isLoading: fetchOrdersListRes?.isLoading,
    ordersData: fetchOrdersListRes?.data,
    ordersList,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    setDateSelectionRange,
    dateSelectionRange,
    setOpenCalender,
    openCalender,
    fetchOrderList,
  };
};
