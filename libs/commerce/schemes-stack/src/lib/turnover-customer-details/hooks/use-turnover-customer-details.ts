import { useMemo, useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import {
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  useLazyGetTurnoverCustomerDetailsQuery,
  useLazyGetTurnoverCustomerSchemesQuery,
  useLazyGetTurnoverCustomerInvoicesQuery,
} from '@zonofi/graph-ql-store';
import moment from 'moment';

export type TurnOverCustomerDetailsSummary = {
  customerName: string;
  contactName: string;
  customerCode: string;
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
  | 'Pending'
  | 'Approved'
  | 'Rejected'
  | 'Duplicate';

export type TurnOverCustomerInvoice = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  status: TurnOverCustomerInvoiceStatus;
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

const getSlabName = (
  slabValue: number | null
): 'Slab 1' | 'Slab 2' | 'Slab 3' => {
  // This is a placeholder - you may need to adjust based on actual slab logic
  if (!slabValue) return 'Slab 1';
  if (slabValue <= 40000) return 'Slab 1';
  if (slabValue <= 60000) return 'Slab 2';
  return 'Slab 3';
};

export const useTurnoverCustomerDetails = () => {
  const { id: customerId } = useParams<{ id: string }>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey) || '';
  const [appliedSearch, setAppliedSearch] = useState('');

  const [selectedTab, setSelectedTab] =
    useState<TurnoverCustomerDetailsTab>('schemes');
  const [invoiceFilter, setInvoiceFilter] =
    useState<TurnoverCustomerInvoiceFilter>('all');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [openCalender, setOpenCalender] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(),
  });

  // GraphQL queries
  const [getCustomerDetails, customerDetailsResponse] =
    useLazyGetTurnoverCustomerDetailsQuery();
  const [getCustomerSchemes, customerSchemesResponse] =
    useLazyGetTurnoverCustomerSchemesQuery();
  const [getCustomerInvoices, customerInvoicesResponse] =
    useLazyGetTurnoverCustomerInvoicesQuery();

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
          scheme_sku_count: true,
          contribution_amount: true,
          scheme_count: true,
          workspaceId: true,
        },
      },
    });
  }, [customerId, workspaceId, getCustomerDetails]);

  // Build where clause for schemes query - get schemes through invoice lines
  const buildSchemesWhereClause = useCallback(() => {
    const where: Record<string, any> = {
      workspace_id: { _eq: workspaceId },
      // Filter schemes that have invoice lines for this customer
      turnoverinvoice_lines: {
        turnoverinvoice: {
          customerId: { _eq: customerId },
          workspaceId: { _eq: workspaceId },
        },
      },
    };

    // Add search filter
    if (appliedSearch && appliedSearch.trim()) {
      where._or = [
        { name: { _ilike: `%${appliedSearch.trim()}%` } },
        { code: { _ilike: `%${appliedSearch.trim()}%` } },
      ];
    }

    // Add date filter
    if (dateRange.startDate && dateRange.endDate) {
      const startDate = moment(dateRange.startDate).format('YYYY-MM-DD');
      const endDate = moment(dateRange.endDate).format('YYYY-MM-DD');
      where._and = [
        { start_date: { _gte: startDate } },
        { end_date: { _lte: endDate } },
      ];
    }

    return where;
  }, [workspaceId, customerId, appliedSearch, dateRange]);

  // Build where clause for invoices query
  const buildInvoicesWhereClause = useCallback(() => {
    const where: Record<string, any> = {
      customerId: { _eq: customerId },
      workspaceId: { _eq: workspaceId },
    };

    // Add status filter
    if (invoiceFilter !== 'all') {
      const statusMap: Record<string, string[]> = {
        pending: ['Pending', 'Duplicate'],
        approved: ['Approved'],
        rejected: ['Rejected'],
      };
      where.status = { _in: statusMap[invoiceFilter] };
    }

    // Add search filter
    if (appliedSearch && appliedSearch.trim()) {
      where.invoice_number = { _ilike: `%${appliedSearch.trim()}%` };
    }

    // Add date filter
    if (dateRange.startDate && dateRange.endDate) {
      const startDate = moment(dateRange.startDate).format('YYYY-MM-DD');
      const endDate = moment(dateRange.endDate).format('YYYY-MM-DD');
      where.invoice_date = {
        _gte: startDate,
        _lte: endDate,
      };
    }

    return where;
  }, [customerId, workspaceId, invoiceFilter, appliedSearch, dateRange]);

  // Fetch schemes - also need invoices to aggregate stats
  useEffect(() => {
    if (!customerId || !workspaceId || selectedTab !== 'schemes') return;

    const whereClause = buildSchemesWhereClause();
    const offset = (pageNo - 1) * pageSize;

    // Fetch schemes
    getCustomerSchemes({
      sellerWorkspaceId: workspaceId,
      query: {
        turnover_scheme: {
          __args: {
            where: whereClause,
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
          turnover_scheme_slabs: {
            id: true,
            value: true,
            reward: true,
          },
        },
        turnover_scheme_aggregate: {
          __args: {
            where: whereClause,
          },
          aggregate: {
            count: true,
          },
        },
      },
    });

    // Also fetch all invoices for this customer to aggregate scheme stats
    // We'll fetch without pagination limit to get all invoices for aggregation
    getCustomerInvoices({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          __args: {
            where: {
              customerId: { _eq: customerId },
              workspaceId: { _eq: workspaceId },
            },
            limit: 1000, // Fetch up to 1000 invoices for aggregation
          },
          id: true,
          invoice_amount: true,
          turnoverinvoice_lines: {
            id: true,
            scheme_id: true,
            total_amount: true,
            turnover_scheme: {
              id: true,
            },
          },
        },
      },
    });
  }, [
    customerId,
    workspaceId,
    selectedTab,
    pageNo,
    pageSize,
    buildSchemesWhereClause,
    getCustomerSchemes,
    getCustomerInvoices,
  ]);

  // Fetch invoices
  useEffect(() => {
    if (!customerId || !workspaceId || selectedTab !== 'invoices') return;

    const whereClause = buildInvoicesWhereClause();
    const offset = (pageNo - 1) * pageSize;

    getCustomerInvoices({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          __args: {
            where: whereClause,
            order_by: [{ created_at: 'desc' }],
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
  }, [
    customerId,
    workspaceId,
    selectedTab,
    pageNo,
    pageSize,
    invoiceFilter,
    buildInvoicesWhereClause,
    getCustomerInvoices,
  ]);

  // Transform customer details
  const customerSummaryDetails: TurnOverCustomerDetailsSummary = useMemo(() => {
    const customer = customerDetailsResponse?.data?.turnover_customer_by_pk;
    if (!customer) {
      return {
        customerName: '-',
        contactName: '-',
        customerCode: customerId || '-',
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

    return {
      customerName: customer.customer_name || '-',
      contactName: customer.company_name || '-',
      customerCode: customer.customer_id || customerId || '-',
      kpis: {
        totalSchemes: customer.scheme_count || 0,
        totalInvoices: customer.total_invoice || 0,
        totalInvoicesAmount: customer.total_invoice_amount || 0,
        ourProductsAmount: customer.total_invoice_amount || 0, // Assuming same for now
        contributionSKUs: customer.scheme_sku_count || 0,
        contributionAmount: Number(customer.contribution_amount) || 0,
      },
    };
  }, [customerDetailsResponse?.data, customerId]);

  // Transform schemes data - aggregate from invoices
  const customerSchemes: TurnOverCustomerScheme[] = useMemo(() => {
    const schemes = customerSchemesResponse?.data?.turnover_scheme || [];
    const invoices = customerInvoicesResponse?.data?.turnoverinvoice || [];

    // Aggregate scheme statistics from invoices
    const schemeStats = new Map<
      string,
      {
        totalInvoices: number;
        totalInvoicesAmount: number;
        contributionSKUs: number;
        contributionAmount: number;
      }
    >();

    invoices.forEach((inv) => {
      inv.turnoverinvoice_lines?.forEach((line) => {
        if (line.scheme_id && line.turnover_scheme) {
          const schemeId = line.scheme_id;
          const stats = schemeStats.get(schemeId) || {
            totalInvoices: 0,
            totalInvoicesAmount: 0,
            contributionSKUs: 0,
            contributionAmount: 0,
          };

          // Count unique invoices per scheme
          if (!stats.totalInvoices) {
            stats.totalInvoices = 1;
          }
          stats.totalInvoicesAmount += Number(inv.invoice_amount) || 0;
          stats.contributionSKUs += 1; // Count invoice lines with this scheme
          // contributionAmount calculated from line totals
          stats.contributionAmount += Number(line.total_amount || 0);

          schemeStats.set(schemeId, stats);
        }
      });
    });

    return schemes.map((scheme) => {
      const status = getSchemeStatus(scheme.start_date, scheme.end_date);
      const slab = scheme.turnover_scheme_slabs?.[0] || null;
      const slabName = slab ? getSlabName(slab.value) : 'Slab 1';
      const stats = schemeStats.get(scheme.id) || {
        totalInvoices: 0,
        totalInvoicesAmount: 0,
        contributionSKUs: 0,
        contributionAmount: 0,
      };

      return {
        id: scheme.id,
        schemeName: scheme.name,
        schemeCode: scheme.code,
        startDate: formatDate(scheme.start_date),
        endDate: formatDate(scheme.end_date),
        durationLabel: getDurationLabel(scheme.start_date, scheme.end_date),
        status,
        totalInvoices: stats.totalInvoices,
        totalInvoicesAmount: stats.totalInvoicesAmount,
        contributionSKUs: stats.contributionSKUs,
        contributionAmount: stats.contributionAmount,
        slab: {
          slabName,
          slabTargetAmount: slab?.value || 0,
        },
        actionLabel: 'View',
      };
    });
  }, [customerSchemesResponse?.data, customerInvoicesResponse?.data]);

  // Transform invoices data
  const customerInvoices: TurnOverCustomerInvoice[] = useMemo(() => {
    const invoices = customerInvoicesResponse?.data?.turnoverinvoice || [];
    return invoices.map((inv) => {
      // Get the first scheme from invoice lines (or use the most common one)
      const invoiceLine = inv.turnoverinvoice_lines?.[0];
      const scheme = invoiceLine?.turnover_scheme;
      const schemeStatus = scheme
        ? getSchemeStatus(scheme.start_date, scheme.end_date)
        : 'Active';

      // Map validationStatus to invoice status
      let invoiceStatus: TurnOverCustomerInvoiceStatus = 'Pending';
      if (inv.validationStatus === 'Approved') {
        invoiceStatus = 'Approved';
      } else if (inv.validationStatus === 'Rejected') {
        invoiceStatus = 'Rejected';
      } else if (inv.status === 'Duplicate') {
        invoiceStatus = 'Duplicate';
      }

      // Calculate contribution SKUs and amount from invoice lines
      // This is a placeholder - you may need to adjust based on actual data structure
      const contributionSKUs =
        inv.turnoverinvoice_lines_aggregate?.aggregate?.count || 0;
      const contributionAmount = 0; // TODO: Calculate from invoice lines

      return {
        id: inv.id,
        invoiceNumber: inv.invoice_number || '-',
        invoiceDate: formatDate(inv.invoice_date),
        status: invoiceStatus,
        appliedScheme: {
          schemeName: scheme?.name || '-',
          schemeCode: scheme?.code || '-',
          status: schemeStatus,
        },
        invoiceSKUs: contributionSKUs,
        invoiceAmount: Number(inv.invoice_amount) || 0,
        contributionSKUs,
        contributionAmount,
        submittedBy: {
          name: inv.submittedby || '-',
          date: formatDate(inv.created_at),
        },
      };
    });
  }, [customerInvoicesResponse?.data]);

  // Re-fetch invoices when tab changes to schemes (for aggregation)
  useEffect(() => {
    if (selectedTab === 'schemes' && customerId && workspaceId) {
      getCustomerInvoices({
        sellerWorkspaceId: workspaceId,
        query: {
          turnoverinvoice: {
            __args: {
              where: {
                customerId: { _eq: customerId },
                workspaceId: { _eq: workspaceId },
              },
              limit: 1000,
            },
            id: true,
            invoice_amount: true,
            turnoverinvoice_lines: {
              id: true,
              scheme_id: true,
              total_amount: true,
              turnover_scheme: {
                id: true,
              },
            },
          },
        },
      });
    }
  }, [selectedTab, customerId, workspaceId, getCustomerInvoices]);

  const filteredInvoices = useMemo(() => {
    // Filtering is already done in the query, so return as is
    return customerInvoices;
  }, [customerInvoices]);

  const activeList =
    selectedTab === 'schemes' ? customerSchemes : filteredInvoices;

  // Get total count from API response
  const totalCount = useMemo(() => {
    if (selectedTab === 'schemes') {
      return (
        customerSchemesResponse?.data?.turnover_scheme_aggregate?.aggregate
          ?.count || 0
      );
    } else {
      return (
        customerInvoicesResponse?.data?.turnoverinvoice_aggregate?.aggregate
          ?.count || 0
      );
    }
  }, [selectedTab, customerSchemesResponse, customerInvoicesResponse]);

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
    setSelectedTab(tab);
    setPageNo(1);
    setInvoiceFilter('all');
    setAppliedSearch('');
  };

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

  return {
    customerSummaryDetails,
    customerSchemes,
    customerInvoices,
    // UI state
    selectedTab,
    handleTabChange,
    invoiceFilter,
    setInvoiceFilter,
    openCalender,
    setOpenCalender,
    dateRange,
    setDateRange,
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
