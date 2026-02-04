import { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import {
  useLazyGetTurnoverSchemeByIdQuery,
  TurnoverSchemeData,
  useLazyGetTurnoverCustomersQuery,
  useLazyGetTurnoverInvoicesQuery,
  useGetWorkspaceSlabsQuery,
} from '@zonofi/graph-ql-store';
import {
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
  getAppliedFilters,
  ListInputItemOptions,
  getSelectedFilterIds,
  addListInputItems,
  updateListInputItem,
  dispatch,
  updateAppliedFilters,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { SHARED_SVGS } from '@zonofi/shared';

import { turnoverSchemeCustomerConfig } from '../configs/turnover-scheme-customers';
import { turnoverSchemeInvoicesConfig } from '../configs/turnover-scheme-invoices';

export type TurnOverSchemeSlab = {
  slabId: 'slab-1' | 'slab-2' | 'slab-3';
  slabName: string;
  reachAmount: number;
  rewardTitle: string;
};

export type TurnOverSchemeSummaryDetails = {
  schemeName: string;
  status: 'Active' | 'Expired' | 'Upcoming' | 'Disabled';
  schemeCode: string;
  startDate: string;
  endDate: string;
  durationLabel: string;
  kpis: {
    totalCustomers: number;
    totalInvoices: number;
    totalInvoicesAmount: number;
    ourProductsAmount: number;
    contributionSKUs: number;
    totalContributionAmount: number;
  };
  slabs: TurnOverSchemeSlab[];
};

export type TurnOverSchemeCustomer = {
  id: string;
  customerName: string;
  contactName: string;
  totalInvoices: number;
  invoicesAmount: number;
  contributionSKUs: number;
  contributionAmount: number;
  slab: {
    slabName: string;
    slabTargetAmount: number;
  };
  actionLabel: 'View';
};

export type TurnOverSchemeInvoiceStatus =
  | 'PENDING'
  | 'Pending (Duplicate)'
  | 'APPROVED'
  | 'REJECTED';

export type TurnOverSchemeInvoice = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  status: TurnOverSchemeInvoiceStatus;
  seller: {
    name: string;
    contactName: string;
  };
  buyerName: string;
  invoicesAmount: number;
  orderedSKUs: number;
  contributionSKUs: number;
};

export type TurnoverSchemeDetailsTab = 'customers' | 'invoices';
export type TurnoverSchemeInvoiceFilter =
  | 'all'
  | 'pending'
  | 'approved'
  | 'rejected';

// Helper to determine scheme status based on dates
const getSchemeStatus = (
  startDate: string,
  endDate?: string | null
): 'Active' | 'Expired' | 'Upcoming' => {
  const now = moment().startOf('day');
  const start = moment(startDate).startOf('day');
  const end = endDate ? moment(endDate).endOf('day') : null;

  if (start.isAfter(now)) return 'Upcoming';
  // Only mark as expired if the end date has completely passed (after end of day)
  if (end && end.isBefore(moment())) return 'Expired';
  return 'Active';
};

// Helper to calculate duration between dates
const getDurationLabel = (
  startDate: string,
  endDate?: string | null
): string => {
  if (!endDate) return '';
  const start = moment(startDate).startOf('day');
  const end = moment(endDate).startOf('day');
  const days = end.diff(start, 'days') + 1; // Include both start and end days
  return `(${days} days)`;
};

// Helper to determine which slab a customer belongs to based on contribution amount
const getCustomerSlab = (
  contributionAmount: number,
  slabs: TurnOverSchemeSlab[]
): { slabName: string; slabTargetAmount: number } => {
  if (!slabs || slabs.length === 0) {
    return { slabName: 'Slab 1', slabTargetAmount: 0 };
  }

  // Sort slabs by reachAmount in ascending order
  const sortedSlabs = [...slabs].sort((a, b) => a.reachAmount - b.reachAmount);

  // Find the highest slab the customer has reached
  // Slab target amount is reachAmount * 100 (as seen in the component)
  for (let i = sortedSlabs.length - 1; i >= 0; i--) {
    const slabTargetAmount = sortedSlabs[i].reachAmount * 100;
    if (contributionAmount >= slabTargetAmount) {
      return {
        slabName: sortedSlabs[i].slabName,
        slabTargetAmount,
      };
    }
  }

  // If customer hasn't reached any slab, they're in the first slab
  const firstSlab = sortedSlabs[0];
  return {
    slabName: firstSlab.slabName,
    slabTargetAmount: firstSlab.reachAmount * 100,
  };
};

// Transform API scheme data to summary details
const transformToSummaryDetails = (
  scheme: TurnoverSchemeData | null
): TurnOverSchemeSummaryDetails | null => {
  if (!scheme) return null;

  const slabs: TurnOverSchemeSlab[] =
    scheme.turnover_scheme_slabs?.map((slab, index) => ({
      slabId: `slab-${index + 1}` as 'slab-1' | 'slab-2' | 'slab-3',
      slabName: `Slab ${index + 1}`,
      reachAmount: slab.value || 0,
      rewardTitle: `Reward: ${slab.reward || ''}`,
    })) || [];

  return {
    schemeName: scheme.name,
    status: scheme.is_disabled
      ? 'Disabled'
      : getSchemeStatus(scheme.start_date, scheme.end_date),
    schemeCode: scheme.code,
    startDate: moment(scheme.start_date).format('DD/MM/YYYY'),
    endDate: scheme.end_date
      ? moment(scheme.end_date).format('DD/MM/YYYY')
      : '-',
    durationLabel: getDurationLabel(scheme.start_date, scheme.end_date),
    kpis: {
      totalCustomers: 0, // This would come from aggregated data
      totalInvoices: 0,
      totalInvoicesAmount: 0,
      ourProductsAmount: 0,
      contributionSKUs: 0,
      totalContributionAmount: 0,
    },
    slabs,
  };
};

export const useTurnoverSchemeDetails = () => {
  const { id: schemeId } = useParams<{ id: string }>();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const type =
    searchParams.get('type') === 'customer_invoices' ? 'invoices' : 'customers';

  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey) || '';
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [appliedSearch, setAppliedSearch] = useState('');

  // GraphQL API hooks
  const [fetchSchemeDetails, { data: schemeData, isLoading: isSchemeLoading }] =
    useLazyGetTurnoverSchemeByIdQuery();
  const [
    fetchCustomerIds,
    { data: customerIdsData, isLoading: isCustomerIdsLoading },
  ] = useLazyGetTurnoverCustomersQuery();
  const [
    fetchCustomers,
    { data: customersData, isLoading: isCustomersLoading },
  ] = useLazyGetTurnoverCustomersQuery();
  const [
    fetchInvoiceLineIds,
    { data: invoiceLineIdsData, isLoading: isInvoiceLineIdsLoading },
  ] = useLazyGetTurnoverInvoicesQuery();
  const [fetchInvoices, { data: invoicesData, isLoading: isInvoicesLoading }] =
    useLazyGetTurnoverInvoicesQuery();
  const [
    fetchSummaryAggregates,
    { data: summaryAggregatesData, isLoading: isSummaryAggregatesLoading },
  ] = useLazyGetTurnoverCustomersQuery();
  const [fetchInvoiceFilterOptions, { data: invoiceFilterOptionsData }] =
    useLazyGetTurnoverInvoicesQuery();

  // Fetch workspace-level slabs (slabs were moved from scheme-level to workspace-level)
  const { data: workspaceSlabs = [] } = useGetWorkspaceSlabsQuery(
    {
      sellerWorkspaceId: workspaceId,
      workspaceId: workspaceId,
    },
    { skip: !workspaceId }
  );

  // Convert workspace slabs to TurnOverSchemeSlab format for filter, summary, and customer slab calculation
  const slabsFromWorkspace: TurnOverSchemeSlab[] = useMemo(() => {
    if (!workspaceSlabs || workspaceSlabs.length === 0) return [];
    return workspaceSlabs.map((ws, index) => ({
      slabId: `slab-${index + 1}` as 'slab-1' | 'slab-2' | 'slab-3',
      slabName: `Slab ${index + 1}`,
      reachAmount: ws.contribution || 0,
      rewardTitle: `Reward: ${ws.reward || ''}`,
    }));
  }, [workspaceSlabs]);

  // Derive slabs from customer tab data when workspace slabs is empty (no extra API call - uses same data as customer list)
  const selectedSlabIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.slab
  );
  const derivedSlabsRef = useRef<TurnOverSchemeSlab[]>([]);

  useEffect(() => {
    derivedSlabsRef.current = [];
  }, [schemeId]);

  const slabsFromCustomerData: TurnOverSchemeSlab[] = useMemo(() => {
    if (workspaceSlabs.length > 0) return [];

    // Only derive from unfiltered data - when slab filter is applied, keep previous slabs
    if (selectedSlabIds.length > 0) return derivedSlabsRef.current;

    const data = (customersData as any)?.data || customersData;
    const customers = data?.turnover_customer || [];

    const contributions = customers
      .map((c: any) => Number(c.contribution_amount) || 0)
      .filter((c: number) => c > 0);

    if (contributions.length === 0) return derivedSlabsRef.current;

    const sorted = [...contributions].sort((a, b) => a - b);
    const n = Math.min(3, sorted.length);
    const slabs: TurnOverSchemeSlab[] = [];

    for (let i = 0; i < n; i++) {
      const startIdx = Math.floor((i * sorted.length) / n);
      const minContrib = sorted[startIdx] ?? 0;
      slabs.push({
        slabId: `slab-${i + 1}` as 'slab-1' | 'slab-2' | 'slab-3',
        slabName: `Slab ${i + 1}`,
        reachAmount: Math.floor(minContrib / 100),
        rewardTitle: '',
      });
    }

    derivedSlabsRef.current = slabs;
    return slabs;
  }, [workspaceSlabs.length, customersData, selectedSlabIds.length]);

  // Use workspace slabs when available, otherwise slabs derived from customer data
  const effectiveSlabs: TurnOverSchemeSlab[] =
    slabsFromWorkspace.length > 0 ? slabsFromWorkspace : slabsFromCustomerData;

  // State for customer IDs from scheme contributions
  const [schemeCustomerIds, setSchemeCustomerIds] = useState<string[]>([]);
  // State for invoice IDs from invoice lines
  const [schemeInvoiceIds, setSchemeInvoiceIds] = useState<string[]>([]);

  // UI state
  const [selectedTab, setSelectedTab] =
    useState<TurnoverSchemeDetailsTab>(type);
  const [invoiceFilter, setInvoiceFilter] =
    useState<TurnoverSchemeInvoiceFilter>('all');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openCalender, setOpenCalender] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
  });
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  useEffect(() => {
    setSelectedTab(type);
  }, [type]);

  // Fetch scheme details when schemeId changes
  useEffect(() => {
    if (schemeId && workspaceId) {
      fetchSchemeDetails({
        sellerWorkspaceId: workspaceId,
        schemeId,
      });
    }
  }, [schemeId, workspaceId, fetchSchemeDetails]);

  // Fetch distinct customer IDs from customer_scheme_contribution for this scheme
  useEffect(() => {
    if (!schemeId || !workspaceId) return;

    // First, get distinct customer_ids from customer_scheme_contribution
    fetchCustomerIds({
      sellerWorkspaceId: workspaceId,
      query: {
        customer_scheme_contribution: {
          __args: {
            where: {
              scheme_id: { _eq: schemeId },
              workspaceId: { _eq: workspaceId },
            },
            distinct_on: ['customer_id'],
          },
          customer_id: true,
        },
      },
    });
  }, [schemeId, workspaceId, fetchCustomerIds]);

  // Extract distinct customer IDs from contributions
  useEffect(() => {
    const data = (customerIdsData as any)?.data || customerIdsData;
    if (data?.customer_scheme_contribution) {
      const customerIds = data.customer_scheme_contribution
        .map((c: any) => c.customer_id)
        .filter((id: string | null): id is string => Boolean(id));
      setSchemeCustomerIds(customerIds);
    }
  }, [customerIdsData]);

  // Fetch distinct invoice IDs from turnoverinvoice_line for this scheme
  useEffect(() => {
    if (!schemeId || !workspaceId) return;

    // Get distinct invoice_ids from turnoverinvoice_line filtered by scheme_id
    fetchInvoiceLineIds({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice_line: {
          __args: {
            where: {
              scheme_id: { _eq: schemeId },
              turnoverinvoice: {
                workspaceId: { _eq: workspaceId },
              },
            },
            distinct_on: ['invoice_id'],
          },
          invoice_id: true,
        },
      },
    });
  }, [schemeId, workspaceId, fetchInvoiceLineIds]);

  // Extract distinct invoice IDs from invoice lines
  useEffect(() => {
    const data = (invoiceLineIdsData as any)?.data || invoiceLineIdsData;
    if (data?.turnoverinvoice_line) {
      const invoiceIds = data.turnoverinvoice_line
        .map((line: any) => line.invoice_id)
        .filter((id: string | null): id is string => Boolean(id));
      setSchemeInvoiceIds(invoiceIds);
    }
  }, [invoiceLineIdsData]);

  // Fetch aggregated data for summary KPIs
  useEffect(() => {
    if (!schemeId || !workspaceId) return;

    fetchSummaryAggregates({
      sellerWorkspaceId: workspaceId,
      query: {
        customer_scheme_contribution_aggregate: {
          __args: {
            where: {
              scheme_id: { _eq: schemeId },
              workspaceId: { _eq: workspaceId },
            },
          },
          aggregate: {
            count: true,
            sum: {
              contribution: true,
              contribution_sku: true,
            },
          },
        },
        customer_scheme_contribution: {
          __args: {
            where: {
              scheme_id: { _eq: schemeId },
              workspaceId: { _eq: workspaceId },
            },
            distinct_on: ['customer_id'],
          },
          customer_id: true,
        },
        turnoverinvoice_aggregate: {
          __args: {
            where: {
              turnoverinvoice_lines: {
                scheme_id: { _eq: schemeId },
              },
              workspaceId: { _eq: workspaceId },
            },
          },
          aggregate: {
            count: true,
            sum: {
              invoice_amount: true,
            },
          },
        },
      },
    });
  }, [schemeId, workspaceId, fetchSummaryAggregates]);

  // Populate slab filter options from workspace slabs or customer-derived slabs
  useEffect(() => {
    if (effectiveSlabs.length > 0) {
      const slabInputItems = effectiveSlabs.map((slab, index) => ({
        id: `slab-${index + 1}`,
        value: `Slab ${index + 1}`,
        selected: false,
      }));

      dispatch(
        addListInputItems({
          key: ListInputItemOptions.slab,
          inputItems: slabInputItems,
        })
      );
    }
  }, [effectiveSlabs, dispatch]);

  // Transform API data to summary details with aggregated KPIs
  const turnOverSchemeSummaryDetails = useMemo(() => {
    const baseSummary = transformToSummaryDetails(
      schemeData as TurnoverSchemeData | null
    ) || {
      schemeName: '-',
      status: 'Active' as const,
      schemeCode: '-',
      startDate: '-',
      endDate: '-',
      durationLabel: '',
      kpis: {
        totalCustomers: 0,
        totalInvoices: 0,
        totalInvoicesAmount: 0,
        ourProductsAmount: 0,
        contributionSKUs: 0,
        totalContributionAmount: 0,
      },
      slabs: [],
    };

    // Use workspace-level slabs or customer-derived slabs for summary
    const summaryWithSlabs = {
      ...baseSummary,
      slabs: effectiveSlabs,
    };

    // Calculate KPIs from aggregated data
    const aggregatesResponseData =
      (summaryAggregatesData as any)?.data || summaryAggregatesData;

    if (aggregatesResponseData) {
      // Total customers: distinct customer count
      const totalCustomers =
        aggregatesResponseData.customer_scheme_contribution?.length || 0;

      // Total invoices: count from contribution aggregate (each contribution = 1 invoice)
      const totalInvoices =
        aggregatesResponseData.customer_scheme_contribution_aggregate?.aggregate
          ?.count || 0;

      // Total contribution amount: sum of contributions
      const totalContributionAmount =
        Number(
          aggregatesResponseData.customer_scheme_contribution_aggregate
            ?.aggregate?.sum?.contribution
        ) || 0;

      // Contribution SKUs: sum of contribution_sku
      const contributionSKUs =
        Number(
          aggregatesResponseData.customer_scheme_contribution_aggregate
            ?.aggregate?.sum?.contribution_sku
        ) || 0;

      // Total invoices amount: sum from invoice aggregate
      const totalInvoicesAmount =
        Number(
          aggregatesResponseData.turnoverinvoice_aggregate?.aggregate?.sum
            ?.invoice_amount
        ) || 0;

      // Our products amount: same as total contribution amount (contribution is from our products)
      const ourProductsAmount = totalContributionAmount;

      return {
        ...summaryWithSlabs,
        kpis: {
          totalCustomers,
          totalInvoices,
          totalInvoicesAmount,
          ourProductsAmount,
          contributionSKUs,
          totalContributionAmount,
        },
      };
    }

    return summaryWithSlabs;
  }, [schemeData, summaryAggregatesData, effectiveSlabs]);

  // Build where clause for customers query
  const buildCustomersWhereClause = useCallback(() => {
    const where: Record<string, any> = {};

    // Filter by workspace
    if (workspaceId) {
      where.workspaceId = { _eq: workspaceId };
    }

    // Filter by customer_ids that have contributions for this scheme
    if (schemeCustomerIds.length > 0) {
      const customerIdFilter = { customer_id: { _in: schemeCustomerIds } };

      if (where.workspaceId) {
        where._and = [
          { workspaceId: { ...where.workspaceId } },
          customerIdFilter,
        ];
        delete where.workspaceId;
      } else {
        Object.assign(where, customerIdFilter);
      }
    } else {
      // If no customer IDs yet, return empty result
      return { customer_id: { _in: [] } };
    }

    // Add search filter
    if (appliedSearch && appliedSearch.trim()) {
      const searchCondition = {
        _or: [
          { customer_name: { _ilike: `%${appliedSearch.trim()}%` } },
          { company_name: { _ilike: `%${appliedSearch.trim()}%` } },
        ],
      };

      if (where._and) {
        where._and.push(searchCondition);
      } else if (where.customer_id) {
        where._and = [
          { customer_id: { ...where.customer_id } },
          searchCondition,
        ];
        delete where.customer_id;
      } else {
        Object.assign(where, searchCondition);
      }
    }

    // Add slab filter - filter by contribution amount ranges
    if (selectedTab === 'customers') {
      const selectedSlabIds = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.slab
      );

      if (
        selectedSlabIds.length > 0 &&
        turnOverSchemeSummaryDetails.slabs.length > 0
      ) {
        // Get the slabs from summary details
        const slabs = turnOverSchemeSummaryDetails.slabs;
        const sortedSlabs = [...slabs].sort(
          (a, b) => a.reachAmount - b.reachAmount
        );

        // Build contribution amount ranges for selected slabs
        const contributionRanges: Array<{ _gte?: number; _lt?: number }> = [];

        selectedSlabIds.forEach((slabId) => {
          const slabIndex = parseInt(slabId.replace('slab-', '')) - 1;
          if (slabIndex >= 0 && slabIndex < sortedSlabs.length) {
            const slab = sortedSlabs[slabIndex];
            const slabTargetAmount = slab.reachAmount * 100;

            if (slabIndex === sortedSlabs.length - 1) {
              // Last slab: >= target amount
              contributionRanges.push({ _gte: slabTargetAmount });
            } else {
              // Intermediate slab: >= current target and < next target
              const nextSlab = sortedSlabs[slabIndex + 1];
              const nextTargetAmount = nextSlab.reachAmount * 100;
              contributionRanges.push({
                _gte: slabTargetAmount,
                _lt: nextTargetAmount,
              });
            }
          }
        });

        if (contributionRanges.length > 0) {
          const slabCondition = {
            _or: contributionRanges.map((range) => ({
              contribution_amount: range,
            })),
          };

          if (where._and) {
            where._and.push(slabCondition);
          } else if (where.customer_id) {
            where._and = [
              { customer_id: { ...where.customer_id } },
              slabCondition,
            ];
            delete where.customer_id;
          } else {
            Object.assign(where, slabCondition);
          }
        }
      }
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [
    workspaceId,
    schemeCustomerIds,
    appliedSearch,
    selectedTab,
    appliedFilters,
    turnOverSchemeSummaryDetails.slabs,
  ]);

  // Build GraphQL order_by for customers from sort column and direction
  const getCustomersOrderBy = useCallback(() => {
    const dir = sortDirection === 'ASC' ? ('asc' as const) : ('desc' as const);
    if (selectedTab !== 'customers') return [{ customer_name: 'asc' as const }];
    switch (sortBy) {
      case 'totalInvoices':
        return [{ total_invoice: dir }];
      case 'invoicesAmount':
        return [{ total_invoice_amount: dir }];
      case 'contributionSKUs':
        return [{ scheme_sku_count: dir }];
      case 'contributionAmount':
        return [{ contribution_amount: dir }];
      default:
        return [{ customer_name: 'asc' as const }];
    }
  }, [sortBy, sortDirection, selectedTab]);

  // Build GraphQL order_by for invoices from sort column and direction
  const getInvoicesOrderBy = useCallback(() => {
    const dir = sortDirection === 'ASC' ? ('asc' as const) : ('desc' as const);
    if (selectedTab !== 'invoices') return [{ created_at: 'desc' as const }];
    switch (sortBy) {
      case 'invoicesAmount':
        return [{ invoice_amount: dir }];
      case 'orderedSKUs':
        return [{ turnoverinvoice_lines_aggregate: { count: dir } }];
      case 'contributionSKUs':
        return [{ turnoverinvoice_lines_aggregate: { count: dir } }];
      default:
        return [{ created_at: 'desc' as const }];
    }
  }, [sortBy, sortDirection, selectedTab]);

  // Fetch customers when dependencies change
  const fetchCustomersList = useCallback(
    (resetPage = false) => {
      if (!workspaceId || schemeCustomerIds.length === 0) return;

      const currentPage = resetPage ? 1 : pageNo;
      if (resetPage) {
        setPageNo(1);
      }

      const offset = (currentPage - 1) * pageSize;
      const whereClause = buildCustomersWhereClause();
      const orderBy = getCustomersOrderBy();

      fetchCustomers({
        sellerWorkspaceId: workspaceId,
        query: {
          turnover_customer: {
            __args: {
              ...(whereClause && { where: whereClause }),
              order_by: orderBy,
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
    [
      workspaceId,
      schemeCustomerIds,
      pageNo,
      pageSize,
      buildCustomersWhereClause,
      getCustomersOrderBy,
      fetchCustomers,
    ]
  );

  // Fetch customers when scheme customer IDs are available
  useEffect(() => {
    if (schemeCustomerIds.length > 0 && selectedTab === 'customers') {
      fetchCustomersList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schemeCustomerIds, pageNo, pageSize, selectedTab]);

  // Re-fetch when search changes
  useEffect(() => {
    if (schemeCustomerIds.length > 0 && selectedTab === 'customers') {
      fetchCustomersList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedSearch, selectedTab]);

  // Re-fetch customers when filters change
  useEffect(() => {
    if (schemeCustomerIds.length > 0 && selectedTab === 'customers') {
      fetchCustomersList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedFilters?.listInputItem?.[ListInputItemOptions.slab]]);

  // Build where clause for invoices query
  const buildInvoicesWhereClause = useCallback(() => {
    const where: Record<string, any> = {};

    // Filter by workspace
    if (workspaceId) {
      where.workspaceId = { _eq: workspaceId };
    }

    // Filter by invoice_ids that have lines for this scheme
    if (schemeInvoiceIds.length > 0) {
      const invoiceIdFilter = { id: { _in: schemeInvoiceIds } };

      if (where.workspaceId) {
        where._and = [
          { workspaceId: { ...where.workspaceId } },
          invoiceIdFilter,
        ];
        delete where.workspaceId;
      } else {
        Object.assign(where, invoiceIdFilter);
      }
    } else {
      // If no invoice IDs yet, return empty result
      return { id: { _in: [] } };
    }

    // Add search filter by invoice number
    if (appliedSearch && appliedSearch.trim()) {
      const searchCondition = {
        invoice_number: { _ilike: `%${appliedSearch.trim()}%` },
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

    // Add status filter based on invoiceFilter
    if (selectedTab === 'invoices' && invoiceFilter !== 'all') {
      let statusFilter: string;
      switch (invoiceFilter) {
        case 'pending':
          statusFilter = 'PENDING';
          break;
        case 'approved':
          statusFilter = 'APPROVED';
          break;
        case 'rejected':
          statusFilter = 'REJECTED';
          break;
        default:
          statusFilter = '';
      }

      if (statusFilter) {
        const statusCondition = { status: { _eq: statusFilter } };

        if (where._and) {
          where._and.push(statusCondition);
        } else if (where.id) {
          where._and = [{ id: { ...where.id } }, statusCondition];
          delete where.id;
        } else {
          Object.assign(where, statusCondition);
        }
      }
    }

    // Add CFA and Customer filters for invoices tab
    if (selectedTab === 'invoices') {
      const selectedCfaIds = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.cfa
      );
      const selectedCustomerIds = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.customers
      );

      // Build filter conditions
      // Since we're using names as both ID and value, selectedCfaIds and selectedCustomerIds
      // already contain the names we need to filter by
      const filterConditions: any[] = [];

      if (selectedCfaIds.length > 0) {
        // selectedCfaIds already contains the names (since id === name in our filter items)
        filterConditions.push({
          sellername: { _in: selectedCfaIds },
        });
      }

      if (selectedCustomerIds.length > 0) {
        // selectedCustomerIds already contains the names (since id === name in our filter items)
        filterConditions.push({
          buyername: { _in: selectedCustomerIds },
        });
      }

      if (filterConditions.length > 0) {
        const combinedFilterCondition =
          filterConditions.length === 1
            ? filterConditions[0]
            : { _and: filterConditions };

        if (where._and) {
          where._and.push(combinedFilterCondition);
        } else if (where.id) {
          where._and = [{ id: { ...where.id } }, combinedFilterCondition];
          delete where.id;
        } else {
          Object.assign(where, combinedFilterCondition);
        }
      }
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [
    workspaceId,
    schemeInvoiceIds,
    appliedSearch,
    selectedTab,
    invoiceFilter,
    appliedFilters,
  ]);

  // Fetch invoices when dependencies change
  const fetchInvoicesList = useCallback(
    (resetPage = false) => {
      if (!workspaceId || schemeInvoiceIds.length === 0) return;

      const currentPage = resetPage ? 1 : pageNo;
      if (resetPage) {
        setPageNo(1);
      }

      const offset = (currentPage - 1) * pageSize;
      const whereClause = buildInvoicesWhereClause();
      const orderBy = getInvoicesOrderBy();

      fetchInvoices({
        sellerWorkspaceId: workspaceId,
        query: {
          turnoverinvoice: {
            __args: {
              ...(whereClause && { where: whereClause }),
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
            buyername: true,
            sellername: true,
            turnoverinvoice_lines_aggregate: {
              aggregate: {
                count: true,
              },
            },
            turnoverinvoice_lines: {
              id: true,
              scheme_id: true,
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
    },
    [
      workspaceId,
      schemeInvoiceIds,
      pageNo,
      pageSize,
      buildInvoicesWhereClause,
      getInvoicesOrderBy,
      fetchInvoices,
    ]
  );

  // Fetch invoices when scheme invoice IDs are available
  useEffect(() => {
    if (schemeInvoiceIds.length > 0 && selectedTab === 'invoices') {
      fetchInvoicesList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schemeInvoiceIds, pageNo, pageSize, selectedTab, invoiceFilter]);

  // Re-fetch invoices when search changes
  useEffect(() => {
    if (schemeInvoiceIds.length > 0 && selectedTab === 'invoices') {
      fetchInvoicesList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appliedSearch, selectedTab]);

  // Re-fetch invoices when filters change
  useEffect(() => {
    if (schemeInvoiceIds.length > 0 && selectedTab === 'invoices') {
      fetchInvoicesList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    appliedFilters?.listInputItem?.[ListInputItemOptions.cfa],
    appliedFilters?.listInputItem?.[ListInputItemOptions.customers],
  ]);

  // Fetch distinct CFAs and Customers from invoices when invoices tab is opened
  useEffect(() => {
    if (
      selectedTab === 'invoices' &&
      schemeInvoiceIds.length > 0 &&
      workspaceId
    ) {
      // Fetch all invoices (with high limit) to get distinct CFAs and customers
      fetchInvoiceFilterOptions({
        sellerWorkspaceId: workspaceId,
        query: {
          turnoverinvoice: {
            __args: {
              where: {
                id: { _in: schemeInvoiceIds },
                workspaceId: { _eq: workspaceId },
              },
              limit: 10000, // High limit to get all invoices for filter options
            },
            sellername: true,
            buyername: true,
          },
        },
      });
    }
  }, [selectedTab, schemeInvoiceIds, workspaceId, fetchInvoiceFilterOptions]);

  // Populate CFA and Customer filter options from invoice response
  useEffect(() => {
    if (
      selectedTab === 'invoices' &&
      invoiceFilterOptionsData &&
      schemeInvoiceIds.length > 0
    ) {
      const responseData =
        (invoiceFilterOptionsData as any)?.data || invoiceFilterOptionsData;

      // Extract unique CFAs (sellers) and Customers (buyers) from invoices
      const cfaSet = new Set<string>();
      const customerSet = new Set<string>();
      const invoices = responseData?.turnoverinvoice || [];

      invoices.forEach((invoice: any) => {
        if (invoice.sellername && invoice.sellername.trim()) {
          cfaSet.add(invoice.sellername.trim());
        }
        if (invoice.buyername && invoice.buyername.trim()) {
          customerSet.add(invoice.buyername.trim());
        }
      });

      // Create filter input items - use name as ID for consistency
      const cfaInputItems = Array.from(cfaSet)
        .sort()
        .map((name) => ({
          id: name, // Use name as ID for consistency
          value: name,
          selected: false,
        }));

      const customerInputItems = Array.from(customerSet)
        .sort()
        .map((name) => ({
          id: name, // Use name as ID for consistency
          value: name,
          selected: false,
        }));

      // Preserve existing selections when updating filter options
      const existingCfaFilters =
        appliedFilters?.listInputItem?.[ListInputItemOptions.cfa] || [];
      const existingCustomerFilters =
        appliedFilters?.listInputItem?.[ListInputItemOptions.customers] || [];

      // Merge existing selections with new options
      const mergedCfaItems = cfaInputItems.map((item) => {
        const existing = existingCfaFilters.find(
          (f) => f.value === item.value || f.id === item.id
        );
        // Preserve selection state if item already exists
        return existing ? { ...item, selected: existing.selected } : item;
      });

      const mergedCustomerItems = customerInputItems.map((item) => {
        const existing = existingCustomerFilters.find(
          (f) => f.value === item.value || f.id === item.id
        );
        // Preserve selection state if item already exists
        return existing ? { ...item, selected: existing.selected } : item;
      });

      // Dispatch filter options
      dispatch(
        addListInputItems({
          key: ListInputItemOptions.cfa,
          inputItems: mergedCfaItems,
        })
      );

      dispatch(
        addListInputItems({
          key: ListInputItemOptions.customers,
          inputItems: mergedCustomerItems,
        })
      );
    }
  }, [
    selectedTab,
    invoiceFilterOptionsData,
    schemeInvoiceIds,
    dispatch,
    // Note: We don't include appliedFilters in dependencies to avoid infinite loops
    // The merge logic above handles preserving selections
  ]);

  // Handle search
  const handleKeyEnter = () => {
    setAppliedSearch(searchText.trim());
    setPageNo(1);
  };

  const onClearSearch = () => {
    setAppliedSearch('');
    setPageNo(1);
  };

  // Clear applied search when search text is cleared
  useEffect(() => {
    if (!searchText?.trim()) {
      setAppliedSearch('');
      setPageNo(1);
    }
  }, [searchText]);

  // Transform customers data
  const turnOverSchemeCustomers: TurnOverSchemeCustomer[] = useMemo(() => {
    const responseData = (customersData as any)?.data || customersData;
    const customers = responseData?.turnover_customer || [];
    const slabs = turnOverSchemeSummaryDetails.slabs;

    const transformed = customers.map((customer: any) => {
      const contributionAmount = Number(customer.contribution_amount) || 0;
      const slab = getCustomerSlab(contributionAmount, slabs);

      return {
        id: customer.id || customer.customer_id || '',
        customerName: customer.customer_name || '-',
        contactName: customer.company_name || '-',
        totalInvoices: customer.total_invoice || 0,
        invoicesAmount: customer.total_invoice_amount || 0,
        contributionSKUs: customer.scheme_sku_count || 0,
        contributionAmount,
        slab,
        actionLabel: 'View' as const,
      };
    });
    return transformed;
  }, [customersData, turnOverSchemeSummaryDetails.slabs]);

  // Helper to map invoice status
  const mapInvoiceStatus = (
    status: string | null | undefined
  ): TurnOverSchemeInvoiceStatus => {
    if (!status) return 'PENDING';
    const upperStatus = status.toUpperCase();
    if (upperStatus === 'APPROVED') return 'APPROVED';
    if (upperStatus === 'REJECTED') return 'REJECTED';
    if (upperStatus.includes('DUPLICATE')) return 'Pending (Duplicate)';
    return 'PENDING';
  };

  // Transform invoices data
  const turnOverSchemeInvoices: TurnOverSchemeInvoice[] = useMemo(() => {
    const responseData = (invoicesData as any)?.data || invoicesData;
    const invoices = responseData?.turnoverinvoice || [];

    return invoices.map((invoice: any) => {
      // Count total ordered SKUs (all lines)
      const orderedSKUs =
        invoice.turnoverinvoice_lines_aggregate?.aggregate?.count || 0;

      // Count contribution SKUs (lines with matching scheme_id)
      // Access lines from the query result - they should be included in the response
      const invoiceLines = (invoice as any).turnoverinvoice_lines || [];
      const contributionSKUs = invoiceLines.filter(
        (line: any) => line.scheme_id === schemeId
      ).length;

      // Format invoice date
      const invoiceDate = invoice.invoice_date
        ? moment(invoice.invoice_date).format('DD/MM/YYYY')
        : '-';

      return {
        id: invoice.id,
        invoiceNumber: invoice.invoice_number || '-',
        invoiceDate,
        status: mapInvoiceStatus(invoice.status),
        seller: {
          name: invoice.sellername || '-',
          contactName: invoice.sellername || '-', // Using sellername as contactName if available
        },
        buyerName: invoice.buyername || '-',
        invoicesAmount: Number(invoice.invoice_amount) || 0,
        orderedSKUs,
        contributionSKUs,
      };
    });
  }, [invoicesData, schemeId]);

  // Mock data - remove this after integration is complete
  const turnOverSchemeInvoicesMock: TurnOverSchemeInvoice[] = [
    {
      id: 'inv-1',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'PENDING',
      seller: { name: 'Agra Chemicals Pvt Ltd', contactName: 'Nisha Patel' },
      buyerName: 'Vihaan Bhat',
      invoicesAmount: 20000,
      orderedSKUs: 25,
      contributionSKUs: 6,
    },
    {
      id: 'inv-2',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'REJECTED',
      seller: { name: 'Haldirams Foods Ltd', contactName: 'Saanvi Sharma' },
      buyerName: 'Aditya Iyer',
      invoicesAmount: 70000,
      orderedSKUs: 15,
      contributionSKUs: 1,
    },
    {
      id: 'inv-3',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'APPROVED',
      seller: { name: 'Durables India Pvt Ltd', contactName: 'Atharv Reddy' },
      buyerName: 'Nisha Saxena',
      invoicesAmount: 53415,
      orderedSKUs: 7,
      contributionSKUs: 2,
    },
    {
      id: 'inv-4',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'APPROVED',
      seller: { name: 'Federal Mogul Goetze India Ltd', contactName: 'Phone' },
      buyerName: 'Navya Sharma',
      invoicesAmount: 32394,
      orderedSKUs: 15,
      contributionSKUs: 1,
    },
    {
      id: 'inv-5',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'APPROVED',
      seller: { name: 'Emami Agrotech Ltd', contactName: 'Diya Singh' },
      buyerName: 'Diya Menon',
      invoicesAmount: 50377,
      orderedSKUs: 9,
      contributionSKUs: 4,
    },
    {
      id: 'inv-6',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'Pending (Duplicate)',
      seller: { name: 'Kwality Limited', contactName: 'Meera Verma' },
      buyerName: 'Tara Gupta',
      invoicesAmount: 82562,
      orderedSKUs: 16,
      contributionSKUs: 4,
    },
    {
      id: 'inv-7',
      invoiceNumber: 'INV001',
      invoiceDate: '10/11/2025',
      status: 'APPROVED',
      seller: { name: 'Jindal Stainless Ltd', contactName: 'Aditi Nair' },
      buyerName: 'Pari Nair',
      invoicesAmount: 80618,
      orderedSKUs: 8,
      contributionSKUs: 2,
    },
  ];

  // Filtering is now handled in GraphQL query, so no need for in-memory filtering
  const filteredInvoices = turnOverSchemeInvoices;

  // For customers tab, use fetched data with pagination from API
  // For invoices tab, use filtered and paginated mock data
  const activeList =
    selectedTab === 'customers' ? turnOverSchemeCustomers : filteredInvoices;

  // Get total count from API for both customers and invoices
  const customersResponseData = (customersData as any)?.data || customersData;
  const invoicesResponseData = (invoicesData as any)?.data || invoicesData;
  const customersTotalCount =
    customersResponseData?.turnover_customer_aggregate?.aggregate?.count || 0;
  const invoicesTotalCount =
    invoicesResponseData?.turnoverinvoice_aggregate?.aggregate?.count || 0;
  const totalCount =
    selectedTab === 'customers' ? customersTotalCount : invoicesTotalCount;

  const lastPage = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePageNo = Math.min(pageNo, lastPage);
  const startRecord = totalCount === 0 ? 0 : (safePageNo - 1) * pageSize + 1;
  const endRecord = Math.min(totalCount, safePageNo * pageSize);

  // For both customers and invoices, pagination and sorting are handled by API
  const paginatedList = useMemo(() => {
    return activeList;
  }, [activeList, selectedTab]);

  // Re-fetch when sort column/direction changes (reset to page 1)
  const isSortInitialMount = useRef(true);
  useEffect(() => {
    if (isSortInitialMount.current) {
      isSortInitialMount.current = false;
      return;
    }
    if (schemeCustomerIds.length > 0 && selectedTab === 'customers') {
      fetchCustomersList(true);
    }
    if (schemeInvoiceIds.length > 0 && selectedTab === 'invoices') {
      fetchInvoicesList(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortBy, sortDirection]);

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const handleTabChange = (tab: TurnoverSchemeDetailsTab) => {
    // Clear applied filters when switching tabs so customers-tab filters don't show on invoices tab and vice versa
    dispatch(clearAppliedFilter());
    setSelectedTab(tab);
    setPageNo(1);
    setInvoiceFilter('all');
    setSortBy('');
    setSortDirection('ASC');
    // Fetch invoices when switching to invoices tab
    if (tab === 'invoices' && schemeInvoiceIds.length > 0) {
      fetchInvoicesList(true);
    }
  };

  // Handle customer view click - switch to invoices tab and filter by customer
  const handleCustomerView = useCallback(
    (customerName: string) => {
      // Switch to invoices tab first
      setSelectedTab('invoices');
      setPageNo(1);
      setInvoiceFilter('all');

      // Get existing customer filters
      const existingCustomerFilters =
        appliedFilters?.listInputItem?.[ListInputItemOptions.customers] || [];

      // Update customer filters to select only the clicked customer
      // First, deselect all existing filters
      let updatedCustomerFilters = existingCustomerFilters.map((item) => ({
        ...item,
        selected: false,
      }));

      // Find and select the matching customer, or add it if not in the list
      const customerIndex = updatedCustomerFilters.findIndex(
        (item) => item.value === customerName || item.id === customerName
      );

      if (customerIndex >= 0) {
        // Customer exists in filter list, select it
        updatedCustomerFilters[customerIndex] = {
          ...updatedCustomerFilters[customerIndex],
          selected: true,
        };
      } else {
        // Customer not in filter list yet, add it as selected
        updatedCustomerFilters.push({
          id: customerName,
          value: customerName,
          selected: true,
        });
      }

      // Update the customer filter
      dispatch(
        updateListInputItem({
          key: ListInputItemOptions.customers,
          value: updatedCustomerFilters,
        })
      );
      // Sync filters to appliedFilters so the invoice query uses the selected customer (same as clicking Apply in filter drawer)
      dispatch(updateAppliedFilters());

      // Invoice list will refetch via the effect that depends on appliedFilters.listInputItem.customers
    },
    [appliedFilters, schemeInvoiceIds, dispatch]
  );

  const activeColumnConfig =
    selectedTab === 'customers'
      ? (turnoverSchemeCustomerConfig as any)
      : (turnoverSchemeInvoicesConfig as any);
  const columns = useReactTableCell(
    activeColumnConfig,
    setSortBy,
    sortDirection,
    (dir: string) => setSortDirection(dir),
    SHARED_SVGS.SortIcon
  );

  return {
    turnOverSchemeSummaryDetails,
    turnOverSchemeCustomers,
    turnOverSchemeInvoices,
    // Loading state
    isLoading:
      isSchemeLoading ||
      isCustomerIdsLoading ||
      isCustomersLoading ||
      isInvoiceLineIdsLoading ||
      (selectedTab === 'invoices' && isInvoicesLoading),
    schemeId,
    // UI state + derived values (moved from component)
    selectedTab,
    handleTabChange,
    invoiceFilter,
    setInvoiceFilter,
    openCalender,
    setOpenCalender,
    dateRange,
    setDateRange,
    pageNo: safePageNo,
    setPageNo,
    pageSize,
    onSelectPageSize,
    totalCount,
    lastPage,
    startRecord,
    endRecord,
    paginatedList,
    columns,
    handleKeyEnter,
    onClearSearch,
    handleCustomerView,
  };
};
