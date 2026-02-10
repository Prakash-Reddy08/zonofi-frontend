import {
  getSearchKey,
  useAppSelector,
  getWorkspaceId,
  getAppliedFilters,
  ListInputItemOptions,
  getSelectedFilterIds,
  dispatch,
  addListInputItems,
} from '@zonofi/seller-rtk-store';
import { store } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLazyGetTurnoverInvoicesQuery } from '@zonofi/graph-ql-store';
import {
  VALIDATION_STATUS_MAP,
  VALIDATION_STATUS_REVERSE_MAP,
} from '../../constants/turnover-validation-status';

export type TurnOverInvoiceStatus = 'Pending' | 'Approved' | 'Rejected';

export type TurnOverInvoiceValidationStatus =
  | 'Parsing the invoice'
  | 'Parsing Failed'
  | 'Distributor Not Found'
  | 'Buyer Not Found'
  | 'Invoice Data Incomplete'
  | 'Duplicate Invoice'
  | 'Products Unmapped'
  | 'Partially Mapped'
  | 'Successful';

// Map database enum values to display names for invoice status
const INVOICE_STATUS_MAP: Record<string, TurnOverInvoiceStatus> = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
};

// Reverse map for filtering - convert display names to database enum values
const INVOICE_STATUS_REVERSE_MAP: Record<TurnOverInvoiceStatus, string> = {
  Pending: 'PENDING',
  Approved: 'APPROVED',
  Rejected: 'REJECTED',
};

export type TurnOverPendingInvoiceListItem = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  submittedByName: string;
  submittedOn: string;
  status: TurnOverInvoiceStatus;
  /** First/primary validation status (for backward compat and single display) */
  validationStatus: TurnOverInvoiceValidationStatus | null;
  /** All validation statuses from invoice_validation_status table */
  validationStatuses: TurnOverInvoiceValidationStatus[];
  distributorName: string;
  distributorContactName: string;
  buyerName: string;
  invoiceSkus: number;
  invoiceAmount: number;
  taxableValue: number | null;
  gst_percentage: number | null;
  gst_amount: number | null;
  discount: number | null;
  secondary_discount: number | null;
  cumulative_discount: number | null;
  discount_amount: number | null;
  cess: number | null;
  approved_rejected_by: string | null;
  remark: string | null;
  contributionSkus: number | null;
  contributionAmount: number | null;
};

// Status filter options (only Pending/Approved/Rejected)
const INVOICE_STATUS_OPTIONS: TurnOverInvoiceStatus[] = [
  'Pending',
  'Approved',
  'Rejected',
];

// Validation status filter options
const VALIDATION_STATUS_OPTIONS: TurnOverInvoiceValidationStatus[] = [
  // 'Parsing the invoice',
  // 'Parsing Failed',
  'Distributor Not Found',
  'Buyer Not Found',
  // 'Invoice Data Incomplete',
  'Duplicate Invoice',
  // 'Products Unmapped',
  // 'Partially Mapped',
  'Successful',
];

interface UseTurnoverInvoicesOptions {
  statusFilter?: TurnOverInvoiceStatus[]; // If provided, filter by these statuses
}

export const useTurnoverPendingInvoices = (
  options?: UseTurnoverInvoicesOptions
) => {
  // CustomHeader uses a shared search key; we "apply" it on Enter.
  const searchText = useAppSelector(getSearchKey) || '';
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getTurnoverInvoices, getTurnoverInvoicesResponse] =
    useLazyGetTurnoverInvoicesQuery();
  const [getTurnoverContributionReq, getTurnoverContributionRes] =
    useLazyGetTurnoverInvoicesQuery();

  // State to track minimum loading time for better UX
  const [isMinimumLoading, setIsMinimumLoading] = useState(false);
  const loadingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Refs to accumulate unique sellers and buyers across all pages
  const accumulatedSellersRef = useRef<Set<string>>(new Set());
  const accumulatedBuyersRef = useRef<Set<string>>(new Set());
  const filterOptionsFetchedKeyRef = useRef<string>('');

  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(moment().format()),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);

  // Initialize status filter options (always use Pending/Approved/Rejected, not Locked/Unlocked)
  useEffect(() => {
    const statusInputItems = INVOICE_STATUS_OPTIONS.map((status) => ({
      id: status,
      value: status,
      selected: false,
    }));

    // Always initialize with correct options to override any previous Locked/Unlocked values
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.turnoverInvoiceStatus,
        inputItems: statusInputItems,
      })
    );
  }, []);

  // Initialize validation status filter options
  useEffect(() => {
    const validationStatusInputItems = VALIDATION_STATUS_OPTIONS.map(
      (status) => ({
        id: status,
        value: status,
        selected: false,
      })
    );

    dispatch(
      addListInputItems({
        key: ListInputItemOptions.turnoverInvoiceValidationStatus,
        inputItems: validationStatusInputItems,
      })
    );
  }, []);

  // Get selected status filters
  const getSelectedStatusFilter = useCallback(() => {
    return getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverInvoiceStatus
    );
  }, [appliedFilters]);

  // Get selected validation status filters
  const getSelectedValidationStatusFilter = useCallback(() => {
    return getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverInvoiceValidationStatus
    );
  }, [appliedFilters]);

  // Get selected seller filters
  const getSelectedSellerFilter = useCallback(() => {
    return getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverInvoiceSeller
    );
  }, [appliedFilters]);

  // Get selected buyer filters
  const getSelectedBuyerFilter = useCallback(() => {
    return getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverInvoiceBuyer
    );
  }, [appliedFilters]);

  // Build GraphQL where clause based on filters
  const buildWhereClause = useCallback(() => {
    const where: Record<string, any> = { workspaceId: { _eq: workspaceId } };

    // Get the latest search text directly from Redux store at execution time
    // This ensures we get the most recent value even if the component hasn't re-rendered
    // due to debounce delay
    const currentState = store.getState();
    const currentSearchText = getSearchKey(currentState) || '';

    // Add status filter from options (e.g., only 'Pending' for pending invoices)
    // Convert display names to database enum values
    if (options?.statusFilter && options.statusFilter.length > 0) {
      const dbStatusValues = options.statusFilter
        .map((status) => INVOICE_STATUS_REVERSE_MAP[status])
        .filter((val) => val !== undefined);
      if (dbStatusValues.length > 0) {
        where.status = { _in: dbStatusValues };
      }
    }

    // Add search filter - search by invoice number, customer name (buyer), and seller name
    // Use currentSearchText from ref to get the latest value
    if (currentSearchText && currentSearchText.trim()) {
      const searchCondition = {
        _or: [
          { invoice_number: { _ilike: `%${currentSearchText.trim()}%` } },
          { buyername: { _ilike: `%${currentSearchText.trim()}%` } },
          { sellername: { _ilike: `%${currentSearchText.trim()}%` } },
        ],
      };

      if (where.status) {
        // Create a new object to avoid reference issues
        where._and = [{ status: { ...where.status } }, searchCondition];
        delete where.status;
      } else {
        Object.assign(where, searchCondition);
      }
    }

    // Add status filter from UI
    // Convert display names to database enum values
    const selectedStatus = getSelectedStatusFilter();
    if (selectedStatus.length > 0) {
      const dbStatusValues = selectedStatus
        .map(
          (status) =>
            INVOICE_STATUS_REVERSE_MAP[status as TurnOverInvoiceStatus]
        )
        .filter((val) => val !== undefined);

      if (dbStatusValues.length > 0) {
        const statusCondition = { status: { _in: dbStatusValues } };

        if (where._and) {
          // Check if there's already a status condition in _and and merge it
          const existingStatusIndex = where._and.findIndex(
            (cond: any) => cond.status
          );
          if (existingStatusIndex >= 0) {
            // Merge with existing status filter
            const existingStatus = where._and[existingStatusIndex].status;
            const existingStatuses = Array.isArray(existingStatus._in)
              ? existingStatus._in
              : [];
            where._and[existingStatusIndex] = {
              status: {
                _in: [...new Set([...existingStatuses, ...dbStatusValues])],
              },
            };
          } else {
            where._and.push(statusCondition);
          }
        } else if (where._or) {
          where._and = [{ _or: where._or }, statusCondition];
          delete where._or;
        } else {
          where.status = { _in: dbStatusValues };
        }
      }
    }

    // Add validation status filter from UI
    const selectedValidationStatus = getSelectedValidationStatusFilter();
    if (selectedValidationStatus.length > 0) {
      // Map display names to enum values
      const enumValues = selectedValidationStatus
        .map(
          (status) =>
            VALIDATION_STATUS_REVERSE_MAP[
              status as TurnOverInvoiceValidationStatus
            ]
        )
        .filter((val) => val !== '');

      if (enumValues.length > 0) {
        // Check if 'Successful' is selected (which corresponds to SUCCESSFUL enum)
        const isSuccessfulSelected =
          selectedValidationStatus.includes('Successful');

        let validationCondition: any;

        if (isSuccessfulSelected && enumValues.length === 1) {
          // If only 'Successful' is selected, include records that either:
          // 1. Have SUCCESSFUL in invoice_validation_status table, OR
          // 2. Have no entries in invoice_validation_status table (i.e., validationStatus is null/empty)
          validationCondition = {
            _or: [
              {
                invoice_validation_status: {
                  validation_status: { _in: enumValues },
                },
              },
              {
                _not: {
                  invoice_validation_status: {},
                },
              },
            ],
          };
        } else if (isSuccessfulSelected && enumValues.length > 1) {
          // If 'Successful' is selected along with other statuses
          const otherEnumValues = enumValues.filter(
            (val) => val !== 'SUCCESSFUL'
          );
          validationCondition = {
            _or: [
              {
                invoice_validation_status: {
                  validation_status: { _in: otherEnumValues },
                },
              },
              {
                _not: {
                  invoice_validation_status: {},
                },
              },
            ],
          };
        } else {
          // For other validation statuses, only check the invoice_validation_status table
          validationCondition = {
            invoice_validation_status: {
              validation_status: { _in: enumValues },
            },
          };
        }

        if (where._and) {
          where._and.push(validationCondition);
        } else if (where._or) {
          where._and = [{ _or: where._or }, validationCondition];
          delete where._or;
        } else {
          Object.assign(where, validationCondition);
        }
      }
    }

    // Add seller filter from UI
    const selectedSellers = getSelectedSellerFilter();
    if (selectedSellers.length > 0) {
      const sellerCondition = { sellername: { _in: selectedSellers } };

      if (where._and) {
        where._and.push(sellerCondition);
      } else if (where._or) {
        where._and = [{ _or: where._or }, sellerCondition];
        delete where._or;
      } else {
        Object.assign(where, sellerCondition);
      }
    }

    // Add buyer filter from UI
    const selectedBuyers = getSelectedBuyerFilter();
    if (selectedBuyers.length > 0) {
      const buyerCondition = { buyername: { _in: selectedBuyers } };

      if (where._and) {
        where._and.push(buyerCondition);
      } else if (where._or) {
        where._and = [{ _or: where._or }, buyerCondition];
        delete where._or;
      } else {
        Object.assign(where, buyerCondition);
      }
    }

    // Add submitted date filter from calendar (filters by created_at - submitted date)
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
      : [];

    // Check if calendarInputItem has valid (non-empty) values
    // When calendar is cleared, calendarInputItem values are set to empty strings
    // selectedDateFilters will be the key (date string) or empty string when cleared
    const hasValidDateFilter =
      !_.isEmpty(selectedDateFilters) &&
      typeof selectedDateFilters === 'string' &&
      selectedDateFilters.trim() !== '';

    // Only apply date filter if user has explicitly selected dates from calendar
    // When cleared, show all records (no date filter)
    // Use dateSelectionRange for the actual date values
    if (hasValidDateFilter && dateSelectionRange) {
      let startDate: string;
      let endDate: string;

      // Use dates from dateSelectionRange state (the actual date range)
      startDate = moment(dateSelectionRange.startDate).format('YYYY-MM-DD');
      endDate = moment(dateSelectionRange.endDate).format('YYYY-MM-DD');

      // Filter by created_at (submitted date) instead of invoice_date
      // Add one day to endDate and use _lt to include the entire end date
      const endDateExclusive = moment(endDate)
        .add(1, 'day')
        .format('YYYY-MM-DD');
      const dateCondition = {
        created_at: {
          _gte: startDate,
          _lt: endDateExclusive,
        },
      };

      if (where._and) {
        where._and.push(dateCondition);
      } else if (where._or) {
        where._and = [{ _or: where._or }, dateCondition];
        delete where._or;
      } else {
        Object.assign(where, dateCondition);
      }
    }

    // Add invoice date filter from filter panel (filters by invoice_date)
    const invoiceDateFilter =
      appliedFilters?.calendarInputItem?.['invoiceDateRange'];
    if (invoiceDateFilter) {
      try {
        const dateRange = JSON.parse(invoiceDateFilter);
        if (dateRange.startDate && dateRange.endDate) {
          const startDate = moment(dateRange.startDate).format('YYYY-MM-DD');
          const endDate = moment(dateRange.endDate).format('YYYY-MM-DD');

          // Add one day to endDate and use _lt to include the entire end date
          const endDateExclusive = moment(endDate)
            .add(1, 'day')
            .format('YYYY-MM-DD');
          const invoiceDateCondition = {
            invoice_date: {
              _gte: startDate,
              _lt: endDateExclusive,
            },
          };

          if (where._and) {
            where._and.push(invoiceDateCondition);
          } else if (where._or) {
            where._and = [{ _or: where._or }, invoiceDateCondition];
            delete where._or;
          } else {
            Object.assign(where, invoiceDateCondition);
          }
        }
      } catch (e) {
        // Invalid date range format, skip
      }
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [
    searchText,
    getSelectedStatusFilter,
    getSelectedValidationStatusFilter,
    getSelectedSellerFilter,
    getSelectedBuyerFilter,
    appliedFilters,
    dateSelectionRange,
    options,
  ]);

  // Build where clause for fetching filter options (excludes seller/buyer filters to get all options)
  const buildFilterOptionsWhereClause = useCallback(() => {
    const where: Record<string, any> = { workspaceId: { _eq: workspaceId } };

    // Add status filter from options (e.g., only 'Pending' for pending invoices)
    if (options?.statusFilter && options.statusFilter.length > 0) {
      const dbStatusValues = options.statusFilter
        .map((status) => INVOICE_STATUS_REVERSE_MAP[status])
        .filter((val) => val !== undefined);
      if (dbStatusValues.length > 0) {
        where.status = { _in: dbStatusValues };
      }
    }

    // Add date filters if they exist (but exclude seller/buyer filters)
    if (dateSelectionRange?.startDate && dateSelectionRange?.endDate) {
      const startDate = moment(dateSelectionRange.startDate).format(
        'YYYY-MM-DD'
      );
      const endDate = moment(dateSelectionRange.endDate).format('YYYY-MM-DD');
      const endDateExclusive = moment(endDate)
        .add(1, 'day')
        .format('YYYY-MM-DD');
      where.created_at = {
        _gte: startDate,
        _lt: endDateExclusive,
      };
    }

    // Add validation status filter (but exclude seller/buyer filters)
    const selectedValidationStatus = getSelectedValidationStatusFilter();
    if (selectedValidationStatus.length > 0) {
      const enumValues = selectedValidationStatus
        .map(
          (status) =>
            VALIDATION_STATUS_REVERSE_MAP[
              status as TurnOverInvoiceValidationStatus
            ]
        )
        .filter((val) => val !== '');

      if (enumValues.length > 0) {
        // Check if 'Successful' is selected (which corresponds to SUCCESSFUL enum)
        const isSuccessfulSelected =
          selectedValidationStatus.includes('Successful');

        if (isSuccessfulSelected && enumValues.length === 1) {
          // If only 'Successful' is selected, include records that either:
          // 1. Have SUCCESSFUL in invoice_validation_status table, OR
          // 2. Have no entries in invoice_validation_status table (i.e., validationStatus is null/empty)
          where._or = [
            {
              invoice_validation_status: {
                validation_status: { _in: enumValues },
              },
            },
            {
              _not: {
                invoice_validation_status: {},
              },
            },
          ];
        } else if (isSuccessfulSelected && enumValues.length > 1) {
          // If 'Successful' is selected along with other statuses
          const otherEnumValues = enumValues.filter(
            (val) => val !== 'SUCCESSFUL'
          );
          where._or = [
            {
              invoice_validation_status: {
                validation_status: { _in: otherEnumValues },
              },
            },
            {
              _not: {
                invoice_validation_status: {},
              },
            },
          ];
        } else {
          // For other validation statuses, only check the invoice_validation_status table
          where.invoice_validation_status = {
            validation_status: { _in: enumValues },
          };
        }
      }
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [
    workspaceId,
    options?.statusFilter,
    dateSelectionRange?.startDate,
    dateSelectionRange?.endDate,
    getSelectedValidationStatusFilter,
  ]);

  // Fetch pending invoices with filters
  const fetchPendingInvoices = useCallback(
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

      getTurnoverInvoices({
        sellerWorkspaceId: workspaceId,
        query: {
          turnoverinvoice: {
            __args: {
              ...(whereClause && { where: whereClause }),
              order_by: [{ created_at: 'desc' }],
              limit: pageSize,
              offset: offset,
            },
            workspaceId: true,
            id: true,
            invoice_number: true,
            invoice_amount: true,
            invoice_date: true,
            submittedby: true,
            status: true,
            validationStatus: true,
            invoice_validation_status: {
              validation_status: true,
            },
            buyername: true,
            customerId: true,
            sellername: true,
            created_at: true,
            updated_at: true,
            taxableValue: true,
            gst_percentage: true,
            gst_amount: true,
            discount: true,
            secondary_discount: true,
            cumulative_discount: true,
            discount_amount: true,
            cess: true,
            approved_rejected_by: true,
            remark: true,
            turnoverinvoice_lines_aggregate: {
              aggregate: {
                count: true,
              },
            },
          },
          turnoverinvoice_aggregate: {
            __args: {
              ...(whereClause && { where: whereClause }),
            },
            aggregate: {
              count: true,
            },
          },
        },
      });

      getTurnoverContributionReq({
        sellerWorkspaceId: workspaceId,
        query: {
          turnoverinvoice: {
            __args: {
              ...(whereClause && { where: whereClause }),
              order_by: [{ created_at: 'desc' }],
              limit: pageSize,
              offset: offset,
            },
            id: true,
            turnoverinvoice_lines_aggregate: {
              __args: {
                where: {
                  scheme_id: { _is_null: false },
                  status: { _eq: 'MAPPED' },
                },
              },
              aggregate: {
                count: true,
                sum: {
                  contribution: true,
                  total_amount: true,
                  total_amount_with_tax: true,
                },
              },
            },
          },
        },
      });
    },
    [workspaceId, pageNo, pageSize, buildWhereClause, getTurnoverInvoices]
  );

  // Fetch invoices on mount and when dependencies change
  useEffect(() => {
    fetchPendingInvoices();
  }, [workspaceId, pageNo, pageSize]);

  // Re-fetch when filters change (including date filters via calendarInputItem)
  useEffect(() => {
    // Reset accumulated sellers and buyers when filters change
    // This ensures filter options reflect the filtered dataset
    accumulatedSellersRef.current.clear();
    accumulatedBuyersRef.current.clear();
    // Reset filter options fetched key so we refetch with new filters
    filterOptionsFetchedKeyRef.current = '';
    fetchPendingInvoices(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedFilters]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  // Use a separate query instance for filter options to avoid overwriting main query
  const [getTurnoverInvoicesForFilters, getTurnoverInvoicesForFiltersResponse] =
    useLazyGetTurnoverInvoicesQuery();

  // Fetch all unique sellers and buyers for filter options (across all pages)
  const fetchFilterOptions = useCallback(() => {
    if (!workspaceId) return;

    const whereClause = buildFilterOptionsWhereClause();

    // Fetch all invoices (with large limit) to get all unique sellers and buyers
    getTurnoverInvoicesForFilters({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          __args: {
            ...(whereClause && { where: whereClause }),
            order_by: [{ created_at: 'desc' }],
            limit: 10000, // Large limit to get all records for filter options
            offset: 0,
          },
          sellername: true,
          buyername: true,
        },
      },
    });
  }, [
    workspaceId,
    buildFilterOptionsWhereClause,
    getTurnoverInvoicesForFilters,
  ]);

  // Fetch filter options on mount and when relevant filters change
  useEffect(() => {
    if (!workspaceId) return;

    // Only fetch filter options when seller/buyer filters are not applied
    // This ensures we get all available options
    const selectedSellers = getSelectedSellerFilter();
    const selectedBuyers = getSelectedBuyerFilter();

    // Skip if seller/buyer filters are applied (we don't need to fetch all options)
    if (selectedSellers.length > 0 || selectedBuyers.length > 0) {
      filterOptionsFetchedKeyRef.current = '';
      return;
    }

    // Create a stable key to track if we've already fetched for these filter conditions
    const statusFilterKey = JSON.stringify(options?.statusFilter || []);
    const dateRangeKey =
      dateSelectionRange?.startDate && dateSelectionRange?.endDate
        ? `${moment(dateSelectionRange.startDate).format('YYYY-MM-DD')}-${moment(dateSelectionRange.endDate).format('YYYY-MM-DD')}`
        : '';
    const validationStatusKey = JSON.stringify(
      getSelectedValidationStatusFilter()
    );
    const filterKey = `${statusFilterKey}-${dateRangeKey}-${validationStatusKey}`;

    // Only fetch if we haven't fetched for these exact filter conditions
    if (filterOptionsFetchedKeyRef.current !== filterKey) {
      filterOptionsFetchedKeyRef.current = filterKey;
      fetchFilterOptions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    workspaceId,
    options?.statusFilter,
    dateSelectionRange?.startDate,
    dateSelectionRange?.endDate,
    // Only include appliedFilters for validation status changes, not for all changes
    // to avoid infinite loops when filter options are populated
  ]);

  // Populate seller and buyer filter options from invoice data
  // Use filter options query response to get all unique sellers and buyers
  const sellerAndBuyerOptions = useMemo(() => {
    // Use filter options query response if available, otherwise use main query response
    const filterOptionsData =
      getTurnoverInvoicesForFiltersResponse?.data?.turnoverinvoice || [];
    const mainQueryData =
      getTurnoverInvoicesResponse?.data?.turnoverinvoice || [];

    // Prefer filter options data (has all records), fallback to main query data
    const invoiceData =
      filterOptionsData.length > 0 ? filterOptionsData : mainQueryData;

    // Extract unique sellers
    const uniqueSellers = _.uniqBy(
      invoiceData
        .map((inv) => inv.sellername)
        .filter((name) => name && name.trim()),
      (name) => name
    ).sort();

    // Extract unique buyers
    const uniqueBuyers = _.uniqBy(
      invoiceData
        .map((inv) => inv.buyername)
        .filter((name) => name && name.trim()),
      (name) => name
    ).sort();

    return { uniqueSellers, uniqueBuyers };
  }, [
    getTurnoverInvoicesForFiltersResponse?.data?.turnoverinvoice,
    getTurnoverInvoicesResponse?.data?.turnoverinvoice,
  ]);

  // Populate filter options only when data changes
  useEffect(() => {
    const { uniqueSellers, uniqueBuyers } = sellerAndBuyerOptions;

    // Populate seller filter options
    if (uniqueSellers.length > 0) {
      const sellerInputItems = uniqueSellers.map((sellerName) => ({
        id: sellerName,
        value: sellerName,
        selected: false,
      }));

      dispatch(
        addListInputItems({
          key: ListInputItemOptions.turnoverInvoiceSeller,
          inputItems: sellerInputItems,
        })
      );
    }

    // Populate buyer filter options
    if (uniqueBuyers.length > 0) {
      const buyerInputItems = uniqueBuyers.map((buyerName) => ({
        id: buyerName,
        value: buyerName,
        selected: false,
      }));

      dispatch(
        addListInputItems({
          key: ListInputItemOptions.turnoverInvoiceBuyer,
          inputItems: buyerInputItems,
        })
      );
    }
  }, [sellerAndBuyerOptions]);

  const handleKeyEnter = useCallback(() => {
    // Force a refetch with the latest search text from Redux
    // buildWhereClause will read directly from store.getState() to get the most recent value
    fetchPendingInvoices(true);
  }, [fetchPendingInvoices]);

  const onClearSearch = useCallback(() => {
    fetchPendingInvoices(true);
  }, [fetchPendingInvoices]);

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const contributionMap = useMemo(() => {
    const map = new Map<string, any>();

    getTurnoverContributionRes?.data?.turnoverinvoice?.forEach((inv) => {
      map.set(inv.id, inv);
    });

    return map;
  }, [getTurnoverContributionRes]);

  const invoices: TurnOverPendingInvoiceListItem[] = useMemo(() => {
    return (getTurnoverInvoicesResponse?.data?.turnoverinvoice || []).map(
      (inv) => {
        const contributionData = contributionMap?.get(inv.id);
        const skuCount =
          inv.turnoverinvoice_lines_aggregate?.aggregate?.count ?? 0;
        const invoiceAmount =
          typeof inv.invoice_amount === 'number'
            ? inv.invoice_amount
            : Number(inv.invoice_amount);

        // Map a single validation status enum to display name
        const mapOneValidationStatus = (
          raw: string | null | undefined
        ): TurnOverInvoiceValidationStatus | null => {
          if (!raw) return null;
          if (VALIDATION_STATUS_MAP[raw]) return VALIDATION_STATUS_MAP[raw];
          if (
            VALIDATION_STATUS_OPTIONS.includes(
              raw as TurnOverInvoiceValidationStatus
            )
          ) {
            return raw as TurnOverInvoiceValidationStatus;
          }
          const normalized = (raw as string)
            .toLowerCase()
            .split('_')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
          if (
            VALIDATION_STATUS_OPTIONS.includes(
              normalized as TurnOverInvoiceValidationStatus
            )
          ) {
            return normalized as TurnOverInvoiceValidationStatus;
          }
          return null;
        };

        // Build validationStatuses from invoice_validation_status table (many per invoice)
        const rawStatuses = Array.isArray(
          (inv as any).invoice_validation_status
        )
          ? (inv as any).invoice_validation_status.map(
              (statusObj: any) => statusObj.validation_status
            )
          : [];
        const validationStatusesDisplay = rawStatuses
          .map(mapOneValidationStatus)
          .filter(
            (
              s: TurnOverInvoiceValidationStatus | null
            ): s is TurnOverInvoiceValidationStatus => s != null
          ) as TurnOverInvoiceValidationStatus[];
        // Deduplicate while preserving order
        const validationStatusesUnique = _.uniq(validationStatusesDisplay);

        // Primary display status: first from new table, or fallback to legacy column
        let validationStatusDisplay: TurnOverInvoiceValidationStatus | null =
          validationStatusesUnique[0] ?? null;
        if (validationStatusDisplay == null && inv.validationStatus) {
          validationStatusDisplay = mapOneValidationStatus(
            inv.validationStatus
          );
        }

        // Map database enum status to display name
        let statusDisplay: TurnOverInvoiceStatus = 'Pending';
        if (inv.status) {
          if (INVOICE_STATUS_MAP[inv.status]) {
            statusDisplay = INVOICE_STATUS_MAP[inv.status];
          } else {
            // If it's already a display name, use it directly
            if (
              INVOICE_STATUS_OPTIONS.includes(
                inv.status as TurnOverInvoiceStatus
              )
            ) {
              statusDisplay = inv.status as TurnOverInvoiceStatus;
            }
          }
        }

        return {
          id: inv.id,
          invoiceNumber: inv.invoice_number ?? '-',
          invoiceDate: inv.invoice_date
            ? moment(inv.invoice_date).format('DD/MM/YYYY')
            : '-',
          submittedByName: (inv.submittedby || inv.sellername) ?? '-',
          submittedOn: inv.created_at
            ? moment(inv.created_at).format('DD/MM/YY')
            : '-',
          status: statusDisplay,
          validationStatus: validationStatusDisplay,
          validationStatuses: validationStatusesUnique,
          distributorName: inv.sellername ?? '-',
          distributorContactName: inv.submittedby ?? '-',
          buyerName: inv.buyername ?? '-',
          invoiceSkus: skuCount,
          invoiceAmount: Number.isFinite(invoiceAmount) ? invoiceAmount : 0,
          taxableValue: inv.taxableValue ?? null,
          gst_percentage: inv.gst_percentage ?? null,
          gst_amount: inv.gst_amount ?? null,
          discount: inv.discount ?? null,
          secondary_discount: inv.secondary_discount ?? null,
          cumulative_discount: inv.cumulative_discount ?? null,
          discount_amount: inv.discount_amount ?? null,
          cess: inv.cess ?? null,
          approved_rejected_by: inv.approved_rejected_by ?? null,
          remark: inv.remark ?? null,
          contributionSkus:
            contributionData?.turnoverinvoice_lines_aggregate?.aggregate
              ?.count ?? 0,
          contributionAmount: (() => {
            const sumAgg =
              contributionData?.turnoverinvoice_lines_aggregate?.aggregate?.sum;
            if (!sumAgg) return 0;
            // Match invoice details: use contribution (custom) when available, else line total
            const contributionSum = sumAgg.contribution;
            return contributionSum != null
              ? Number(contributionSum)
              : Number(sumAgg.total_amount_with_tax) ||
                  Number(sumAgg.total_amount) ||
                  0;
          })(),
        };
      }
    );
  }, [getTurnoverInvoicesResponse, contributionMap]);

  const totalCount =
    getTurnoverInvoicesResponse?.data?.turnoverinvoice_aggregate?.aggregate
      ?.count ?? invoices.length;

  const startRecord = totalCount === 0 ? 0 : (pageNo - 1) * pageSize + 1;
  const endRecord =
    totalCount === 0
      ? 0
      : Math.min(startRecord + invoices.length - 1, totalCount);

  return {
    // table list (no JSX)
    invoices,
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
    navigate,
    dateSelectionRange,
    setDateSelectionRange,
    openCalender,
    setOpenCalender,
    isLoading:
      Boolean(getTurnoverInvoicesResponse?.isLoading) || isMinimumLoading,
    isError: Boolean(getTurnoverInvoicesResponse?.isError),
  };
};
