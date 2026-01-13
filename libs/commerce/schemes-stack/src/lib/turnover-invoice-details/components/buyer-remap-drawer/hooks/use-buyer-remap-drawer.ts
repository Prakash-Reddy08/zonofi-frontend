import {
  dispatch,
  getSearchKey,
  getWorkspaceId,
  updateSearchActiveScreen,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useUpdateTurnoverInvoiceMutation } from '@zonofi/graph-ql-store';

export const useBuyerRemapDrawer = ({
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
  const [getCustomersReq, getCustomersRes] =
    useLazyGetCustomerListSearchQuery();
  const [updateTurnoverInvoice, updateTurnoverInvoiceResponse] =
    useUpdateTurnoverInvoiceMutation();

  const onSearchBuyer = () => {
    getCustomersReq({
      workspaceId: workspaceId,
      searchKey: searchKey,
    });
  };

  const handleReplaceBuyer = async (customer: {
    id: string;
    companyName?: string;
    name?: string;
    address?: string;
    gstin?: string;
    email?: string;
    phone?: string;
  }) => {
    if (!invoiceId || !workspaceId) {
      console.error('Missing required data for buyer remap');
      return;
    }

    try {
      // Build buyer details JSON object
      const buyerDetails = {
        name: customer.companyName || customer.name || '-',
        address: customer.address || '-',
        gstin: customer.gstin || '',
        email: customer.email || '',
        phone_number: customer.phone || '',
      };

      // Build the mutation query to update both turnover_invoice and turnover_invoice_details
      const mutationQuery = {
        update_turnoverinvoice_by_pk: {
          __args: {
            pk_columns: {
              id: invoiceId,
            },
            _set: {
              customerId: customer.id,
            },
          },
          id: true,
          customerId: true,
        },
        update_turnoverinvoice_details: {
          __args: {
            where: {
              invoice_id: {
                _eq: invoiceId,
              },
            },
            _set: {
              buyerdetails: buyerDetails,
            },
          },
          affected_rows: true,
        },
      };

      await updateTurnoverInvoice({
        sellerWorkspaceId: workspaceId,
        query: mutationQuery,
      }).unwrap();

      setToastObj({
        displayToast: true,
        toastMessage: 'Buyer Remapped Successfully',
        type: 'success',
      });
      // Call success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      setToastObj({
        displayToast: true,
        toastMessage: 'Something went wrong while remapping the buyer',
        type: 'error',
      });
      console.error('Error updating buyer:', error);
      throw error;
    }
  };

  useEffect(() => {
    if (open && searchKey === '') {
      getCustomersReq({
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
      });
    }
  }, [open, pageNo, pageSize, searchKey, workspaceId]);

  useEffect(() => {
    if (open) {
      dispatch(updateSearchActiveScreen('buyer-remap-drawer'));
    } else {
      dispatch(updateSearchActiveScreen(''));
    }
  }, [open]);

  useEffect(() => {
    if (getCustomersRes?.isSuccess) {
      const data = getCustomersRes?.data;

      setPagination({
        startRecord: data?.startRecord || 0,
        endRecord: data?.endRecord || 0,
        totalRecords: data?.totalCount || 0,
      });
    }
  }, [getCustomersRes]);

  return {
    customers: getCustomersRes?.data?.customers || [],
    isLoading:
      getCustomersRes?.isFetching ||
      getCustomersRes?.isLoading ||
      updateTurnoverInvoiceResponse?.isLoading,
    onSearchBuyer,
    pageNo,
    pageSize,
    pagination,
    searchKey,
    setPageNo,
    setPageSize,
    setPagination,
    handleReplaceBuyer,
    isUpdating: updateTurnoverInvoiceResponse?.isLoading,
  };
};
