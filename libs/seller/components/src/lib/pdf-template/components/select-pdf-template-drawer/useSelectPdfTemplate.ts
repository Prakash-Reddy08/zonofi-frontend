import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useAppSelector,
  getWorkspaceId,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

export type SelectPdfInvoice = {
  id: string;
  invoiceNumber: string;
  invoiceAmount: number;
  customerName: string;
  dueDate: string;
  inviteId: string;
};

export const useSelectPdfTemplate = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [searchText, setSearchText] = useState('');

  const [getInvoiceList, getInvoiceListResponse] = useLazyGetInvoiceListQuery();

  const buildRequestObject = useCallback(() => {
    const requestObject: any = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      sortBy: 'invoiceDate',
      sortDirection: 'DESC',
      startDate: `${moment().subtract(30, 'days').format('YYYY-MM-DD')} 00:00:00`,
      endDate: `${moment().format('YYYY-MM-DD')} 23:59:59`,
    };

    if (searchText && searchText.trim()) {
      requestObject.searchKey = searchText.trim();
    }

    return requestObject;
  }, [workspaceId, pageNo, pageSize, searchText]);

  const fetchInvoices = useCallback(() => {
    if (!workspaceId) return;

    const requestObject = buildRequestObject();
    getInvoiceList(requestObject);
  }, [workspaceId, buildRequestObject, getInvoiceList]);

  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  const handleSearch = useCallback((value: string) => {
    setSearchText(value);
    setPageNo(1);
  }, []);

  const onSelectPageSize = useCallback((size: number) => {
    setPageSize(size);
    setPageNo(1);
  }, []);

  const invoices: SelectPdfInvoice[] = useMemo(() => {
    return (getInvoiceListResponse?.data?.invoices || []).map((inv: any) => ({
      id: inv.id,
      invoiceNumber: inv.docNumber ?? '-',
      invoiceAmount:
        typeof inv.invoiceAmount === 'number'
          ? inv.invoiceAmount
          : Number(inv.invoiceAmount) || 0,
      customerName: inv.customerName ?? '-',
      dueDate: inv.dueDate
        ? moment(inv.dueDate).format('DD MMM, YYYY')
        : inv.invoiceDate
          ? moment(inv.invoiceDate).format('DD MMM, YYYY')
          : '-',
      inviteId: inv.inviteId ?? '',
    }));
  }, [getInvoiceListResponse?.data?.invoices]);

  const totalCount = getInvoiceListResponse?.data?.totalInvoices ?? 0;
  const startRecord = getInvoiceListResponse?.data?.startRecord ?? 0;
  const endRecord = getInvoiceListResponse?.data?.endRecord ?? 0;

  return {
    invoices,
    isLoading: Boolean(getInvoiceListResponse?.isLoading),
    isError: Boolean(getInvoiceListResponse?.isError),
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
