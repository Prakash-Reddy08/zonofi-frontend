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
import moment from 'moment';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLazyGetTurnoverInvoicesQuery } from '@zonofi/graph-ql-store';

export type TurnOverPendingInvoiceStatus =
  | 'Pending'
  | 'Product Not Found'
  | 'Parsing Failed'
  | 'Duplicate Invoice'
  | 'Buyer Not Found'
  | 'Distributor/CFA Not Found';

export type TurnOverPendingInvoiceListItem = {
  id: string;
  invoiceNumber: string;
  invoiceDate: string;
  submittedByName: string;
  submittedOn: string;
  status: TurnOverPendingInvoiceStatus;
  distributorName: string;
  distributorContactName: string;
  buyerName: string;
  invoiceSkus: number;
  invoiceAmount: number;
};

// Status filter options
const PENDING_INVOICE_STATUS_OPTIONS: TurnOverPendingInvoiceStatus[] = [
  'Pending',
  'Product Not Found',
  'Parsing Failed',
  'Duplicate Invoice',
  'Buyer Not Found',
  'Distributor/CFA Not Found',
];

export const useTurnoverPendingInvoices = () => {
  // CustomHeader uses a shared search key; we "apply" it on Enter.
  const searchText = useAppSelector(getSearchKey) || '';
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getTurnoverInvoices, getTurnoverInvoicesResponse] =
    useLazyGetTurnoverInvoicesQuery();

  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(moment().format()),
  };

  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [openCalender, setOpenCalender] = useState(false);

  // Initialize status filter options
  useEffect(() => {
    const statusInputItems = PENDING_INVOICE_STATUS_OPTIONS.map((status) => ({
      id: status,
      value: status,
      selected: false,
    }));

    dispatch(
      addListInputItems({
        key: ListInputItemOptions.pendingInvoiceStatus,
        inputItems: statusInputItems,
      })
    );
  }, []);

  // Get selected status filters
  const getSelectedStatusFilter = useCallback(() => {
    return getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.pendingInvoiceStatus
    );
  }, [appliedFilters]);

  // Build GraphQL where clause based on filters
  const buildWhereClause = useCallback(() => {
    const where: Record<string, any> = {};

    // Add search filter
    if (searchText && searchText.trim()) {
      where._or = [
        { invoice_number: { _ilike: `%${searchText.trim()}%` } },
        { submittedby: { _ilike: `%${searchText.trim()}%` } },
        { buyername: { _ilike: `%${searchText.trim()}%` } },
        { cfa: { _ilike: `%${searchText.trim()}%` } },
      ];
    }

    // Add status filter
    const selectedStatus = getSelectedStatusFilter();
    if (selectedStatus.length > 0) {
      const statusCondition = { status: { _in: selectedStatus } };

      if (where._or) {
        // If search is applied, combine with _and
        where._and = [{ _or: where._or }, statusCondition];
        delete where._or;
      } else {
        where.status = { _in: selectedStatus };
      }
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [searchText, getSelectedStatusFilter]);

  // Fetch pending invoices with filters
  const fetchPendingInvoices = useCallback(
    (resetPage = false) => {
      if (!workspaceId) return;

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
            id: true,
            invoice_number: true,
            invoice_amount: true,
            invoice_date: true,
            submittedby: true,
            status: true,
            buyername: true,
            cfa: true,
            customerId: true,
            sellername: true,
            created_at: true,
            turnoverinvoice_lines: {
              id: true,
              product_name: true,
              quantity: true,
              totalamount: true,
            },
            turnoverinvoice_detail: {
              buyerdetails: true,
              distributordetails: true,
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
    [workspaceId, pageNo, pageSize, buildWhereClause, getTurnoverInvoices]
  );

  // Fetch invoices on mount and when dependencies change
  useEffect(() => {
    fetchPendingInvoices();
  }, [workspaceId, pageNo, pageSize]);

  // Re-fetch when filters change
  useEffect(() => {
    fetchPendingInvoices(true);
  }, [appliedFilters]);

  const handleKeyEnter = () => {
    setPageNo(1);
  };

  const onClearSearch = () => {
    fetchPendingInvoices(true);
  };

  useEffect(() => {
    getTurnoverInvoices({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          turnoverinvoice_lines_aggregate: {
            aggregate: {
              count: true,
            },
          },
          status: true,
          sellername: true,
          invoice_number: true,
          id: true,
          invoice_amount: true,
          invoice_date: true,
          submittedby: true,
          // cfa: true,
          buyername: true,
          created_at: true,
          customerId: true,
          updated_at: true,
          __args: {
            where: {
              status: { _eq: 'Pending' },
              ...(searchText
                ? {
                    invoice_number: {
                      _ilike: `%${searchText}%`,
                    },
                    submittedby: {
                      _ilike: `%${searchText}%`,
                    },
                    buyername: {
                      _ilike: `%${searchText}%`,
                    },
                  }
                : {}),
            },
            order_by: [{ created_at: 'desc' }],
            limit: pageSize,
            offset: (pageNo - 1) * pageSize,
          },
        },
        turnoverinvoice_aggregate: {
          aggregate: {
            count: true,
          },
        },
      },
    });
  }, [pageNo, pageSize]);

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const invoices: TurnOverPendingInvoiceListItem[] = useMemo(() => {
    return (getTurnoverInvoicesResponse?.data?.turnoverinvoice || []).map(
      (inv) => {
        const skuCount =
          inv.turnoverinvoice_lines_aggregate?.aggregate?.count ?? 0;
        const invoiceAmount =
          typeof inv.invoice_amount === 'number'
            ? inv.invoice_amount
            : Number(inv.invoice_amount);

        return {
          id: inv.id,
          invoiceNumber: inv.invoice_number,
          invoiceDate: inv.invoice_date
            ? moment(inv.invoice_date).format('DD/MM/YYYY')
            : '-',
          submittedByName: inv.sellername || inv.submittedby,
          submittedOn: inv.created_at
            ? moment(inv.created_at).format('DD/MM/YY')
            : '-',
          status: (inv.status as TurnOverPendingInvoiceStatus) || 'Pending',
          distributorName: inv.sellername,
          distributorContactName: inv.submittedby,
          buyerName: inv.buyername,
          invoiceSkus: skuCount,
          invoiceAmount: Number.isFinite(invoiceAmount) ? invoiceAmount : 0,
        };
      }
    );
  }, [getTurnoverInvoicesResponse]);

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
    isLoading: Boolean(getTurnoverInvoicesResponse?.isLoading),
    isError: Boolean(getTurnoverInvoicesResponse?.isError),
  };
};
