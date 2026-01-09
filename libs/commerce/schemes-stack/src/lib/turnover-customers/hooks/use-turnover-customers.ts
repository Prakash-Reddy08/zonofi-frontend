import {
  getSearchKey,
  useAppSelector,
  getWorkspaceId,
  getAppliedFilters,
} from '@zonofi/seller-rtk-store';
import { CFA_COMMERCE_ROUTES_VARIABLES } from '@zonofi/shared';
import moment from 'moment';
import { useEffect, useMemo, useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLazyGetTurnoverCustomersQuery } from '@zonofi/graph-ql-store';
import _ from 'lodash';

export type TurnOverCustomerListItem = {
  id: string;
  customerName: string;
  contactName: string;
  totalInvoices: number;
  totalInvoicesAmount: number;
  schemeSKUs: number;
  contributionAmount: number;
  appliedSchemes: number;
};

export const useTurnoverCustomers = () => {
  // CustomHeader uses a shared search key; we "apply" it on Enter.
  const searchText = useAppSelector(getSearchKey) || '';
  const [appliedSearch, setAppliedSearch] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const workspaceId = useAppSelector(getWorkspaceId);
  const navigate = useNavigate();

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [getTurnoverCustomers, getTurnoverCustomersResponse] =
    useLazyGetTurnoverCustomersQuery();

  // State to track minimum loading time for better UX
  const [isMinimumLoading, setIsMinimumLoading] = useState(false);
  const loadingTimerRef = useRef<NodeJS.Timeout | null>(null);

  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(moment().format()),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);

  const handleKeyEnter = () => {
    setAppliedSearch(searchText.trim());
    setPageNo(1);
  };

  const onClearSearch = () => {
    setAppliedSearch('');
    setPageNo(1);
  };

  useEffect(() => {
    // If user clears the input, also clear applied search.
    if (!searchText?.trim()) {
      setAppliedSearch('');
      setPageNo(1);
    }
  }, [searchText]);

  // Build GraphQL where clause based on filters
  const buildWhereClause = useCallback(() => {
    const where: Record<string, any> = {};

    // Add workspace filter
    if (workspaceId) {
      where.workspaceId = { _eq: workspaceId };
    }

    // Add search filter - search by customer name and company name
    // Use appliedSearch which is set when user presses Enter
    if (appliedSearch && appliedSearch.trim()) {
      const searchCondition = {
        _or: [
          { customer_name: { _ilike: `%${appliedSearch.trim()}%` } },
          { company_name: { _ilike: `%${appliedSearch.trim()}%` } },
        ],
      };

      if (where.workspaceId) {
        where._and = [
          { workspaceId: { ...where.workspaceId } },
          searchCondition,
        ];
        delete where.workspaceId;
      } else {
        Object.assign(where, searchCondition);
      }
    }

    // Add date filter from calendar (if needed in the future)
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
      : [];

    // Use dateSelectionRange if calendarInputItem is empty (default dates)
    if (!_.isEmpty(selectedDateFilters) || dateSelectionRange) {
      let startDate: string;
      let endDate: string;

      if (!_.isEmpty(selectedDateFilters)) {
        const dateRange = selectedDateFilters as any;
        startDate = moment(
          dateRange.startDate || dateSelectionRange.startDate
        ).format('YYYY-MM-DD');
        endDate = moment(
          dateRange.endDate || dateSelectionRange.endDate
        ).format('YYYY-MM-DD');
      } else {
        startDate = moment(dateSelectionRange.startDate).format('YYYY-MM-DD');
        endDate = moment(dateSelectionRange.endDate).format('YYYY-MM-DD');
      }

      // Note: turnover_customer table doesn't have date fields directly
      // If date filtering is needed, it should be done via related tables
      // For now, we'll skip date filtering on customers
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [appliedSearch, appliedFilters, dateSelectionRange, workspaceId]);

  // Fetch customers with filters
  const fetchCustomers = useCallback(
    (resetPage = false) => {
      if (!workspaceId) return;

      // Clear any existing timer
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }

      // Set minimum loading state to true
      setIsMinimumLoading(true);

      // Set minimum loading time (500ms) so users can see the loader
      loadingTimerRef.current = setTimeout(() => {
        setIsMinimumLoading(false);
        loadingTimerRef.current = null;
      }, 500) as unknown as NodeJS.Timeout;

      const currentPage = resetPage ? 1 : pageNo;
      if (resetPage) {
        setPageNo(1);
      }

      const offset = (currentPage - 1) * pageSize;
      const whereClause = buildWhereClause();

      getTurnoverCustomers({
        sellerWorkspaceId: workspaceId,
        query: {
          turnover_customer: {
            __args: {
              ...(whereClause && { where: whereClause }),
              order_by: [{ customer_name: 'asc' }],
              limit: pageSize,
              offset: offset,
            },
            id: true,
            customer_id: true,
            customer_name: true,
            company_name: true,
            total_invoice: true,
            total_invoice_amount: true,
            scheme_sku_count: true,
            contribution_amount: true,
            scheme_count: true,
            workspaceId: true,
          },
          turnover_customer_aggregate: {
            __args: {
              ...(whereClause && { where: whereClause }),
            },
            aggregate: {
              count: true,
            },
          },
        },
      });
    },
    [workspaceId, pageNo, pageSize, buildWhereClause, getTurnoverCustomers]
  );

  // Fetch customers on mount and when dependencies change
  useEffect(() => {
    fetchCustomers();
  }, [workspaceId, pageNo, pageSize]);

  // Re-fetch when filters change
  useEffect(() => {
    fetchCustomers(true);
  }, [appliedFilters, appliedSearch]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  // Transform GraphQL response to TurnOverCustomerListItem
  const customers = useMemo(() => {
    const data = getTurnoverCustomersResponse?.data?.turnover_customer || [];
    return data.map((customer) => ({
      id: customer.id || customer.customer_id,
      customerName: customer.customer_name || '-',
      contactName: customer.company_name || '-',
      totalInvoices: customer.total_invoice || 0,
      totalInvoicesAmount: customer.total_invoice_amount || 0,
      schemeSKUs: customer.scheme_sku_count || 0,
      contributionAmount: Number(customer.contribution_amount) || 0,
      appliedSchemes: customer.scheme_count || 0,
    }));
  }, [getTurnoverCustomersResponse?.data]);

  const totalCount =
    getTurnoverCustomersResponse?.data?.turnover_customer_aggregate?.aggregate
      ?.count || 0;
  const startRecord = (pageNo - 1) * pageSize + 1;
  const endRecord = Math.min(pageNo * pageSize, totalCount);

  const isLoading = getTurnoverCustomersResponse.isLoading || isMinimumLoading;

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const onViewCustomer = (customerId: string) => {
    navigate(
      CFA_COMMERCE_ROUTES_VARIABLES.TURNOVER_CUSTOMERS_DETAILS(customerId)
    );
  };

  return {
    // raw list (no JSX)
    customers,

    // search + pagination (for CustomHeader)
    handleKeyEnter,
    onClearSearch,
    pageNo,
    pageSize,
    setPageNo,
    onSelectPageSize,
    totalCount,
    startRecord,
    endRecord,
    isSearchEntered: Boolean(appliedSearch),
    onViewCustomer,
    dateSelectionRange,
    setDateSelectionRange,
    openCalender,
    setOpenCalender,
    isLoading,
  };
};
