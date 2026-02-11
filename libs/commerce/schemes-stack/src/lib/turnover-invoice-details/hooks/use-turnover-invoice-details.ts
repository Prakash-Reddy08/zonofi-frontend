import {
  InvoiceStatusEnum,
  useAppSelector,
  getWorkspaceId,
  getSearchKey,
  getUserData,
  getSchemeType,
  useLazyGetWorkspaceDocumentQuery,
  useUpdateTurnoverInvoiceStatusMutation,
  dispatch,
  updateSearchActive,
  updateSearchActiveScreen,
  updateSearchKey,
  getSearchActiveScreen,
  updateTurnoverInvoiceSuccessModal,
  getAppliedFilters,
  ListInputItemOptions,
  getSelectedFilterIds,
  addListInputItems,
  useEvaluateTurnoverInvoiceMutation,
  clearSearch,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { InvoiceItem } from './interface';
import {
  useLazyGetTurnoverInvoicesDetailsQuery,
  useUpdateTurnoverInvoiceMutation,
} from '@zonofi/graph-ql-store';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CFA_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
} from '@zonofi/shared';
import {
  getFormattedAmount,
  toMajorCurrency,
  toMinorCurrency,
} from '@zonofi/common';

type UiInvoiceObj = {
  name: string;
  status: 'APPROVED' | 'REJECTED' | 'PENDING';
  submittedBy: string;
  submittedDate: string;
  invoiceDate?: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectedBy?: string;
  rejectedDate?: string;
  remarks?: string;
  validationStatus?: string;
  // Footer fields
  taxableValue?: number | null;
  cgst?: number | null;
  sgst?: number | null;
  igst?: number | null;
  gst_percentage?: number | null;
  gst_amount?: number | null;
  discount?: number | null;
  secondary_discount?: number | null;
  cumulative_discount?: number | null;
  discount_amount?: number | null;
  cess?: number | null;
  roundOff?: number | null;
  freight_charges?: number | null;
  total_quantity?: number | null;
  invoice_amount?: number | null;
};

type UiPartyDetails = {
  id: string;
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

export const useTurnoverInvoiceDetails = () => {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');
  const fromSchemeId = params.get('fromScheme');
  const fromCustomerId = params.get('fromCustomer');
  const [popupAnchor, setPopupAnchor] = useState<null | HTMLElement>(null);
  const [getTurnoverInvoicesDetails, getTurnoverInvoicesDetailsResponse] =
    useLazyGetTurnoverInvoicesDetailsQuery();
  const [getProductsAmountReq, getProductsAmountRes] =
    useLazyGetTurnoverInvoicesDetailsQuery();
  const [getContributionAmountReq, getContributionAmountRes] =
    useLazyGetTurnoverInvoicesDetailsQuery();
  const [updateTurnoverInvoice, updateTurnoverInvoiceResponse] =
    useUpdateTurnoverInvoiceMutation();
  const [updateTurnoverInvoiceStatus, updateTurnoverInvoiceStatusResponse] =
    useUpdateTurnoverInvoiceStatusMutation();
  const [getWorkspaceDocumentAPI, getWorkspaceDocumentAPIResponse] =
    useLazyGetWorkspaceDocumentQuery();
  const [evaluateTurnoverInvoiceReq, evaluateTurnoverInvoiceRes] =
    useEvaluateTurnoverInvoiceMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const schemeType = useAppSelector(getSchemeType);

  // When remap drawer search is active, ignore searchKey so invoice details GraphQL is not triggered
  const searchText = useAppSelector((state) => {
    const activeScreen = getSearchActiveScreen(state);
    return activeScreen === 'distributor-remap-drawer' ||
      activeScreen === 'buyer-remap-drawer' ||
      activeScreen === 'product-remap-drawer'
      ? ''
      : getSearchKey(state);
  });
  const searchActiveScreen = useAppSelector(getSearchActiveScreen);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const location = useLocation();
  const navigate = useNavigate();

  const invoiceId = location?.pathname?.split('/')?.slice(-1)[0] || '';

  const [invoicedItems, setInvoicedItems] = useState<InvoiceItem[]>([]);
  const [localItems, setLocalItems] = useState<
    Record<string, Partial<InvoiceItem>>
  >({});
  const [rejectReason, setRejectReason] = useState<string>('');
  const [productRemapDrawerData, setProductRemapDrawerData] = useState<{
    open: boolean;
    id: string;
    lineId: string;
    productName: string;
  }>({ open: false, id: '', lineId: '', productName: '' });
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
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
    type: 'success' | 'error';
  }>({ displayToast: false, toastMessage: '', type: 'success' });
  const [approveConfirmDialogOpen, setApproveConfirmDialogOpen] =
    useState<boolean>(false);
  const [rejectConfirmDialogOpen, setRejectConfirmDialogOpen] =
    useState<boolean>(false);

  const rejectPopupOpen = Boolean(popupAnchor);

  const onDistributorRemapClick = () => {
    setOpenDistributorRemapDrawer(true);
  };

  const onCloseDistrbutorRemapDrawer = () => {
    dispatch(updateSearchActive(false));
    dispatch(updateSearchKey(''));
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
    const selectedStatusIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.turnoverInvoiceStatus
    );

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
            validationStatus: true,
            invoice_validation_status: {
              validation_status: true,
            },
            cfa_id: true,
            submittedby: true,
            invoice_file: true,
            remark: true,
            approved_rejected_date: true,
            approved_rejected_by_name: true,
            issues: true,
            lastUpdatedBy: true,
            evaluate_status: true,
            // Footer fields
            taxableValue: true,
            cgst: true,
            sgst: true,
            igst: true,
            gst_percentage: true,
            gst_amount: true,
            discount: true,
            secondary_discount: true,
            cumulative_discount: true,
            discount_amount: true,
            cess: true,
            roundOff: true,
            freight_charges: true,
            total_quantity: true,
            turnoverinvoice_lines: {
              serial_no: true,
              created_at: true,
              contribution: true,
              discount: true,
              hsn_code: true,
              id: true,
              invoice_id: true,
              unit_price: true,
              product_name: true,
              mapped_product_name: true,
              quantity: true,
              remark: true,
              issues: true,
              lastUpdatedBy: true,
              sku_code: true,
              scheme_id: true,
              status: true,
              total_amount: true,
              updated_at: true,
              cgst: true,
              sgst: true,
              igst: true,
              cgst_percentage: true,
              sgst_percentage: true,
              igst_percentage: true,
              uom: true,
              unit_price_with_tax: true,
              secondary_discount: true,
              cumulative_discount: true,
              discount_amount: true,
              gst_percentage: true,
              gst_amount: true,
              total_amount_with_tax: true,
              taxable_value: true,
              header_discount_percentage: true,
              header_discount_amount: true,
              turnover_scheme: {
                code: true,
                name: true,
              },
              __args: {
                where: {
                  ...(searchText && searchActiveScreen === ''
                    ? {
                        _or: [
                          {
                            product_name: {
                              _ilike: `%${searchText}%`,
                            },
                          },
                          {
                            sku_code: {
                              _ilike: `%${searchText}%`,
                            },
                          },
                        ],
                      }
                    : {}),
                  ...(selectedStatusIds.length > 0
                    ? {
                        status: {
                          _in: selectedStatusIds,
                        },
                      }
                    : {}),
                },
                order_by: [{ serial_no: 'asc' as const }],
                limit: pageSize,
                offset: (pageNo - 1) * pageSize,
              },
            },
            turnoverinvoice_lines_aggregate: {
              aggregate: {
                count: true,
                sum: {
                  total_amount: true,
                },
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
  }, [invoiceId, searchText, pageNo, pageSize, appliedFilters]);

  const totalAmountQuery = useCallback(() => {
    return {
      turnoverinvoice: {
        turnoverinvoice_detail: {
          id: true,
          turnoverinvoice: {
            id: true,
            turnoverinvoice_lines_aggregate: {
              aggregate: {
                count: true,
                sum: {
                  total_amount: true,
                  total_amount_with_tax: true,
                },
              },
              __args: {
                where: {
                  status: {
                    _eq: 'MAPPED',
                  },
                },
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
  }, [invoiceId]);

  const contributionAmountQquery = useCallback(() => {
    return {
      turnoverinvoice: {
        turnoverinvoice_detail: {
          id: true,
          turnoverinvoice: {
            id: true,
            turnoverinvoice_lines_aggregate: {
              aggregate: {
                count: true,
                sum: {
                  total_amount: true,
                  total_amount_with_tax: true,
                  contribution: true,
                },
              },
              __args: {
                where: {
                  status: {
                    _eq: 'MAPPED',
                  },
                  scheme_id: { _is_null: false },
                },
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
  }, [invoiceId]);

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

  const onCloseProductRemapDrawer = useCallback(() => {
    dispatch(clearAppliedFilter());
    setProductRemapDrawerData({
      open: false,
      id: '',
      lineId: '',
      productName: '',
    });
  }, []);

  const getProductsAmount = useCallback(() => {
    if (!workspaceId || !invoiceId) return;
    getProductsAmountReq({
      sellerWorkspaceId: workspaceId,
      query: totalAmountQuery(),
    });
  }, [invoiceId, workspaceId]);

  const getContributionAmount = useCallback(() => {
    if (!workspaceId || !invoiceId) return;
    getContributionAmountReq({
      sellerWorkspaceId: workspaceId,
      query: contributionAmountQquery(),
    });
  }, [invoiceId, workspaceId]);

  const openRejectPopup = (event: React.MouseEvent<HTMLElement>) => {
    setPopupAnchor(event.currentTarget);
  };

  const closeRejectPopup = () => {
    setPopupAnchor(null);
    setRejectReason('');
  };

  // Helper function to get invoice details
  const getInvoiceDetails = useCallback(() => {
    const apiDetail =
      getTurnoverInvoicesDetailsResponse?.data?.turnoverinvoice?.[0]
        ?.turnoverinvoice_detail;
    const apiInvoice = apiDetail?.turnoverinvoice;
    const invoiceNumber =
      apiInvoice?.invoice_number ||
      apiInvoice?.id ||
      (invoiceId ? `INV - ${invoiceId}` : 'Invoice');
    return { apiDetail, apiInvoice, invoiceNumber };
  }, [getTurnoverInvoicesDetailsResponse, invoiceId]);

  const handleApproveClick = useCallback(() => {
    setApproveConfirmDialogOpen(true);
  }, []);

  const handleApproveConfirm = useCallback(async () => {
    if (!invoiceId || !workspaceId) {
      console.error('Missing required data for approval');
      return;
    }

    try {
      await updateTurnoverInvoiceStatus({
        invoiceId,
        sellerWorkspaceId: workspaceId,
        status: 'APPROVED',
        remarks: 'Invoice verified and approved',
      }).unwrap();

      // Close confirmation dialog
      setApproveConfirmDialogOpen(false);

      // Get current contribution amount before refetch (use contribution sum for value-based schemes with custom value, else line total)
      const sumAgg = getContributionAmountRes?.data?.turnoverinvoice?.[0]
        ?.turnoverinvoice_detail?.turnoverinvoice
        ?.turnoverinvoice_lines_aggregate?.aggregate?.sum as
        | {
            contribution?: number | null;
            total_amount?: number;
            total_amount_with_tax?: number;
          }
        | null
        | undefined;
      const contributionSum = sumAgg?.contribution;
      const currentContributionAmount =
        (contributionSum != null
          ? Number(contributionSum)
          : (sumAgg?.total_amount ?? sumAgg?.total_amount_with_tax)) ?? 0;

      // Get invoice number using helper
      const { invoiceNumber } = getInvoiceDetails();

      // Dispatch success modal to RTK store
      dispatch(
        updateTurnoverInvoiceSuccessModal({
          isOpen: true,
          invoiceNumber,
          contributionValue: getFormattedAmount(currentContributionAmount),
          status: 'APPROVED',
        })
      );

      // Navigate back to TurnoverSchemesScreen
      navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES);
    } catch (error) {
      setApproveConfirmDialogOpen(false);
      console.error('Error approving invoice:', error);
      setToastObj({
        displayToast: true,
        toastMessage:
          (error as any)?.data?.message ??
          'Something went wrong while approving the invoice',
        type: 'error',
      });
    } finally {
      refetchInvoiceDetails();
    }
  }, [
    invoiceId,
    workspaceId,
    updateTurnoverInvoiceStatus,
    refetchInvoiceDetails,
    getContributionAmountRes,
    getTurnoverInvoicesDetailsResponse,
    navigate,
  ]);

  const handleApproveCancel = useCallback(() => {
    setApproveConfirmDialogOpen(false);
  }, []);

  const handleRejectConfirmClick = useCallback(() => {
    if (!rejectReason.trim()) {
      // You might want to show an error message here
      console.error('Reject reason is required');
      return;
    }
    setRejectConfirmDialogOpen(true);
  }, [rejectReason]);

  const handleRejectConfirm = useCallback(async () => {
    if (!invoiceId || !workspaceId) {
      console.error('Missing required data for rejection');
      return;
    }

    if (!rejectReason.trim()) {
      console.error('Reject reason is required');
      return;
    }

    try {
      await updateTurnoverInvoiceStatus({
        invoiceId,
        sellerWorkspaceId: workspaceId,
        status: 'REJECTED',
        remarks: rejectReason.trim(),
      }).unwrap();

      // Close the reject popup and confirmation dialog, clear reason
      closeRejectPopup();
      setRejectConfirmDialogOpen(false);

      // Get invoice number using helper
      const { invoiceNumber } = getInvoiceDetails();

      // Dispatch rejection modal to RTK store
      dispatch(
        updateTurnoverInvoiceSuccessModal({
          isOpen: true,
          invoiceNumber,
          status: 'REJECTED',
          rejectionReason: rejectReason.trim(),
        })
      );

      // Navigate back to TurnoverSchemesScreen
      navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES);
    } catch (error) {
      setRejectConfirmDialogOpen(false);
      console.error('Error rejecting invoice:', error);
      setToastObj({
        displayToast: true,
        toastMessage:
          (error as any)?.data?.message ??
          'Something went wrong while rejecting the invoice',
        type: 'error',
      });
    } finally {
      refetchInvoiceDetails();
    }
  }, [
    invoiceId,
    workspaceId,
    rejectReason,
    updateTurnoverInvoiceStatus,
    refetchInvoiceDetails,
    closeRejectPopup,
    getTurnoverInvoicesDetailsResponse,
    navigate,
  ]);

  const handleRejectCancel = useCallback(() => {
    setRejectConfirmDialogOpen(false);
  }, []);

  useEffect(() => {
    if (
      openDistributorRemapDrawer ||
      openBuyerRemapDrawer ||
      productRemapDrawerData?.open
    )
      return;
    refetchInvoiceDetails();
    getProductsAmount();
    getContributionAmount();
  }, [
    refetchInvoiceDetails,
    invoiceId,
    pageNo,
    pageSize,
    searchText,
    workspaceId,
    openDistributorRemapDrawer,
    openBuyerRemapDrawer,
    productRemapDrawerData?.open,
  ]);

  const apiDetail =
    getTurnoverInvoicesDetailsResponse?.data?.turnoverinvoice?.[0]
      ?.turnoverinvoice_detail;

  const apiInvoice = apiDetail?.turnoverinvoice;

  const apiLines = apiInvoice?.turnoverinvoice_lines ?? [];

  // Get turnoverinvoice_details data
  const turnoverInvoiceDetails =
    getTurnoverInvoicesDetailsResponse?.data?.turnoverinvoice_details?.[0];

  const onOpenProductRemapDrawer = useCallback(
    (lineId: string, productName: string) => {
      const searchValue = (productName ?? '').trim();
      dispatch(updateSearchKey(searchValue));
      dispatch(updateSearchActive(true));
      dispatch(updateSearchActiveScreen('product-remap-drawer'));
      setProductRemapDrawerData({
        open: true,
        id: apiInvoice?.id ?? '',
        lineId,
        productName: productName ?? '',
      });
    },
    [apiInvoice]
  );

  const onEvaluateClick = useCallback((invNo: string) => {
    evaluateTurnoverInvoiceReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        invoiceNumber: invNo,
      },
    });
  }, []);

  useEffect(() => {
    // When API updates, replace the base data; keep edits in `localItems` layered on top via `currentInvoicedItems`.
    const mapped: InvoiceItem[] = apiLines.map((line) => ({
      sNo: line?.serial_no,
      id: line?.id,
      rowId: line?.id ?? '',
      skuCode: line?.sku_code ?? '',
      productName: line?.product_name ?? '',
      invoiceProductName:
        (line as { mapped_product_name?: string | null })
          ?.mapped_product_name ?? null,
      hsn: line?.hsn_code ?? '',
      appliedScheme:
        line?.turnover_scheme?.name ??
        line?.turnover_scheme?.code ??
        (line?.scheme_id ? String(line.scheme_id) : '-') ??
        '-',
      price: toMajorCurrency(Number(line?.unit_price ?? 0)),
      qty: Number(line?.quantity ?? 0),
      discount: Number(line?.discount ?? 0),
      totalAmount: getFormattedAmount(Number(line?.total_amount ?? 0)),
      contribution:
        (line as { contribution?: number | null })?.contribution != null
          ? Number((line as { contribution?: number | null }).contribution)
          : null,
      parsingStatus: line?.status,
      remarks: line?.remark ?? '-',
      cgst: line?.cgst ?? null,
      sgst: line?.sgst ?? null,
      igst: line?.igst ?? null,
      cgst_percentage: line?.cgst_percentage ?? null,
      sgst_percentage: line?.sgst_percentage ?? null,
      igst_percentage: line?.igst_percentage ?? null,
      uom: line?.uom ?? null,
      unit_price_with_tax: line?.unit_price_with_tax ?? null,
      secondary_discount: line?.secondary_discount ?? null,
      cumulative_discount: line?.cumulative_discount ?? null,
      discount_amount: line?.discount_amount ?? null,
      gst_percentage: line?.gst_percentage ?? null,
      gst_amount: line?.gst_amount ?? null,
      total_amount_with_tax: line?.total_amount_with_tax ?? null,
      taxable_value: line?.taxable_value ?? null,
      header_discount_percentage: line?.header_discount_percentage ?? null,
      header_discount_amount: line?.header_discount_amount ?? null,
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
    const statusInputItems = [
      { id: 'MAPPED', value: 'Mapped', selected: false },
      { id: 'UNMAPPED', value: 'Unmapped', selected: false },
    ];

    // Always initialize with correct options to override any previous values
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.turnoverInvoiceStatus,
        inputItems: statusInputItems,
      })
    );
  }, []);

  // Normalize invoice_file to flat array of strings (schema supports single string or text[]; API expects suffix as string)
  const invoiceFileList = useMemo(() => {
    const raw = apiInvoice?.invoice_file;
    if (!raw) return [];
    const arr = Array.isArray(raw) ? raw : [raw];
    return arr.flatMap((item) =>
      Array.isArray(item)
        ? item.filter((s): s is string => typeof s === 'string')
        : typeof item === 'string'
          ? [item]
          : []
    );
  }, [apiInvoice?.invoice_file]);

  useEffect(() => {
    if (invoiceFileList.length === 0) return;
    getWorkspaceDocumentAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: invoiceFileList.map((suffix) => ({
          suffix:
            typeof suffix === 'string'
              ? suffix
              : Array.isArray(suffix)
                ? suffix[0]
                : String(suffix),
          action: 'view',
          subType: 'turnover_invoices',
          documentType: 'turnover_schemes',
          type: 'file',
        })),
      },
    });
  }, [invoiceFileList, workspaceId]);
  const isDuplicateInvoice = useMemo(() => {
    const direct = apiInvoice?.validationStatus === 'DUPLICATE_INVOICE';
    const fromRelation = (
      apiInvoice as {
        invoice_validation_status?: Array<{ validation_status?: string }>;
      }
    )?.invoice_validation_status?.some(
      (s) => (s?.validation_status ?? '').toUpperCase() === 'DUPLICATE_INVOICE'
    );
    return direct || fromRelation === true;
  }, [apiInvoice]);

  const invoiceObj: UiInvoiceObj = useMemo(() => {
    const name =
      apiInvoice?.invoice_number ||
      apiInvoice?.id ||
      (invoiceId ? `INV - ${invoiceId}` : 'Invoice');

    const status = apiInvoice?.status || 'PENDING';
    const validationStatus = isDuplicateInvoice
      ? 'DUPLICATE_INVOICE'
      : apiInvoice?.validationStatus;
    const submittedBy = apiInvoice?.submittedby ?? '-';
    const submittedDate = apiInvoice?.created_at ?? '-';

    const approvedRejectedBy =
      apiInvoice?.approved_rejected_by_name ?? undefined;
    const approvedRejectedDate =
      apiInvoice?.approved_rejected_date ?? undefined;
    const invoiceDate = apiInvoice?.invoice_date ?? undefined;
    const remarks = apiInvoice?.remark ?? '-';

    if (apiInvoice?.status === 'APPROVED') {
      return {
        name,
        status,
        validationStatus,
        submittedBy,
        submittedDate,
        invoiceDate,
        approvedBy: approvedRejectedBy,
        approvedDate: approvedRejectedDate,
        // Footer fields
        taxableValue: apiInvoice?.taxableValue,
        cgst: apiInvoice?.cgst,
        sgst: apiInvoice?.sgst,
        igst: apiInvoice?.igst,
        gst_percentage: apiInvoice?.gst_percentage,
        gst_amount: apiInvoice?.gst_amount,
        discount: apiInvoice?.discount,
        secondary_discount: apiInvoice?.secondary_discount,
        cumulative_discount: apiInvoice?.cumulative_discount,
        discount_amount: apiInvoice?.discount_amount,
        cess: apiInvoice?.cess,
        roundOff: apiInvoice?.roundOff,
        freight_charges: apiInvoice?.freight_charges,
        total_quantity: apiInvoice?.total_quantity,
        invoice_amount: apiInvoice?.invoice_amount,
      };
    }

    if (apiInvoice?.status === 'REJECTED') {
      return {
        name,
        status,
        validationStatus,
        submittedBy,
        submittedDate,
        invoiceDate,
        rejectedBy: approvedRejectedBy,
        rejectedDate: approvedRejectedDate,
        remarks,
        // Footer fields
        taxableValue: apiInvoice?.taxableValue,
        cgst: apiInvoice?.cgst,
        sgst: apiInvoice?.sgst,
        igst: apiInvoice?.igst,
        gst_percentage: apiInvoice?.gst_percentage,
        gst_amount: apiInvoice?.gst_amount,
        discount: apiInvoice?.discount,
        secondary_discount: apiInvoice?.secondary_discount,
        cumulative_discount: apiInvoice?.cumulative_discount,
        discount_amount: apiInvoice?.discount_amount,
        cess: apiInvoice?.cess,
        roundOff: apiInvoice?.roundOff,
        freight_charges: apiInvoice?.freight_charges,
        total_quantity: apiInvoice?.total_quantity,
        invoice_amount: apiInvoice?.invoice_amount,
      };
    }

    return {
      name,
      status,
      validationStatus,
      submittedBy,
      submittedDate,
      invoiceDate,
      remarks,
      // Footer fields
      taxableValue: apiInvoice?.taxableValue,
      cgst: apiInvoice?.cgst,
      sgst: apiInvoice?.sgst,
      igst: apiInvoice?.igst,
      gst_percentage: apiInvoice?.gst_percentage,
      gst_amount: apiInvoice?.gst_amount,
      discount: apiInvoice?.discount,
      secondary_discount: apiInvoice?.secondary_discount,
      cumulative_discount: apiInvoice?.cumulative_discount,
      discount_amount: apiInvoice?.discount_amount,
      cess: apiInvoice?.cess,
      roundOff: apiInvoice?.roundOff,
      freight_charges: apiInvoice?.freight_charges,
      total_quantity: apiInvoice?.total_quantity,
      invoice_amount: apiInvoice?.invoice_amount,
    };
  }, [apiInvoice, invoiceId, isDuplicateInvoice]);

  const isEditable = useMemo(() => {
    return apiInvoice?.status === 'PENDING' && !isDuplicateInvoice;
  }, [apiInvoice, isDuplicateInvoice]);

  const navigateBack = () => {
    let routeUrl: string;
    let additionalParams: string = '';

    if (fromCustomerId) {
      routeUrl =
        CFA_COMMERCE_ROUTES_VARIABLES.TURNOVER_CUSTOMERS_DETAILS(
          fromCustomerId
        );
      additionalParams = '&tab=invoices';
    } else if (fromSchemeId) {
      routeUrl =
        CFA_COMMERCE_ROUTES_VARIABLES.TURNOVER_SCHEMES_DETAILS(fromSchemeId);
    } else {
      routeUrl = CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES;
    }

    let url = type ? `${routeUrl}?type=${type}` : routeUrl;

    if (additionalParams) {
      if (url.includes('?')) {
        url += additionalParams;
      } else {
        url += '?' + additionalParams.substring(1);
      }
    }

    navigate(url);
    dispatch(clearSearch());
  };

  const distributorDetails: UiPartyDetails = useMemo(() => {
    const distributorData = turnoverInvoiceDetails?.distributordetails as
      | {
          address?: string;
          gstin?: string;
          name?: string;
          email?: string;
          phone_number?: string;
        }
      | null
      | undefined;

    return {
      id: apiInvoice?.cfa_id ?? '',
      name:
        distributorData?.name ??
        apiInvoice?.sellername ??
        turnoverInvoiceDetails?.company_name ??
        '-',
      address: distributorData?.address ?? '-',
      phone: distributorData?.phone_number ?? '-',
      emailId: distributorData?.email ?? '-',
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
          phone_number?: string;
          email?: string;
        }
      | null
      | undefined;

    return {
      id: apiInvoice?.customerId ?? '',
      name:
        buyerDataFromDetails?.name ??
        apiDetail?.buyerdetails?.name ??
        apiInvoice?.buyername ??
        '-',
      address:
        buyerDataFromDetails?.address ??
        apiDetail?.buyerdetails?.address ??
        '-',
      phone: buyerDataFromDetails?.phone_number ?? '-',
      emailId: buyerDataFromDetails?.email ?? '-',
      gstNumber:
        buyerDataFromDetails?.gstin ?? apiDetail?.buyerdetails?.gstin ?? '-',
      invoiceDate: apiInvoice?.invoice_date ?? '-',
    };
  }, [apiDetail, apiInvoice, turnoverInvoiceDetails]);

  const summary: UiSummary = useMemo(() => {
    const invoiceAmount = Number(apiInvoice?.invoice_amount ?? 0);
    const productsAmount =
      getProductsAmountRes?.data?.turnoverinvoice?.[0]?.turnoverinvoice_detail
        ?.turnoverinvoice?.turnoverinvoice_lines_aggregate?.aggregate?.sum
        ?.total_amount_with_tax ??
      getProductsAmountRes?.data?.turnoverinvoice?.[0]?.turnoverinvoice_detail
        ?.turnoverinvoice?.turnoverinvoice_lines_aggregate?.aggregate?.sum
        ?.total_amount ??
      0;
    // Use contribution sum for value-based schemes (actions with custom value); fallback to line total
    const summarySumAgg = getContributionAmountRes?.data?.turnoverinvoice?.[0]
      ?.turnoverinvoice_detail?.turnoverinvoice?.turnoverinvoice_lines_aggregate
      ?.aggregate?.sum as
      | {
          contribution?: number | null;
          total_amount?: number;
          total_amount_with_tax?: number;
        }
      | null
      | undefined;
    const contributionSum = summarySumAgg?.contribution;
    const contributedAmount =
      (contributionSum != null
        ? Number(contributionSum)
        : (summarySumAgg?.total_amount_with_tax ??
          summarySumAgg?.total_amount)) ?? 0;

    // For POINTS scheme, contribution is raw points (e.g. 40) - do not convert.
    // Our Products Amount and value-based amounts are in paise - convert to rupees (÷100).
    const isPointsScheme = schemeType === 'POINTS';
    const formatContribution = (val: number) =>
      isPointsScheme ? String(val) : String(toMajorCurrency(val));

    return {
      totalAmount: String(invoiceAmount),
      productsAmount: String(toMajorCurrency(Number(productsAmount))),
      contributedAmount: formatContribution(contributedAmount),
    };
  }, [
    apiInvoice,
    apiLines,
    getProductsAmountRes,
    getContributionAmountRes,
    schemeType,
  ]);

  const currentInvoicedItems = useMemo(() => {
    const items = invoicedItems?.map((item) => ({
      ...item,
      ...localItems[item?.rowId],
    }));

    return items;
  }, [invoicedItems, localItems]);

  const updateTotalInvoiceAmount = useCallback(
    async (value: string) => {
      try {
        const query = {
          update_turnoverinvoice_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceId,
              },
              _set: {
                invoice_amount: toMinorCurrency(Number(value)),
                lastUpdatedBy:
                  userData.email ||
                  (userData.firstName
                    ? userData.lastName
                      ? `${userData.firstName} ${userData.lastName}`
                      : userData.firstName
                    : null),
              },
            },
            invoice_amount: true,
            lastUpdatedBy: true,
          },
        };

        await updateTurnoverInvoice({
          sellerWorkspaceId: workspaceId,
          query: query,
        }).unwrap();

        refetchInvoiceDetails();
      } catch (error) {
        // TODO: Do something on error
      }
    },
    [invoiceId, refetchInvoiceDetails]
  );

  const updateInvoiceFooterFields = useCallback(
    async (
      footerData: Partial<{
        freight_charges?: number | null;
        discount_amount?: number | null;
        gst_amount?: number | null;
        total_quantity?: number | null;
      }>
    ) => {
      try {
        const setClause: Record<string, any> = {
          lastUpdatedBy:
            userData.email ||
            (userData.firstName
              ? userData.lastName
                ? `${userData.firstName} ${userData.lastName}`
                : userData.firstName
              : null),
        };

        // Convert currency values to minor currency (paise)
        const currencyFields = [
          'freight_charges',
          'discount_amount',
          'gst_amount',
        ];

        Object.entries(footerData).forEach(([key, value]) => {
          if (value !== undefined) {
            if (currencyFields.includes(key) && value !== null) {
              setClause[key] = toMinorCurrency(value);
            } else {
              setClause[key] = value;
            }
          }
        });

        const query = {
          update_turnoverinvoice_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceId,
              },
              _set: setClause,
            },
            // Return footer fields
            freight_charges: true,
            discount_amount: true,
            gst_amount: true,
            total_quantity: true,
            lastUpdatedBy: true,
          },
        };

        await updateTurnoverInvoice({
          sellerWorkspaceId: workspaceId,
          query: query,
        }).unwrap();

        refetchInvoiceDetails();
      } catch (error) {
        throw error; // Re-throw to let the component handle the error
      }
    },
    [invoiceId, refetchInvoiceDetails, userData]
  );

  const normalizeValue = (
    field: keyof InvoiceItem,
    value: any
  ): number | string | null => {
    switch (field) {
      case 'hsn':
        return value || null;

      case 'price': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'qty': {
        const v = typeof value === 'string' ? parseInt(value, 10) : value;
        return Number.isFinite(v) ? v : null;
      }

      case 'discount': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? v : null;
      }

      case 'totalAmount': {
        const cleaned =
          typeof value === 'string' ? value.replace(/,/g, '') : value;
        const v = parseFloat(cleaned);
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'unit_price_with_tax': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'gst_amount': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'total_amount_with_tax': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'taxable_value': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'header_discount_amount': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'cgst': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'sgst': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'igst': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'secondary_discount': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'cumulative_discount': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      case 'discount_amount': {
        const v = typeof value === 'string' ? parseFloat(value) : value;
        return Number.isFinite(v) ? toMinorCurrency(v) : null;
      }

      default:
        return value;
    }
  };

  const updateItem = useCallback(
    async (id: string, field: keyof InvoiceItem, value: any) => {
      if (!workspaceId || !isEditable) return;

      const originalItem = invoicedItems.find((i) => i.rowId === id);
      if (!originalItem) return;

      const originalNormalized = normalizeValue(
        field,
        (originalItem as any)[field]
      );

      const newNormalized = normalizeValue(field, value);

      if (originalNormalized === newNormalized) return;

      setLocalItems((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          [field]: value,
        },
      }));

      const updatePayload: Record<string, any> = {};

      if (field === 'hsn') updatePayload.hsn_code = newNormalized;
      if (field === 'price') updatePayload.unit_price = newNormalized;
      if (field === 'qty') updatePayload.quantity = newNormalized;
      if (field === 'discount') updatePayload.discount = newNormalized;
      if (field === 'totalAmount') updatePayload.total_amount = newNormalized;
      if (field === 'cgst') updatePayload.cgst = newNormalized;
      if (field === 'sgst') updatePayload.sgst = newNormalized;
      if (field === 'igst') updatePayload.igst = newNormalized;
      if (field === 'uom') updatePayload.uom = newNormalized;
      if (field === 'unit_price_with_tax')
        updatePayload.unit_price_with_tax = newNormalized;
      if (field === 'secondary_discount')
        updatePayload.secondary_discount = newNormalized;
      if (field === 'cumulative_discount')
        updatePayload.cumulative_discount = newNormalized;
      if (field === 'discount_amount')
        updatePayload.discount_amount = newNormalized;
      if (field === 'gst_percentage')
        updatePayload.gst_percentage = newNormalized;
      if (field === 'gst_amount') updatePayload.gst_amount = newNormalized;
      if (field === 'total_amount_with_tax')
        updatePayload.total_amount_with_tax = newNormalized;
      if (field === 'taxable_value')
        updatePayload.taxable_value = newNormalized;
      if (field === 'header_discount_percentage')
        updatePayload.header_discount_percentage = newNormalized;
      if (field === 'header_discount_amount')
        updatePayload.header_discount_amount = newNormalized;

      if (userData) {
        updatePayload.lastUpdatedBy =
          (userData.firstName
            ? userData.lastName
              ? `${userData.firstName} ${userData.lastName}`
              : userData.firstName
            : null) || userData.email;
      }

      if (Object.keys(updatePayload).length === 0) return;

      try {
        await updateTurnoverInvoice({
          sellerWorkspaceId: workspaceId,
          query: {
            update_turnoverinvoice_line_by_pk: {
              __args: {
                pk_columns: { id },
                _set: updatePayload,
              },
              id: true,
            },
          },
        }).unwrap();

        refetchInvoiceDetails();
        getProductsAmount();
        getContributionAmount();
      } catch (err) {
        // Revert optimistic update
        setLocalItems((prev) => {
          const copy = { ...prev };
          delete copy[id];
          return copy;
        });

        setToastObj({
          displayToast: true,
          toastMessage: 'Failed to update invoice line item',
          type: 'error',
        });
      }
    },
    [
      invoicedItems,
      workspaceId,
      isEditable,
      userData,
      updateTurnoverInvoice,
      refetchInvoiceDetails,
      getProductsAmount,
      getContributionAmount,
      setToastObj,
    ]
  );

  const data = {
    data: getTurnoverInvoicesDetailsResponse?.data?.turnoverinvoice?.[0]
      ?.turnoverinvoice_detail?.turnoverinvoice,
    isLoading: getTurnoverInvoicesDetailsResponse?.isLoading,
    isError: getTurnoverInvoicesDetailsResponse?.isError,
  };

  useEffect(() => {
    if (toastObj.displayToast) {
      setToastObj((prev) => ({
        ...prev,
        displayToast: false,
      }));
    }
  }, [toastObj]);

  // Get the first schemeId from invoice lines
  const schemeId = useMemo(() => {
    const lineWithScheme = apiLines.find((line: any) => line?.scheme_id);
    return lineWithScheme?.scheme_id
      ? String(lineWithScheme.scheme_id)
      : undefined;
  }, [apiLines]);

  useEffect(() => {
    if (evaluateTurnoverInvoiceRes?.isSuccess) {
      setToastObj({
        displayToast: true,
        toastMessage: 'Evaluated Successfully',
        type: 'success',
      });
      refetchInvoiceDetails();
    }
  }, [evaluateTurnoverInvoiceRes]);

  const { invoiceNumber } = getInvoiceDetails();

  const isDistributorNotFound = !distributorDetails?.id;
  const isBuyerNotFound = !buyerDetails?.id;

  return {
    buyerDetails,
    closeRejectPopup,
    currentInvoicedItems,
    distributorDetails,
    invoicedItems,
    invoiceObj,
    invoiceId,
    invoiceNumber,
    schemeId,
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
    handleApproveClick,
    handleApproveConfirm,
    handleApproveCancel,
    handleRejectConfirmClick,
    handleRejectConfirm,
    handleRejectCancel,
    approveConfirmDialogOpen,
    rejectConfirmDialogOpen,
    rejectReason,
    setRejectReason,
    isUpdating:
      updateTurnoverInvoiceResponse.isLoading ||
      updateTurnoverInvoiceStatusResponse.isLoading,
    getWorkspaceDocumentAPIResponse,
    onOpenProductRemapDrawer,
    onCloseProductRemapDrawer,
    productRemapDrawerData,
    openDistributorRemapDrawer,
    openBuyerRemapDrawer,
    onDistributorRemapClick,
    onCloseDistrbutorRemapDrawer,
    onBuyerRemapClick,
    onCloseBuyerRemapDrawer,
    refetchInvoiceDetails,
    getContributionAmount,
    isEditable,
    navigateBack,
    setToastObj,
    toastObj,
    evaluationStatus:
      (apiInvoice?.evaluate_status ||
        apiInvoice?.validationStatus === 'DUPLICATE_INVOICE') ??
      false,
    onEvaluateClick,
    updateTotalInvoiceAmount,
    updateInvoiceFooterFields,
    isDistributorNotFound,
    isBuyerNotFound,
  };
};
