import {
  dispatch,
  getSearchKey,
  getUserData,
  getWorkspaceId,
  updateSearchActiveScreen,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useRef, useState } from 'react';
import { useUpdateTurnoverInvoiceMutation } from '@zonofi/graph-ql-store';

export const useDistributorRemapDrawer = ({
  open,
  invoiceId,
  onSuccess,
  setToastObj,
}: {
  open: boolean;
  invoiceId: string;
  onSuccess?: () => void;
  setToastObj: (val: {
    displayToast: boolean;
    toastMessage: string;
    type: 'success' | 'error';
  }) => void;
}) => {
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  }>({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [getAllLocationsReq, getAllLocationsRes] =
    useLazyGetAllLocationsQuery();
  const [updateTurnoverInvoice, updateTurnoverInvoiceResponse] =
    useUpdateTurnoverInvoiceMutation();
  const prevSearchKeyRef = useRef(searchKey);

  const onSearchCfaLocations = () => {
    setPageNo(1);
    getAllLocationsReq({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: pageSize,
      ...(searchKey ? { searchKey } : {}),
    });
  };

  const handleReplaceCfa = async (
    cfa: {
      id: string;
      supplierName: string;
      cfaAddress?: string;
      phone?: string;
      email?: string;
      GSTNumber?: string;
    },
    invoiceNumber?: string,
    invoiceDate?: string
  ) => {
    if (!invoiceId || !workspaceId) {
      console.error('Missing required data for CFA remap');
      return;
    }

    try {
      // Build distributor details JSON object
      const distributorDetails = {
        name: cfa.supplierName || '-',
        address: cfa.cfaAddress || '-',
        phone_number: cfa.phone || '-',
        email: cfa.email || '-',
        gstin: cfa.GSTNumber || '-',
        invoiceNumber: invoiceNumber || '-',
        invoiceDate: invoiceDate || '-',
      };

      // Build the mutation query to update both turnover_invoice and turnover_invoice_details
      const mutationQuery = {
        update_turnoverinvoice_by_pk: {
          __args: {
            pk_columns: {
              id: invoiceId,
            },
            _set: {
              cfa_id: cfa.id,
              sellername: cfa.supplierName,
              lastUpdatedBy:
                `${userData?.firstName?.trim()} ${userData?.lastName?.trim()}`.trim(),
            },
          },
          id: true,
          cfa_id: true,
          lastUpdatedBy: true,
        },
        update_turnoverinvoice_details: {
          __args: {
            where: {
              invoice_id: {
                _eq: invoiceId,
              },
            },
            _set: {
              distributordetails: distributorDetails,
            },
          },
          affected_rows: true,
        },
      };

      const query = {
        update_turnoverinvoice_by_pk: {
          __args: {
            pk_columns: {
              id: invoiceId,
            },
            _set: {
              evaluate_status: false,
            },
          },
          evaluate_status: true,
        },
      };

      await updateTurnoverInvoice({
        sellerWorkspaceId: workspaceId,
        query: mutationQuery,
      }).unwrap();

      await updateTurnoverInvoice({
        sellerWorkspaceId: workspaceId,
        query: query,
      }).unwrap();

      // Call success callback if provided
      setToastObj({
        displayToast: true,
        toastMessage: 'Distributor / CFA Remapped Successfully',
        type: 'success',
      });
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      setToastObj({
        displayToast: true,
        toastMessage: 'Something went wrong while remapping Distributor / CFA',
        type: 'error',
      });
      console.error('Error updating CFA:', error);
      throw error;
    }
  };

  // Single source of fetch: pass pageNo, pageSize and searchKey so pagination works with search (same pattern as payment/product modules)
  useEffect(() => {
    if (!open) return;
    const isSearchKeyChange = prevSearchKeyRef.current !== searchKey;
    if (isSearchKeyChange) {
      prevSearchKeyRef.current = searchKey;
      setPageNo(1);
      getAllLocationsReq({
        workspaceId: workspaceId,
        pageNo: 1,
        pageSize: pageSize,
        ...(searchKey ? { searchKey } : {}),
      });
    } else {
      getAllLocationsReq({
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
        ...(searchKey ? { searchKey } : {}),
      });
    }
  }, [open, pageNo, pageSize, searchKey, workspaceId]);

  useEffect(() => {
    if (open) {
      dispatch(updateSearchActiveScreen('distributor-remap-drawer'));
    } else {
      dispatch(updateSearchActiveScreen(''));
    }
  }, [open]);

  useEffect(() => {
    if (getAllLocationsRes?.isSuccess) {
      const data = getAllLocationsRes?.data;

      setPagination({
        startRecord: data?.startRecord || 0,
        endRecord: data?.endRecord || 0,
        totalRecords: data?.totalCount || 0,
      });
    }
  }, [getAllLocationsRes]);

  return {
    cfas: getAllLocationsRes?.data?.cfas || [],
    isLoading:
      getAllLocationsRes?.isFetching ||
      getAllLocationsRes?.isLoading ||
      updateTurnoverInvoiceResponse?.isLoading,
    onSearchCfaLocations,
    pageNo,
    pageSize,
    pagination,
    searchKey,
    setPageNo,
    setPageSize,
    setPagination,
    handleReplaceCfa,
    isUpdating: updateTurnoverInvoiceResponse?.isLoading,
  };
};
