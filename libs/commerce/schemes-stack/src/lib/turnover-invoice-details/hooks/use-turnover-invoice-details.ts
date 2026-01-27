import {
  getConfigByTableKey,
  InvoiceStatusEnum,
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { InvoiceItem } from './interface';
import { useLazyGetTurnoverInvoicesDetailsQuery } from '@zonofi/graph-ql-store';
import { useLocation, useNavigate } from 'react-router-dom';

type UiInvoiceObj = {
  name: string;
  status: InvoiceStatusEnum;
  submittedBy: string;
  submittedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectedBy?: string;
  rejectedDate?: string;
};

type UiPartyDetails = {
  name: string;
  address: string;
  phone: string;
  emailId: string;
  gstNumber: string;
  invoiceNumber?: string;
  invoiceDate?: string;
};

type UiSummary = {
  totalAmount: string;
  productsAmount: string;
  contributedAmount: string;
};

const toInvoiceStatusEnum = (status?: string | null): InvoiceStatusEnum => {
  switch (status) {
    case 'Pending':
      return InvoiceStatusEnum.PAYMENT_PENDING;
    case 'Approved':
      return InvoiceStatusEnum.PAID;
    case 'Rejected':
      return InvoiceStatusEnum.CANCELLED;
    default:
      return InvoiceStatusEnum.PAYMENT_PENDING;
  }
};

const toParsingStatus = (
  status?: string | null
): InvoiceItem['parsingStatus'] => {
  switch (status) {
    case 'Rejected':
      return 'Failed';
    case 'Approved':
    case 'Pending':
    default:
      return 'Existing Product';
  }
};

export const useTurnoverInvoiceDetails = () => {
  const [popupAnchor, setPopupAnchor] = useState<null | HTMLElement>(null);
  const [getTurnoverInvoicesDetails, getTurnoverInvoicesDetailsResponse] =
    useLazyGetTurnoverInvoicesDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const searchText = useAppSelector(getSearchKey);
  const location = useLocation();
  const navigate = useNavigate();

  const invoiceId = location?.pathname?.split('/')?.at(-1) || '';

  const [invoicedItems, setInvoicedItems] = useState<InvoiceItem[]>([]);
  const [localItems, setLocalItems] = useState<
    Record<string, Partial<InvoiceItem>>
  >({});

  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
    lastPage: number;
  }>({ startRecord: 0, endRecord: 0, totalRecords: 0, lastPage: 0 });

  const rejectPopupOpen = Boolean(popupAnchor);

  const openRejectPopup = (event: React.MouseEvent<HTMLElement>) => {
    setPopupAnchor(event.currentTarget);
  };

  const closeRejectPopup = () => {
    setPopupAnchor(null);
  };

  const columnConfig = useAppSelector(
    getConfigByTableKey('turnoverInvoiceDetailsConfig')
  );

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  useEffect(() => {
    getTurnoverInvoicesDetails({
      sellerWorkspaceId: workspaceId,
      query: {
        turnoverinvoice: {
          turnoverinvoice_detail: {
            buyerdetails: true,
            id: true,
            invoice_id: true,
            turnoverinvoice: {
              approved_rejected_by: true,
              buyername: true,
              created_at: true,
              customerId: true,
              id: true,
              invoice_amount: true,
              invoice_date: true,
              invoice_number: true,
              sellername: true,
              status: true,
              submittedby: true,
              turnoverinvoice_lines: {
                created_at: true,
                discount: true,
                hsh: true,
                id: true,
                invoice_id: true,
                price: true,
                product_name: true,
                quantity: true,
                reason: true,
                skucode: true,
                scheme_id: true,
                status: true,
                totalamount: true,
                updated_at: true,
                turnover_scheme: {
                  code: true,
                  name: true,
                },
                __args: {
                  where: {
                    ...(searchText
                      ? {
                          product_name: {
                            _ilike: `%${searchText}%`,
                          },
                          skucode: {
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
              turnoverinvoice_lines_aggregate: {
                aggregate: {
                  count: true,
                },
              },
            },
          },
          __args: {
            where: {
              id: {
                _eq: invoiceId,
              },
            },
          },
        },
      },
    });
  }, [
    getTurnoverInvoicesDetails,
    invoiceId,
    pageNo,
    pageSize,
    searchText,
    workspaceId,
  ]);

  const apiDetail =
    getTurnoverInvoicesDetailsResponse?.data?.turnoverinvoice?.[0]
      ?.turnoverinvoice_detail;

  const apiInvoice = apiDetail?.turnoverinvoice;

  const apiLines = apiInvoice?.turnoverinvoice_lines ?? [];

  useEffect(() => {
    // When API updates, replace the base data; keep edits in `localItems` layered on top via `currentInvoicedItems`.
    const mapped: InvoiceItem[] = apiLines.map((line) => ({
      id: line?.id,
      rowId: line?.id ?? '',
      skuCode: line?.skucode ?? '',
      productName: line?.product_name ?? '',
      hsn: line?.hsh ?? '',
      appliedScheme:
        line?.turnover_scheme?.name ??
        line?.turnover_scheme?.code ??
        (line?.scheme_id ? String(line.scheme_id) : '-') ??
        '-',
      price: Number(line?.price ?? 0),
      qty: Number(line?.quantity ?? 0),
      discount: Number(line?.discount ?? 0),
      totalAmount: Number(line?.totalamount ?? 0),
      parsingStatus: toParsingStatus(line?.status),
    }));

    setInvoicedItems(mapped);
    setLocalItems({});

    const totalRecords = Number(
      apiInvoice?.turnoverinvoice_lines_aggregate?.aggregate?.count ?? 0
    );
    const startRecord = mapped.length ? (pageNo - 1) * pageSize + 1 : 0;
    const endRecord = mapped.length ? startRecord + mapped.length - 1 : 0;
    const lastPage = pageSize ? Math.ceil(totalRecords / pageSize) : 0;

    setPagination({
      startRecord,
      endRecord,
      totalRecords,
      lastPage,
    });
  }, [apiInvoice, apiLines, pageNo, pageSize]);

  const invoiceObj: UiInvoiceObj = useMemo(() => {
    const name =
      apiInvoice?.invoice_number ||
      apiInvoice?.id ||
      (invoiceId ? `INV - ${invoiceId}` : 'Invoice');

    const status = toInvoiceStatusEnum(apiInvoice?.status);
    const submittedBy = apiInvoice?.submittedby ?? '-';
    const submittedDate = apiInvoice?.created_at ?? '-';

    const approvedRejectedBy = apiInvoice?.approved_rejected_by ?? undefined;
    const approvedRejectedDate = apiInvoice?.invoice_date ?? undefined;

    if (apiInvoice?.status === 'Approved') {
      return {
        name,
        status,
        submittedBy,
        submittedDate,
        approvedBy: approvedRejectedBy,
        approvedDate: approvedRejectedDate,
      };
    }

    if (apiInvoice?.status === 'Rejected') {
      return {
        name,
        status,
        submittedBy,
        submittedDate,
        rejectedBy: approvedRejectedBy,
        rejectedDate: approvedRejectedDate,
      };
    }

    return {
      name,
      status,
      submittedBy,
      submittedDate,
    };
  }, [apiInvoice, invoiceId]);

  const distributorDetails: UiPartyDetails = useMemo(() => {
    return {
      name: apiInvoice?.sellername ?? '-',
      address: '-', // not available in current query
      phone: '-', // not available in current query
      emailId: '-', // not available in current query
      gstNumber: '-', // not available in current query
      invoiceNumber: apiInvoice?.invoice_number ?? '-',
      invoiceDate: apiInvoice?.invoice_date ?? '-',
    };
  }, [apiInvoice]);

  const buyerDetails: UiPartyDetails = useMemo(() => {
    return {
      name: apiDetail?.buyerdetails?.name ?? apiInvoice?.buyername ?? '-',
      address: apiDetail?.buyerdetails?.address ?? '-',
      phone: '-', // not available in current query
      emailId: '-', // not available in current query
      gstNumber: apiDetail?.buyerdetails?.gstin ?? '-',
      invoiceDate: apiInvoice?.invoice_date ?? '-',
    };
  }, [apiDetail, apiInvoice]);

  const summary: UiSummary = useMemo(() => {
    const invoiceAmount = Number(apiInvoice?.invoice_amount ?? 0);
    const productsAmount = apiLines.reduce(
      (sum, line) => sum + Number(line?.totalamount ?? 0),
      0
    );
    const contributedAmount = apiLines.reduce(
      (sum, line) => sum + Number(line?.discount ?? 0),
      0
    );

    return {
      totalAmount: String(invoiceAmount),
      productsAmount: String(productsAmount),
      contributedAmount: String(contributedAmount),
    };
  }, [apiInvoice, apiLines]);

  const currentInvoicedItems = useMemo(() => {
    return invoicedItems?.map((item) => ({
      ...item,
      ...localItems[item?.rowId],
    }));
  }, [invoicedItems, localItems]);

  const updateItem = useCallback(
    (id: string, field: keyof InvoiceItem, value: any) => {
      setLocalItems((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          [field]: value,
        },
      }));
    },
    []
  );

  const data = {
    data: getTurnoverInvoicesDetailsResponse?.data?.turnoverinvoice?.[0]
      ?.turnoverinvoice_detail?.turnoverinvoice,
    isLoading: getTurnoverInvoicesDetailsResponse?.isLoading,
    isError: getTurnoverInvoicesDetailsResponse?.isError,
  };

  return {
    buyerDetails,
    closeRejectPopup,
    columns,
    currentInvoicedItems,
    distributorDetails,
    invoicedItems,
    invoiceObj,
    openRejectPopup,
    pageNo,
    pageSize,
    pagination,
    popupAnchor,
    rejectPopupOpen,
    setPageNo,
    setPageSize,
    setPagination,
    summary,
    updateItem,
    data,
    navigate,
  };
};
