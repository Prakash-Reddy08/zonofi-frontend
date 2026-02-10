import { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { useParams } from 'react-router-dom';
import {
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
  getAppliedFilters,
  getSelectedFilterIds,
  ListInputItemOptions,
  dispatch,
  addListInputItems,
  updateAppliedFilters,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import {
  useLazyGetTurnoverCustomerDetailsQuery,
  useLazyGetTurnoverCustomerSchemesQuery,
  useLazyGetTurnoverCustomerInvoicesQuery,
  useLazyGetTurnoverCustomersQuery,
  useLazyGetTurnoverInvoicesQuery,
  useGetWorkspaceSlabsQuery,
} from '@zonofi/graph-ql-store';
import moment from 'moment';
import { SHARED_SVGS } from '@zonofi/shared';
import { TurnOverInvoiceValidationStatus } from '../../turnover-pending-invoices/hooks/use-turnover-pending-invoices';
import {
  mapValidationStatus,
  VALIDATION_STATUS_REVERSE_MAP,
} from '../../constants/turnover-validation-status';

export type TurnOverCustomerDetailsSummary = {
  customerName: string;
  contactName: string;
  customerCode: string;
  slab?: {
    slabName: 'Slab 1' | 'Slab 2' | 'Slab 3';
    slabTargetAmount: number;
  };
  kpis: {
    totalSchemes: number;
    totalInvoices: number;
    totalInvoicesAmount: number;
    ourProductsAmount: number;
    contributionSKUs: number;
    contributionAmount: number;
  };
};

export type TurnOverCustomerSchemeStatus = 'Active' | 'Expired' | 'Upcoming';

export type TurnOverCustomerScheme = {
  id: string;
  schemeName: string;
  schemeCode: string;
  startDate: string;
  endDate: string;
  durationLabel: string;
  status: TurnOverCustomerSchemeStatus;
  totalInvoices: number;
  totalInvoicesAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
  slab: {
    slabName: 'Slab 1' | 'Slab 2' | 'Slab 3';
    slabTargetAmount: number;
  };
  actionLabel: 'View';
};

export type TurnOverCustomerInvoiceStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'DUPLICATE';

export type TurnOverCustomerInvoice = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  status: TurnOverCustomerInvoiceStatus;
  validationStatus: TurnOverInvoiceValidationStatus | null;
  appliedScheme: {
    schemeName: string;
    schemeCode: string;
    status: TurnOverCustomerSchemeStatus;
  };
  invoiceSKUs: number;
  invoiceAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
  submittedBy: {
    name: string;
    date: string;
  };
};

export type TurnoverCustomerDetailsTab = 'schemes' | 'invoices';
export type TurnoverCustomerInvoiceFilter =
  | 'all'
  | 'pending'
  | 'approved'
  | 'rejected';

const getSchemeStatus = (
  startDate: string,
  endDate: string
): TurnOverCustomerSchemeStatus => {
  const now = moment();
  const start = moment(startDate);
  const end = moment(endDate);

  if (now.isBefore(start)) {
    return 'Upcoming';
  } else if (now.isAfter(end)) {
    return 'Expired';
  } else {
    return 'Active';
  }
};

const formatDate = (date: string | Date): string => {
  if (typeof date === 'string') {
    return moment(date).format('DD/MM/YYYY');
  }
  return moment(date).format('DD/MM/YYYY');
};

const getDurationLabel = (startDate: string, endDate: string): string => {
  const start = moment(startDate);
  const end = moment(endDate);
  const days = end.diff(start, 'days');
  return `(${days} days)`;
};

// Helper to determine which slab a customer belongs to based on contribution amount
const getCustomerSlab = (
  contributionAmount: number,
  slabs: Array<{ value: number }>
): { slabName: 'Slab 1' | 'Slab 2' | 'Slab 3'; slabTargetAmount: number } => {
  if (!slabs || slabs.length === 0) {
    return { slabName: 'Slab 1', slabTargetAmount: 0 };
  }

  // Sort slabs by value in ascending order
  const sortedSlabs = [...slabs].sort((a, b) => a.value - b.value);

  // Find the highest slab the customer has reached
  // Slab target amount is value * 100 (as seen in scheme details component)
  for (let i = sortedSlabs.length - 1; i >= 0; i--) {
    const slabTargetAmount = sortedSlabs[i].value * 100;
    if (contributionAmount >= slabTargetAmount) {
      return {
        slabName: `Slab ${i + 1}` as 'Slab 1' | 'Slab 2' | 'Slab 3',
        slabTargetAmount,
      };
    }
  }

  // If customer hasn't reached any slab, they're in the first slab
  const firstSlab = sortedSlabs[0];
  return {
    slabName: 'Slab 1',
    slabTargetAmount: firstSlab.value * 100,
  };
};

// Map display names to DB enum for invoice status filter
const INVOICE_STATUS_REVERSE_MAP: Record<string, string> = {
  Pending: 'PENDING',
  Approved: 'APPROVED',
  Rejected: 'REJECTED',
};

// Helper to determine customer slab from workspace slabs (single source of truth for customer-level slabs)
const getCustomerSlabFromWorkspaceSlabs = (
  contributionAmount: number,
  workspaceSlabs: Array<{ contribution: number }>
): { slabName: 'Slab 1' | 'Slab 2' | 'Slab 3'; slabTargetAmount: number } => {
  if (!workspaceSlabs || workspaceSlabs.length === 0) {
    return { slabName: 'Slab 1', slabTargetAmount: 0 };
  }
  const sorted = [...workspaceSlabs].sort(
    (a, b) => a.contribution - b.contribution
  );
  for (let i = sorted.length - 1; i >= 0; i--) {
    const target = Number(sorted[i].contribution) || 0;
    if (contributionAmount >= target) {
      return {
        slabName: `Slab ${i + 1}` as 'Slab 1' | 'Slab 2' | 'Slab 3',
        slabTargetAmount: target,
      };
    }
  }
  return {
    slabName: 'Slab 1',
    slabTargetAmount: Number(sorted[0]?.contribution) || 0,
  };
};

// Helper function to get current and next slab names
const getSlabNames = (
  currentSlabName: 'Slab 1' | 'Slab 2' | 'Slab 3',
  workspaceSlabs: any[]
) => {
  // Handle empty or undefined workspace slabs
  if (!workspaceSlabs || workspaceSlabs.length === 0) {
    return { currentSlab: currentSlabName, nextSlab: 'Completed' };
  }

  // Create an ordered list of slab names based on workspace slabs
  const slabNames = [...workspaceSlabs]
    .sort((a, b) => a.contribution - b.contribution)
    .map((_, index) => `Slab ${index + 1}`);

  // Find current slab index
  const currentIndex = slabNames.indexOf(currentSlabName);

  if (currentIndex === -1) {
    // Fallback if current slab not found
    return { currentSlab: 'Slab 1', nextSlab: 'Slab 2' };
  }

  const currentSlab = slabNames[currentIndex];
  const nextSlab =
    currentIndex < slabNames.length - 1
      ? slabNames[currentIndex + 1]
      : 'Completed';

  return { currentSlab, nextSlab };
};

export const useTurnoverCustomerDetails = () => {
  const { id: customerId, tab: urlTab } = useParams<{
    id: string;
    tab: TurnoverCustomerDetailsTab;
  }>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey) || '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [appliedSearch, setAppliedSearch] = useState('');

  const [selectedTab, setSelectedTab] = useState<TurnoverCustomerDetailsTab>(
    urlTab || 'schemes'
  );
  const [invoiceFilter, setInvoiceFilter] =
    useState<TurnoverCustomerInvoiceFilter>('all');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [openCalender, setOpenCalender] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(),
  });
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  // GraphQL queries
  const [getCustomerDetails, customerDetailsResponse] =
    useLazyGetTurnoverCustomerDetailsQuery();
  const [getCustomerSchemes, customerSchemesResponse] =
    useLazyGetTurnoverCustomerSchemesQuery();
  const [getCustomerInvoices, customerInvoicesResponse] =
    useLazyGetTurnoverCustomerInvoicesQuery();

  // Get workspace slabs for dynamic slab naming
  const { data: workspaceSlabs = [] } = useGetWorkspaceSlabsQuery(
    {
      sellerWorkspaceId: workspaceId,
      workspaceId: workspaceId,
    },
    {
      skip: !workspaceId,
    }
  );
  const [
    fetchContributions,
    { data: contributionsData, isLoading: isContributionsLoading },
  ] = useLazyGetTurnoverCustomersQuery();
  const [
    fetchSchemeDetails,
    { data: schemeDetailsData, isLoading: isSchemeDetailsLoading },
  ] = useLazyGetTurnoverCustomerSchemesQuery();
  const [fetchSchemesForFilter, { data: schemesForFilterData }] =
    useLazyGetTurnoverCustomerSchemesQuery();
  const [fetchInvoicesForSchemes, { data: invoicesForSchemesData }] =
    useLazyGetTurnoverInvoicesQuery();

  // State for scheme IDs from contributions
  const [schemeIds, setSchemeIds] = useState<string[]>([]);

  // Fetch customer details
  useEffect(() => {
    if (!customerId || !workspaceId) return;

    getCustomerDetails({
      sellerWorkspaceId: workspaceId,
      customerId,
      query: {
        turnover_customer_by_pk: {
          __args: {
            id: customerId,
          },
          id: true,
          customer_id: true,
          customer_name: true,
          company_name: true,
          total_invoice: true,
          total_invoice_amount: true,
          mapped_amount: true,
          scheme_sku_count: true,
          contribution_amount: true,
          scheme_count: true,
          workspaceId: true,
        },
      },
    });
  }, [customerId, workspaceId, getCustomerDetails]);

  // Extract customer_id (text field) from customer details
  const customerIdText = useMemo(() => {
    const data =
      (customerDetailsResponse as any)?.data || customerDetailsResponse;
    const customer = data?.turnover_customer_by_pk;
    return customer?.customer_id || null;
  }, [customerDetailsResponse]);

  // Fetch customer_scheme_contribution to get scheme IDs (for schemes tab and invoice-tab applied-scheme filter)
  useEffect(() => {
    if (!customerIdText || !workspaceId) return;
    if (selectedTab !== 'schemes' && selectedTab !== 'invoices') return;

    // First, fetch contributions to get distinct scheme_ids using customer_id (text field)
    fetchContributions({
      sellerWorkspaceId: workspaceId,
      query: {
        customer_scheme_contribution: {
          __args: {
            where: {
              customer_id: { _eq: customerIdText },
              workspaceId: { _eq: workspaceId },
            },
            distinct_on: ['scheme_id'],
            order_by: [{ scheme_id: 'asc' }],
          },
          scheme_id: true,
        },
      },
    });
  }, [customerIdText, workspaceId, selectedTab, fetchContributions]);

  // Extract scheme IDs from contributions
  useEffect(() => {
    const data = (contributionsData as any)?.data || contributionsData;
    if (data?.customer_scheme_contribution) {
      const ids: string[] = Array.from(
        new Set<string>(
          data.customer_scheme_contribution
            .map((c: any) => c.scheme_id as string | null)
            .filter((id: string | null): id is string => Boolean(id))
        )
      );
      setSchemeIds(ids);
    } else {
      setSchemeIds([]);
    }
  }, [contributionsData]);

  // Memoize schemeIds as string to avoid unnecessary re-renders
  const schemeIdsString = useMemo(
    () => schemeIds.sort().join(','),
    [schemeIds]
  );

  // Scheme options for "Applied Scheme" filter on invoice tab (id, name, code)
  const schemeFilterOptions = useMemo(() => {
    const data = (schemesForFilterData as any)?.data || schemesForFilterData;
    const list = data?.turnover_scheme || [];
    return list.map((s: any) => ({
      id: s.id,
      name: s.name || '-',
      code: s.code || '-',
    }));
  }, [schemesForFilterData]);

  // Fetch schemes for filter when on invoice tab (minimal: id, name, code)
  useEffect(() => {
    if (!workspaceId || selectedTab !== 'invoices' || schemeIds.length === 0)
      return;
    fetchSchemesForFilter({
      sellerWorkspaceId: workspaceId,
      query: {
        turnover_scheme: {
          __args: {
            where: { id: { _in: schemeIds } },
            order_by: [{ name: 'asc' }],
            limit: 100,
          },
          id: true,
          name: true,
          code: true,
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workspaceId, selectedTab, schemeIdsString]);

  // Populate "Applied Scheme" filter options when on invoice tab (preserve current selection)
  useEffect(() => {
    if (selectedTab !== 'invoices' || schemeFilterOptions.length === 0) return;
    const currentSelectedIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverCustomerAppliedScheme
    );
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.turnoverCustomerAppliedScheme,
        inputItems: schemeFilterOptions.map(
          (s: { id: string; name: string; code: string }) => ({
            id: s.id,
            value: s.name,
            selected: currentSelectedIds.includes(s.id),
          })
        ),
      })
    );
    // Only run when scheme filter options change or tab changes; appliedFilters in deps can cause loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTab, schemeFilterOptions]);

  // Build where clause for schemes query
  const buildSchemesWhereClause = useCallback(() => {
    const where: Record<string, any> = {};

    // Filter by workspace
    if (workspaceId) {
      where.workspace_id = { _eq: workspaceId };
    }

    // Filter by scheme_ids from contributions
    if (schemeIds.length > 0) {
      const schemeIdFilter = { id: { _in: schemeIds } };

      if (where.workspace_id) {
        where._and = [
          { workspace_id: { ...where.workspace_id } },
          schemeIdFilter,
        ];
        delete where.workspace_id;
      } else {
        Object.assign(where, schemeIdFilter);
      }
    } else {
      // If no scheme IDs yet, return empty result
      return { id: { _in: [] } };
    }

    // Add search filter
    if (appliedSearch && appliedSearch.trim()) {
      const searchCondition = {
        _or: [
          { name: { _ilike: `%${appliedSearch.trim()}%` } },
          { code: { _ilike: `%${appliedSearch.trim()}%` } },
        ],
      };

      if (where._and) {
        where._and.push(searchCondition);
      } else if (where.id) {
        where._and = [{ id: { ...where.id } }, searchCondition];
        delete where.id;
      } else {
        Object.assign(where, searchCondition);
      }
    }

    // Add status filter (Active / Expired / Upcoming) - same as scheme list
    const selectedStatus = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.schemeActiveStatus
    );
    if (selectedStatus.length > 0) {
      const now = moment().format('YYYY-MM-DD');
      const statusConditions: any[] = [];
      selectedStatus.forEach((status) => {
        if (status === 'ACTIVE') {
          statusConditions.push({
            _and: [
              { start_date: { _lte: now } },
              {
                _or: [
                  { end_date: { _gte: now } },
                  { end_date: { _is_null: true } },
                ],
              },
            ],
          });
        } else if (status === 'EXPIRED') {
          statusConditions.push({
            end_date: { _lt: now },
          });
        } else if (status === 'COMING_SOON' || status === 'UPCOMING') {
          statusConditions.push({
            start_date: { _gt: now },
          });
        } else if (status === 'DISABLED') {
          statusConditions.push({
            is_disabled: { _eq: true },
          });
        }
      });
      if (statusConditions.length > 0) {
        const statusCondition = { _or: statusConditions };
        if (where._and) {
          where._and.push(statusCondition);
        } else if (where.id) {
          where._and = [{ id: { ...where.id } }, statusCondition];
          delete where.id;
        } else {
          where._and = [statusCondition];
        }
      }
    }

    // Add date filter
    if (dateRange.startDate && dateRange.endDate) {
      const startDate = moment(dateRange.startDate).format('YYYY-MM-DD');
      const endDate = moment(dateRange.endDate).format('YYYY-MM-DD');
      const dateCondition = {
        _and: [
          { start_date: { _lte: endDate } },
          {
            _or: [
              { end_date: { _gte: startDate } },
              { end_date: { _is_null: true } },
            ],
          },
        ],
      };

      if (where._and) {
        where._and.push(dateCondition);
      } else if (where.id) {
        where._and = [{ id: { ...where.id } }, dateCondition];
        delete where.id;
      } else {
        Object.assign(where, dateCondition);
      }
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [workspaceId, schemeIds, appliedSearch, dateRange, appliedFilters]);

  // Build where clause for invoices query
  const buildInvoicesWhereClause = useCallback(() => {
    const where: Record<string, any> = {
      customerId: { _eq: customerIdText || customerId },
      workspaceId: { _eq: workspaceId },
    };

    // Status: from filter dropdown (Status) or from chip (All / Pending / Approved / Rejected)
    const selectedStatusIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverInvoiceStatus
    );
    let statusDbValues: string[] | undefined;
    if (selectedStatusIds.length > 0) {
      statusDbValues = selectedStatusIds
        .map((s) => INVOICE_STATUS_REVERSE_MAP[s])
        .filter((val) => val !== undefined);
    } else if (invoiceFilter !== 'all') {
      const statusMap: Record<string, string[]> = {
        pending: ['PENDING', 'Duplicate'],
        approved: ['APPROVED'],
        rejected: ['REJECTED'],
      };
      statusDbValues = statusMap[invoiceFilter];
    }
    if (statusDbValues && statusDbValues.length > 0) {
      where.status = { _in: statusDbValues };
    }

    // Add validation status filter from dropdown (same as invoice list)
    const selectedValidationStatus = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverInvoiceValidationStatus
    );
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
        where.validationStatus = { _in: enumValues };
      }
    }

    // Applied scheme filter: invoices that have at least one line with scheme_id in selected schemes
    const selectedSchemeIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverCustomerAppliedScheme
    );
    if (selectedSchemeIds.length > 0) {
      where.turnoverinvoice_lines = {
        scheme_id: { _in: selectedSchemeIds },
      };
    }

    // Add search filter
    if (appliedSearch && appliedSearch.trim()) {
      where.invoice_number = { _ilike: `%${appliedSearch.trim()}%` };
    }

    // Add date filter (dynamic date with static time: start of day for gte, end of day for lte)
    if (dateRange.startDate && dateRange.endDate) {
      const startDate = moment(dateRange.startDate).format('YYYY-MM-DD');
      const endDate = moment(dateRange.endDate).format('YYYY-MM-DD');
      where.created_at = {
        _gte: `${startDate}T00:00:00`,
        _lte: `${endDate}T23:59:59`,
      };
    }

    return where;
  }, [
    customerIdText,
    customerId,
    workspaceId,
    invoiceFilter,
    appliedSearch,
    dateRange,
    appliedFilters,
  ]);

  // Build GraphQL order_by for invoices
  const getInvoicesOrderBy = useCallback(() => {
    const dir = sortDirection === 'ASC' ? ('asc' as const) : ('desc' as const);
    if (selectedTab !== 'invoices') return [{ created_at: 'desc' as const }];
    switch (sortBy) {
      case 'invoiceAmount':
        return [{ invoice_amount: dir }];
      case 'invoiceSKUs':
        return [{ turnoverinvoice_lines_aggregate: { count: dir } }];
      case 'contributionSKUs':
        return [{ turnoverinvoice_lines_aggregate: { count: dir } }];
      case 'contributionAmount':
        return [
          {
            turnoverinvoice_lines_aggregate: {
              sum: { total_amount: dir },
            },
          },
        ];
      default:
        return [{ created_at: 'desc' as const }];
    }
  }, [sortBy, sortDirection, selectedTab]);

  // Fetch all contributions for aggregation
  useEffect(() => {
    if (
      !customerIdText ||
      !workspaceId ||
      selectedTab !== 'schemes' ||
      schemeIds.length === 0
    )
      return;

    // Fetch all contributions to aggregate in JavaScript using customer_id (text field)
    fetchContributions({
      sellerWorkspaceId: workspaceId,
      query: {
        customer_scheme_contribution: {
          __args: {
            where: {
              customer_id: { _eq: customerIdText },
              workspaceId: { _eq: workspaceId },
              scheme_id: { _in: schemeIds },
            },
          },
          scheme_id: true,
          contribution: true,
          contribution_sku: true,
          id: true,
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    customerIdText,
    workspaceId,
    selectedTab,
    schemeIdsString /* fetchContributions removed - lazy query functions are stable */,
  ]);

  // Fetch scheme details
  useEffect(() => {
    if (!workspaceId || selectedTab !== 'schemes' || schemeIds.length === 0)
      return;

    const whereClause = buildSchemesWhereClause();
    const offset = (pageNo - 1) * pageSize;

    // Fetch schemes with pagination
    fetchSchemeDetails({
      sellerWorkspaceId: workspaceId,
      query: {
        turnover_scheme: {
          __args: {
            ...(whereClause && { where: whereClause }),
            order_by: [{ created_at: 'desc' }],
            limit: pageSize,
            offset: offset,
          },
          id: true,
          code: true,
          name: true,
          start_date: true,
          end_date: true,
          workspace_id: true,
        },
        turnover_scheme_aggregate: {
          __args: {
            ...(whereClause && { where: whereClause }),
          },
          aggregate: {
            count: true,
          },
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    workspaceId,
    selectedTab,
    schemeIdsString, // Use stringified version instead of array
    pageNo,
    pageSize,
    appliedSearch,
    dateRange.startDate?.getTime(),
    dateRange.endDate?.getTime(),
    appliedFilters,
    // buildSchemesWhereClause removed - call it inside effect instead
    // fetchSchemeDetails removed - lazy query functions are stable
  ]);

  // Fetch invoices separately for aggregation - only when on schemes tab and we have schemeIds
  useEffect(() => {
    if (
      !workspaceId ||
      selectedTab !== 'schemes' ||
      !customerIdText ||
      schemeIds.length === 0
    )
      return;

    // Fetch invoices to calculate totalInvoicesAmount per scheme
    fetchInvoicesForSchemes({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          __args: {
            where: {
              customerId: { _eq: customerIdText },
              workspaceId: { _eq: workspaceId },
            },
            limit: 1000, // Fetch up to 1000 invoices for aggregation
          },
          id: true,
          invoice_amount: true,
          turnoverinvoice_lines: {
            id: true,
            scheme_id: true,
          },
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    workspaceId,
    selectedTab,
    customerIdText,
    schemeIdsString, // Use stringified version to avoid re-fetching when array reference changes
    // fetchInvoicesForSchemes removed - lazy query functions are stable
  ]);

  // Fetch invoices
  useEffect(() => {
    if (!customerIdText || !workspaceId || selectedTab !== 'invoices') return;

    const whereClause = buildInvoicesWhereClause();
    const offset = (pageNo - 1) * pageSize;
    const orderBy = getInvoicesOrderBy();

    getCustomerInvoices({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          __args: {
            where: whereClause,
            order_by: orderBy,
            limit: pageSize,
            offset: offset,
          },
          id: true,
          invoice_number: true,
          invoice_date: true,
          invoice_amount: true,
          status: true,
          validationStatus: true,
          submittedby: true,
          created_at: true,
          turnoverinvoice_lines_aggregate: {
            aggregate: {
              count: true,
            },
          },
          turnoverinvoice_lines: {
            id: true,
            scheme_id: true,
            total_amount: true,
            total_amount_with_tax: true,
            contribution: true,
            status: true,
            turnover_scheme: {
              id: true,
              code: true,
              name: true,
              start_date: true,
              end_date: true,
            },
          },
        },
        turnoverinvoice_aggregate: {
          __args: {
            where: whereClause,
          },
          aggregate: {
            count: true,
          },
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    customerIdText,
    workspaceId,
    selectedTab,
    pageNo,
    pageSize,
    invoiceFilter,
    appliedSearch,
    dateRange.startDate?.getTime(),
    dateRange.endDate?.getTime(),
    appliedFilters,
    getInvoicesOrderBy,
    // buildInvoicesWhereClause removed - call it inside effect instead
    // getCustomerInvoices removed - lazy query functions are stable
  ]);

  // Re-fetch when sort changes for invoices tab (reset to page 1)
  const isSortInitialMount = useRef(true);
  useEffect(() => {
    if (isSortInitialMount.current) {
      isSortInitialMount.current = false;
      return;
    }
    if (selectedTab === 'invoices' && sortBy) {
      setPageNo(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortBy, sortDirection]);

  // Transform customer details
  const customerSummaryDetails: TurnOverCustomerDetailsSummary = useMemo(() => {
    const customer = customerDetailsResponse?.data?.turnover_customer_by_pk;
    if (!customer) {
      return {
        customerName: '-',
        contactName: '-',
        customerCode: customerId || '-',
        slab: { slabName: 'Slab 1', slabTargetAmount: 0 },
        kpis: {
          totalSchemes: 0,
          totalInvoices: 0,
          totalInvoicesAmount: 0,
          ourProductsAmount: 0,
          contributionSKUs: 0,
          contributionAmount: 0,
        },
      };
    }

    const totalContributionAmount = Number(customer.contribution_amount) || 0;

    // Prefer workspace slabs for customer-level slab (single source of truth; supports S1, S2, S3, etc.)
    let customerSlab: {
      slabName: 'Slab 1' | 'Slab 2' | 'Slab 3';
      slabTargetAmount: number;
    };
    if (workspaceSlabs && workspaceSlabs.length > 0) {
      customerSlab = getCustomerSlabFromWorkspaceSlabs(
        totalContributionAmount,
        workspaceSlabs as Array<{ contribution: number }>
      );
    } else {
      // Fallback: derive from scheme slabs when workspace slabs not yet loaded
      const schemesResponseData =
        (schemeDetailsData as any)?.data || schemeDetailsData;
      const schemes = schemesResponseData?.turnover_scheme || [];
      const allSlabs: Array<{ value: number }> = [];
      schemes.forEach((scheme: any) => {
        const slabs = scheme.turnover_scheme_slabs || [];
        slabs.forEach((slab: { value: number }) => {
          allSlabs.push({ value: slab.value });
        });
      });
      customerSlab = getCustomerSlab(totalContributionAmount, allSlabs);
    }

    return {
      customerName: customer.customer_name || '-',
      contactName: customer.company_name || '-',
      customerCode: customer.customer_id || customerId || '-',
      slab: customerSlab,
      kpis: {
        totalSchemes:
          schemeDetailsData?.turnover_scheme_aggregate?.aggregate?.count || 0,
        totalInvoices: customer.total_invoice || 0,
        totalInvoicesAmount: customer.total_invoice_amount || 0,
        ourProductsAmount: Number(customer.mapped_amount) || 0,
        contributionSKUs: customer.scheme_sku_count || 0,
        contributionAmount: totalContributionAmount,
      },
    };
  }, [
    customerDetailsResponse?.data,
    customerId,
    schemeDetailsData,
    workspaceSlabs,
  ]);

  // Transform schemes data - aggregate from customer_scheme_contribution
  const customerSchemes: TurnOverCustomerScheme[] = useMemo(() => {
    const schemesResponseData =
      (schemeDetailsData as any)?.data || schemeDetailsData;
    const schemes = schemesResponseData?.turnover_scheme || [];
    const contributionsResponseData =
      (contributionsData as any)?.data || contributionsData;
    const contributions =
      contributionsResponseData?.customer_scheme_contribution || [];
    const invoicesResponseData =
      (invoicesForSchemesData as any)?.data || invoicesForSchemesData;
    const invoices = invoicesResponseData?.turnoverinvoice || [];

    // Aggregate contributions per scheme
    const contributionStats = new Map<
      string,
      {
        contributionAmount: number;
        contributionSKUs: number;
        totalInvoices: number;
      }
    >();

    // Aggregate contributions by scheme_id
    contributions.forEach((contrib: any) => {
      const schemeId = contrib.scheme_id;
      if (!schemeId) return;

      const stats = contributionStats.get(schemeId) || {
        contributionAmount: 0,
        contributionSKUs: 0,
        totalInvoices: 0,
      };

      stats.contributionAmount += Number(contrib.contribution) || 0;
      stats.contributionSKUs += Number(contrib.contribution_sku) || 0;
      stats.totalInvoices += 1; // Each contribution record = 1 invoice

      contributionStats.set(schemeId, stats);
    });

    // Calculate totalInvoicesAmount per scheme from invoices
    // Map invoice ID to scheme IDs to avoid double counting
    const invoiceSchemeMap = new Map<string, Set<string>>(); // invoiceId -> Set of schemeIds
    const invoiceAmountMap = new Map<string, number>(); // invoiceId -> invoice_amount

    invoices.forEach((inv: any) => {
      const invoiceId = inv.id;
      const invoiceAmount = Number(inv.invoice_amount) || 0;
      invoiceAmountMap.set(invoiceId, invoiceAmount);

      // Track which schemes this invoice contributes to
      const schemeIdsForInvoice = new Set<string>();
      inv.turnoverinvoice_lines?.forEach((line: any) => {
        if (line.scheme_id) {
          schemeIdsForInvoice.add(line.scheme_id);
        }
      });
      invoiceSchemeMap.set(invoiceId, schemeIdsForInvoice);
    });

    // Sum invoice amounts per scheme (each invoice counted once per scheme)
    const invoiceAmountStats = new Map<string, number>();
    invoiceSchemeMap.forEach((schemeIds, invoiceId) => {
      const invoiceAmount = invoiceAmountMap.get(invoiceId) || 0;
      schemeIds.forEach((schemeId) => {
        const currentAmount = invoiceAmountStats.get(schemeId) || 0;
        invoiceAmountStats.set(schemeId, currentAmount + invoiceAmount);
      });
    });

    return schemes.map((scheme: any) => {
      const status = getSchemeStatus(
        scheme.start_date,
        scheme.end_date || scheme.start_date
      );
      const stats = contributionStats.get(scheme.id) || {
        contributionAmount: 0,
        contributionSKUs: 0,
        totalInvoices: 0,
      };

      const totalInvoicesAmount = invoiceAmountStats.get(scheme.id) || 0;
      const slabs = scheme.turnover_scheme_slabs || [];
      const slab = getCustomerSlab(stats.contributionAmount, slabs);

      return {
        id: scheme.id,
        schemeName: scheme.name,
        schemeCode: scheme.code,
        startDate: formatDate(scheme.start_date),
        endDate: scheme.end_date ? formatDate(scheme.end_date) : '-',
        durationLabel: scheme.end_date
          ? getDurationLabel(scheme.start_date, scheme.end_date)
          : '',
        status,
        totalInvoices: stats.totalInvoices,
        totalInvoicesAmount,
        contributionSKUs: stats.contributionSKUs,
        contributionAmount: stats.contributionAmount,
        slab,
        actionLabel: 'View' as const,
      };
    });
  }, [schemeDetailsData, contributionsData, invoicesForSchemesData]);

  // Transform invoices data
  const customerInvoices: TurnOverCustomerInvoice[] = useMemo(() => {
    const responseData =
      (customerInvoicesResponse as any)?.data || customerInvoicesResponse;
    const invoices = responseData?.turnoverinvoice || [];

    return invoices.map((inv: any) => {
      // Get the first scheme from invoice lines that has a scheme_id
      const invoiceLines = inv.turnoverinvoice_lines || [];
      const schemeLine = invoiceLines.find(
        (line: any) => line.scheme_id && line.turnover_scheme
      );
      const scheme = schemeLine?.turnover_scheme;
      const schemeStatus = scheme
        ? getSchemeStatus(
            scheme.start_date,
            scheme.end_date || scheme.start_date
          )
        : 'Active';

      // Map status to invoice status (optimized)
      const upperStatus = (inv.status || '').toUpperCase();
      const upperValidationStatus = (inv.validationStatus || '').toUpperCase();

      let invoiceStatus: TurnOverCustomerInvoiceStatus = 'PENDING';
      if (upperStatus === 'APPROVED') {
        invoiceStatus = 'APPROVED';
      } else if (upperStatus === 'REJECTED') {
        invoiceStatus = 'REJECTED';
      } else if (upperStatus.includes('DUPLICATE')) {
        invoiceStatus = 'DUPLICATE';
      }

      // Calculate contribution SKUs (lines with scheme_id) and contribution amount
      // Match invoice details: use contribution (custom) when available, else line total
      const contributionLines = invoiceLines.filter(
        (line: any) => line.scheme_id && line.status === 'MAPPED'
      );
      const contributionSKUs = contributionLines.length;
      const contributionAmount = contributionLines.reduce(
        (sum: number, line: any) => {
          const lineContrib =
            line.contribution != null && line.contribution !== undefined
              ? Number(line.contribution)
              : Number(line.total_amount_with_tax) ||
                Number(line.total_amount) ||
                0;
          return sum + lineContrib;
        },
        0
      );

      // Total invoice SKUs (all lines)
      const invoiceSKUs =
        inv.turnoverinvoice_lines_aggregate?.aggregate?.count ||
        invoiceLines.length;

      // Map validation status enum to display name (optimized)
      const validationStatusDisplay = mapValidationStatus(inv.validationStatus);

      return {
        id: inv.id,
        invoiceNumber: inv.invoice_number || '-',
        invoiceDate: formatDate(inv.invoice_date),
        status: invoiceStatus,
        validationStatus: validationStatusDisplay,
        appliedScheme: {
          schemeName: scheme?.name || '-',
          schemeCode: scheme?.code || '-',
          status: schemeStatus,
        },
        invoiceSKUs,
        invoiceAmount: Number(inv.invoice_amount) || 0,
        contributionSKUs,
        contributionAmount,
        submittedBy: {
          name: inv.submittedby || '-',
          date: formatDate(inv.created_at),
        },
      };
    });
  }, [customerInvoicesResponse]);

  const filteredInvoices = useMemo(() => {
    // Filtering is already done in the query, so return as is
    return customerInvoices;
  }, [customerInvoices]);

  // Client-side sort for schemes (per-customer stats are computed in JS, API can't sort by them)
  const sortedSchemes = useMemo(() => {
    if (selectedTab !== 'schemes' || !sortBy || !customerSchemes.length) {
      return customerSchemes;
    }
    const list = [...customerSchemes];
    const dir = sortDirection === 'ASC' ? 1 : -1;
    list.sort((a: TurnOverCustomerScheme, b: TurnOverCustomerScheme) => {
      const aVal = a[sortBy as keyof TurnOverCustomerScheme];
      const bVal = b[sortBy as keyof TurnOverCustomerScheme];
      const aNum = typeof aVal === 'number' ? aVal : Number(aVal) || 0;
      const bNum = typeof bVal === 'number' ? bVal : Number(bVal) || 0;
      return (aNum - bNum) * dir;
    });
    return list;
  }, [customerSchemes, selectedTab, sortBy, sortDirection]);

  const activeList =
    selectedTab === 'schemes' ? sortedSchemes : filteredInvoices;

  // Get total count from API response
  const totalCount = useMemo(() => {
    if (selectedTab === 'schemes') {
      const responseData =
        (schemeDetailsData as any)?.data || schemeDetailsData;
      return responseData?.turnover_scheme_aggregate?.aggregate?.count || 0;
    } else {
      const responseData =
        (customerInvoicesResponse as any)?.data || customerInvoicesResponse;
      return responseData?.turnoverinvoice_aggregate?.aggregate?.count || 0;
    }
  }, [selectedTab, schemeDetailsData, customerInvoicesResponse]);

  const lastPage = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePageNo = Math.min(pageNo, lastPage);
  const startRecord = totalCount === 0 ? 0 : (safePageNo - 1) * pageSize + 1;
  const endRecord = Math.min(totalCount, safePageNo * pageSize);

  // Paginated list is already handled by API offset/limit
  const paginatedList = activeList;

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const handleTabChange = (tab: TurnoverCustomerDetailsTab) => {
    // Clear applied filters when switching tabs so scheme-tab filters don't show on invoice tab and vice versa
    dispatch(clearAppliedFilter());
    setSelectedTab(tab);
    setPageNo(1);
    setInvoiceFilter('all');
    setAppliedSearch('');
    setSortBy('');
    setSortDirection('ASC');
  };

  /** Switch to invoice tab with the given scheme pre-selected in Applied Scheme filter (e.g. when clicking View on a scheme row) */
  const handleViewScheme = useCallback(
    (schemeId: string) => {
      const options = customerSchemes.map((s) => ({
        id: s.id,
        value: s.schemeName,
        selected: s.id === schemeId,
      }));
      if (options.length > 0) {
        dispatch(
          addListInputItems({
            key: ListInputItemOptions.turnoverCustomerAppliedScheme,
            inputItems: options,
          })
        );
        // Sync filters to appliedFilters so the invoice query uses the selected scheme (same as clicking Apply in filter drawer)
        dispatch(updateAppliedFilters());
      }
      setSelectedTab('invoices');
      setPageNo(1);
    },
    [customerSchemes]
  );

  const handleKeyEnter = () => {
    setAppliedSearch(searchText.trim());
    setPageNo(1);
  };

  const onClearSearch = () => {
    setAppliedSearch('');
    setPageNo(1);
  };

  // Update applied search when search text is cleared
  useEffect(() => {
    if (!searchText?.trim()) {
      setAppliedSearch('');
      setPageNo(1);
    }
  }, [searchText]);

  useEffect(() => {
    if (urlTab && urlTab !== selectedTab) {
      setSelectedTab(urlTab);
    }
  }, [urlTab, selectedTab]);
  // Get current and next slab names for progress display
  const slabNames = useMemo(() => {
    if (customerSummaryDetails.slab) {
      return getSlabNames(customerSummaryDetails.slab.slabName, workspaceSlabs);
    }
    return { currentSlab: 'Slab 1', nextSlab: 'Slab 2' };
  }, [customerSummaryDetails.slab, workspaceSlabs]);

  return {
    customerSummaryDetails,
    customerSchemes,
    customerInvoices,
    slabNames,
    // UI state
    selectedTab,
    handleTabChange,
    handleViewScheme,
    invoiceFilter,
    setInvoiceFilter,
    openCalender,
    setOpenCalender,
    dateRange,
    setDateRange,
    // sort state
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    // pagination + data derived
    pageNo: safePageNo,
    setPageNo,
    pageSize,
    onSelectPageSize,
    totalCount,
    lastPage,
    startRecord,
    endRecord,
    paginatedList,
    handleKeyEnter,
    onClearSearch,
  };
};
