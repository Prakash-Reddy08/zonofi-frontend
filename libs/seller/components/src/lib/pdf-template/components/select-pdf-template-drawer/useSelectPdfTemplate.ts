import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useAppSelector,
  getWorkspaceId,
  getAppliedFilters,
} from '@zonofi/seller-rtk-store';
import { useLazyGetTurnoverInvoicesQuery } from '@zonofi/graph-ql-store';
import moment from 'moment';

export type SelectPdfInvoice = {
  id: string;
  invoiceNumber: string;
  invoiceAmount: number;
  customerName: string;
  dueDate: string;
};

export const useSelectPdfTemplate = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [searchText, setSearchText] = useState('');

  const [getTurnoverInvoices, getTurnoverInvoicesResponse] =
    useLazyGetTurnoverInvoicesQuery();

  // Build where clause for fetching invoices
  const buildWhereClause = useCallback(() => {
    const where: Record<string, any> = {
      workspaceId: { _eq: workspaceId },
      // Only fetch approved invoices for PDF generation
      status: { _eq: 'APPROVED' },
    };

    // Add search filter
    if (searchText && searchText.trim()) {
      const searchCondition = {
        _or: [
          { invoice_number: { _ilike: `%${searchText.trim()}%` } },
          { buyername: { _ilike: `%${searchText.trim()}%` } },
        ],
      };

      where._and = [searchCondition];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }, [workspaceId, searchText]);

  // Fetch invoices
  const fetchInvoices = useCallback(() => {
    if (!workspaceId) return;

    const offset = (pageNo - 1) * pageSize;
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
          buyername: true,
          invoice_date: true,
          created_at: true,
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
  }, [workspaceId, pageNo, pageSize, buildWhereClause, getTurnoverInvoices]);

  // Fetch on mount and when dependencies change
  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  // Handle search
  const handleSearch = useCallback((value: string) => {
    setSearchText(value);
    setPageNo(1); // Reset to first page on search
  }, []);

  // Handle page size change
  const onSelectPageSize = useCallback((size: number) => {
    setPageSize(size);
    setPageNo(1);
  }, []);

  // Transform invoice data
  const invoices: SelectPdfInvoice[] = useMemo(() => {
    return (getTurnoverInvoicesResponse?.data?.turnoverinvoice || []).map(
      (inv) => ({
        id: inv.id,
        invoiceNumber: inv.invoice_number ?? '-',
        invoiceAmount:
          typeof inv.invoice_amount === 'number'
            ? inv.invoice_amount
            : Number(inv.invoice_amount) || 0,
        customerName: inv.buyername ?? '-',
        dueDate: inv.invoice_date
          ? moment(inv.invoice_date).format('DD MMM, YYYY')
          : '-',
      })
    );
  }, [getTurnoverInvoicesResponse?.data?.turnoverinvoice]);

  const totalCount =
    getTurnoverInvoicesResponse?.data?.turnoverinvoice_aggregate?.aggregate
      ?.count ?? 0;

  const startRecord = totalCount === 0 ? 0 : (pageNo - 1) * pageSize + 1;
  const endRecord =
    totalCount === 0
      ? 0
      : Math.min(startRecord + invoices.length - 1, totalCount);

  return {
    invoices,
    isLoading: Boolean(getTurnoverInvoicesResponse?.isLoading),
    isError: Boolean(getTurnoverInvoicesResponse?.isError),
    pageNo,
    pageSize,
    setPageNo,
    onSelectPageSize,
    totalCount,
    startRecord,
    endRecord,
    searchText,
    handleSearch,
  };
};
