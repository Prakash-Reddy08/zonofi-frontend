import {
  getConfigByTableKey,
  InvoiceStatusEnum,
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
  getUserData,
  useLazyGetWorkspaceDocumentQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { InvoiceItem } from './interface';
import {
  useLazyGetTurnoverInvoicesDetailsQuery,
  useUpdateTurnoverInvoiceMutation,
} from '@zonofi/graph-ql-store';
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
  const [updateTurnoverInvoice, updateTurnoverInvoiceResponse] =
    useUpdateTurnoverInvoiceMutation();
  const [getWorkspaceDocumentAPI, getWorkspaceDocumentAPIResponse] =
    useLazyGetWorkspaceDocumentQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);

  const searchText = useAppSelector(getSearchKey);
  const location = useLocation();
  const navigate = useNavigate();

  const invoiceId = location?.pathname?.split('/')?.at(-1) || '';

  const [invoicedItems, setInvoicedItems] = useState<InvoiceItem[]>([]);
  const [localItems, setLocalItems] = useState<
    Record<string, Partial<InvoiceItem>>
  >({});
  const [rejectReason, setRejectReason] = useState<string>('');

  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
    lastPage: number;
  }>({ startRecord: 0, endRecord: 0, totalRecords: 0, lastPage: 0 });
  const [openDistributorRemapDrawer, setOpenDistributorRemapDrawer] =
    useState<boolean>(false);
  const [openBuyerRemapDrawer, setOpenBuyerRemapDrawer] =
    useState<boolean>(false);

  const rejectPopupOpen = Boolean(popupAnchor);

  const onDistributorRemapClick = () => {
    setOpenDistributorRemapDrawer(true);
  };

  const onCloseDistrbutorRemapDrawer = () => {
    setOpenDistributorRemapDrawer(false);
  };

  const onBuyerRemapClick = () => {
    setOpenBuyerRemapDrawer(true);
  };

  const onCloseBuyerRemapDrawer = () => {
    setOpenBuyerRemapDrawer(false);
  };

  // Helper function to build the invoice details query
  const buildInvoiceDetailsQuery = useCallback(() => {
    return {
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
            invoice_file: true,
            turnoverinvoice_lines: {
              created_at: true,
              discount: true,
              hsn_code: true,
              id: true,
              invoice_id: true,
              unit_price: true,
              product_name: true,
              quantity: true,
              reason: true,
              sku_code: true,
              scheme_id: true,
              status: true,
              total_amount: true,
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
                        sku_code: {
                          _ilike: `%${searchText}%`,
                        },
                      }
                    : {}),
                },
                order_by: [{ created_at: 'desc' as const }],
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
      turnoverinvoice_details: {
        id: true,
        invoice_id: true,
        buyerdetails: true,
        distributordetails: true,
        company_name: true,
        created_at: true,
        updated_at: true,
        __args: {
          where: {
            invoice_id: {
              _eq: invoiceId,
            },
          },
          limit: 1,
        },
      },
    };
  }, [invoiceId, searchText, pageNo, pageSize]);

  // Helper function to refetch invoice details
  const refetchInvoiceDetails = useCallback(() => {
    if (!workspaceId || !invoiceId) return;
    getTurnoverInvoicesDetails({
      sellerWorkspaceId: workspaceId,
      query: buildInvoiceDetailsQuery(),
    });
  }, [
    workspaceId,
    invoiceId,
    getTurnoverInvoicesDetails,
    buildInvoiceDetailsQuery,
  ]);

  const openRejectPopup = (event: React.MouseEvent<HTMLElement>) => {
    setPopupAnchor(event.currentTarget);
  };

  const closeRejectPopup = () => {
    setPopupAnchor(null);
    setRejectReason('');
  };

  const handleApprove = useCallback(async () => {
    if (!invoiceId || !workspaceId || !userData?.id) {
      console.error('Missing required data for approval');
      return;
    }

    try {
      await updateTurnoverInvoice({
        sellerWorkspaceId: workspaceId,
        query: {
          update_turnoverinvoice_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceId,
              },
              _set: {
                status: 'Approved',
                approved_rejected_by: userData.id,
              },
            },
            id: true,
            status: true,
            approved_rejected_by: true,
          },
        },
      }).unwrap();

      // Refetch invoice details to get updated data
      refetchInvoiceDetails();
    } catch (error) {
      console.error('Error approving invoice:', error);
    }
  }, [
    invoiceId,
    workspaceId,
    userData?.id,
    updateTurnoverInvoice,
    refetchInvoiceDetails,
  ]);

  const handleReject = useCallback(async () => {
    if (!invoiceId || !workspaceId || !userData?.id) {
      console.error('Missing required data for rejection');
      return;
    }

    if (!rejectReason.trim()) {
      // You might want to show an error message here
      console.error('Reject reason is required');
      return;
    }

    try {
      await updateTurnoverInvoice({
        sellerWorkspaceId: workspaceId,
        query: {
          update_turnoverinvoice_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceId,
              },
              _set: {
                status: 'Rejected',
                approved_rejected_by: userData.id,
                reason: rejectReason.trim(),
              },
            },
            id: true,
            status: true,
            approved_rejected_by: true,
            reason: true,
          },
        },
      }).unwrap();

      // Close the reject popup and clear reason
      closeRejectPopup();

      // Refetch invoice details to get updated data
      refetchInvoiceDetails();
    } catch (error) {
      console.error('Error rejecting invoice:', error);
    }
  }, [
    invoiceId,
    workspaceId,
    userData?.id,
    rejectReason,
    updateTurnoverInvoice,
    refetchInvoiceDetails,
    closeRejectPopup,
  ]);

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
    refetchInvoiceDetails();
  }, [
    refetchInvoiceDetails,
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

  // Get turnoverinvoice_details data
  const turnoverInvoiceDetails =
    getTurnoverInvoicesDetailsResponse?.data?.turnoverinvoice_details?.[0];

  useEffect(() => {
    // When API updates, replace the base data; keep edits in `localItems` layered on top via `currentInvoicedItems`.
    const mapped: InvoiceItem[] = apiLines.map((line) => ({
      id: line?.id,
      rowId: line?.id ?? '',
      skuCode: line?.sku_code ?? '',
      productName: line?.product_name ?? '',
      hsn: line?.hsn_code ?? '',
      appliedScheme:
        line?.turnover_scheme?.name ??
        line?.turnover_scheme?.code ??
        (line?.scheme_id ? String(line.scheme_id) : '-') ??
        '-',
      price: Number(line?.unit_price ?? 0),
      qty: Number(line?.quantity ?? 0),
      discount: Number(line?.discount ?? 0),
      totalAmount: Number(line?.total_amount ?? 0),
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

  useEffect(() => {
    if (!apiInvoice?.invoice_file) return;
    getWorkspaceDocumentAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: [
          {
            suffix: apiInvoice?.invoice_file,
            action: 'view',
            subType: 'turnover_invoices',
            documentType: 'turnover_schemes',
            type: 'file',
          },
        ],
      },
    });
  }, [apiInvoice]);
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
    const distributorData = turnoverInvoiceDetails?.distributordetails as
      | {
          address?: string;
          gstin?: string;
          name?: string;
        }
      | null
      | undefined;

    return {
      name:
        distributorData?.name ??
        apiInvoice?.sellername ??
        turnoverInvoiceDetails?.company_name ??
        '-',
      address: distributorData?.address ?? '-',
      phone: '-', // not available in turnoverinvoice_details
      emailId: '-', // not available in turnoverinvoice_details
      gstNumber: distributorData?.gstin ?? '-',
      invoiceNumber: apiInvoice?.invoice_number ?? '-',
      invoiceDate: apiInvoice?.invoice_date ?? '-',
    };
  }, [apiInvoice, turnoverInvoiceDetails]);

  const buyerDetails: UiPartyDetails = useMemo(() => {
    // Prefer data from turnoverinvoice_details table, fallback to existing sources
    const buyerDataFromDetails = turnoverInvoiceDetails?.buyerdetails as
      | {
          address?: string;
          gstin?: string;
          name?: string;
        }
      | null
      | undefined;

    return {
      name:
        buyerDataFromDetails?.name ??
        apiDetail?.buyerdetails?.name ??
        apiInvoice?.buyername ??
        '-',
      address:
        buyerDataFromDetails?.address ??
        apiDetail?.buyerdetails?.address ??
        '-',
      phone: '-', // not available in turnoverinvoice_details
      emailId: '-', // not available in turnoverinvoice_details
      gstNumber:
        buyerDataFromDetails?.gstin ?? apiDetail?.buyerdetails?.gstin ?? '-',
      invoiceDate: apiInvoice?.invoice_date ?? '-',
    };
  }, [apiDetail, apiInvoice, turnoverInvoiceDetails]);

  const summary: UiSummary = useMemo(() => {
    const invoiceAmount = Number(apiInvoice?.invoice_amount ?? 0);
    const productsAmount = apiLines.reduce(
      (sum, line) => sum + Number(line?.total_amount ?? 0),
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
    handleApprove,
    handleReject,
    rejectReason,
    setRejectReason,
    isUpdating: updateTurnoverInvoiceResponse.isLoading,
    getWorkspaceDocumentAPIResponse,
    openDistributorRemapDrawer,
    openBuyerRemapDrawer,
    onDistributorRemapClick,
    onCloseDistrbutorRemapDrawer,
    onBuyerRemapClick,
    onCloseBuyerRemapDrawer,
  };
};
