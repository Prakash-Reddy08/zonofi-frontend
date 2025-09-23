import { getFormattedAmount } from '@zonofi/common';
import {
  ColumnConfig,
  getAppliedFilters,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  useAppSelector,
  useGetCustomerLedgerMutation,
} from '@zonofi/seller-rtk-store';
import { getLedgerDocType } from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useGrowCustomerLedger = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const defaultDateRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [sortBy, setSortBy] = useState('transactionDate');
  const [sortDirection, setSortDirection] = useState('DESC');

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultDateRange);
  const [openCalender, setOpenCalender] = useState(false);

  const [fetchLedgersAPI, fetchLedgersAPIResponse] =
    useGetCustomerLedgerMutation();

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const columnConfig: Record<string, ColumnConfig> = {
    docNumber: {
      name: 'Document Number',
    },
    date: {
      name: 'Date',
      sortField: 'transactionDate',
    },
    docType: {
      name: 'Document Type',
    },
    credited: {
      name: 'Credited',
      sortField: 'credited',
      alignment: 'flex-end',
      color: '#249F6C',
    },
    debited: {
      name: 'Debited',
      alignment: 'flex-end',
      sortField: 'debited',
      color: '#DD360C',
    },
    balance: {
      name: 'Balance',
      sortField: 'balance',
    },
  };
  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const fetchLeaderAPIFn = (isSearch: boolean) => {
    const formattedStartDate = moment(dateSelectionRange.startDate).format(
      'YYYY-MM-DD'
    );
    const formattedEndDate = moment(dateSelectionRange.endDate).format(
      'YYYY-MM-DD'
    );

    fetchLedgersAPI({
      sellerWorkspaceId: workspaceId,
      pageNo: isSearch ? 1 : pageNo,
      pageSize: pageSize,
      sortBy: sortBy,
      sortDirection: sortDirection,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
      inviteId: customerId || '',
      filter: JSON.stringify({
        transactionType: getSelectedIds(
          ListInputItemOptions.ledgerTransactionType
        ),
      }),
    });
  };

  useEffect(() => {
    fetchLeaderAPIFn(false);
  }, [
    pageNo,
    sortBy,
    sortDirection,
    pageSize,
    workspaceId,
    sortBy,
    dateSelectionRange,
    appliedFilters,
  ]);
  const getRowCellDataMap = () => {
    return fetchLedgersAPIResponse?.data?.partyAccountBook?.map((ledger) => {
      return {
        docNumber: ledger?.docNumber,
        date: ledger?.transactionDate
          ? moment(ledger?.transactionDate).format('DD/MM/YYYY')
          : '-',
        docType: getLedgerDocType(ledger?.transactionType),
        credited: getFormattedAmount(ledger?.creditAmount),
        debited: getFormattedAmount(ledger?.debitAmount),
        balance: getFormattedAmount(ledger?.balance),
      };
    });
  };

  return {
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    setSortBy,
    sortDirection,
    setSortDirection,
    columnConfig,
    getRowCellDataMap,
    fetchLedgersAPIResponse,
    dateSelectionRange,
    setDateSelectionRange,
    openCalender,
    setOpenCalender,
    fetchLeaderAPIFn,
  };
};
