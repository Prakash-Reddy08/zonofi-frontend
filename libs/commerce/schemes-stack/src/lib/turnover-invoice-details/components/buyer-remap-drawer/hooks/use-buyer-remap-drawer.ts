import {
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getUserData,
  getWorkspaceId,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  updateSearchActiveScreen,
  useAppSelector,
  useLazyGetCustomerFilterQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useUpdateTurnoverInvoiceMutation } from '@zonofi/graph-ql-store';
import { getSelectedPaths } from '@zonofi/commerce-common';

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
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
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
  const [getCustomerFiltersReq, getCustomerFiltersRes] =
    useLazyGetCustomerFilterQuery();
  const prevSearchKeyRef = useRef(searchKey);

  const onSearchBuyer = () => {
    setPageNo(1);
    const payload = payloadFn();
    getCustomersReq({
      ...payload,
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: pageSize,
      ...(searchKey ? { searchKey } : {}),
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
              buyername: buyerDetails?.name,
              lastUpdatedBy:
                `${userData?.firstName?.trim()} ${userData?.lastName?.trim()}`.trim(),
            },
          },
          id: true,
          customerId: true,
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
              buyerdetails: buyerDetails,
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

  const payloadFn = () => {
    let payloadObj: any = {
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      includeTeamCustomerCount: true,
    };

    const selectedCustomers: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
          (x) => x.selected
        )) ??
      [];

    const selectedRoutes: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
          (x) => x.selected
        )) ??
      [];

    const selectedDivisions: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
          (x) => x.selected
        )) ??
      [];

    const selectedCFAList: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.cfa]?.filter(
          (x) => x.selected
        )) ??
      [];

    const selectRoutes =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes] || []
        )) ||
      [];

    const selectDynamicSegments =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[
            TreeInputItemOptions.threadDynamicSegments
          ] || []
        )) ||
      [];

    const selectedSegment =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[TreeInputItemOptions.threadSegments] ||
            []
        )) ||
      [];
    const customerLifecycle =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[
            TreeInputItemOptions.threadCustomerLifeCycleGroups
          ] || []
        )) ||
      [];

    const customerCode =
      (appliedFilters?.stringInputItem &&
        appliedFilters?.stringInputItem[StringInputItemOptions.customerCode]) ??
      [];

    const mobileNumber =
      (appliedFilters?.stringInputItem &&
        appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber]) ??
      [];

    const onboardingStatus =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.onboardingStatus
      ]?.filter((x) => x.selected)?.[0]?.id;

    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCodes: customerCode };
    }
    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, mobileNumbers: mobileNumber };
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (customerLifecycle?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerLifeCycleGroups: customerLifecycle,
      };
    }
    if (selectRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        routes: selectRoutes,
      };
    }
    if (selectDynamicSegments?.length > 0) {
      payloadObj = {
        ...payloadObj,
        dynamicSegments: selectDynamicSegments,
      };
    }
    if (selectedSegment?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customer_segment: selectedSegment,
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }
    if (selectedCFAList?.length > 0) {
      payloadObj = {
        ...payloadObj,
        cfaIds: selectedCFAList.map((x) => x?.id),
      };
    }

    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }

    return payloadObj;
  };

  useEffect(() => {
    getCustomerFiltersReq({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  // Single source of fetch: pass pageNo, pageSize and searchKey so pagination works with search (same pattern as payment/product/distributor-remap)
  useEffect(() => {
    if (!open) return;
    const payload = payloadFn();
    const isSearchKeyChange = prevSearchKeyRef.current !== searchKey;
    if (isSearchKeyChange) {
      prevSearchKeyRef.current = searchKey;
      setPageNo(1);
      getCustomersReq({
        ...payload,
        workspaceId: workspaceId,
        pageNo: 1,
        pageSize: pageSize,
        ...(searchKey ? { searchKey } : {}),
      });
    } else {
      getCustomersReq({
        ...payload,
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: pageSize,
        ...(searchKey ? { searchKey } : {}),
      });
    }
  }, [appliedFilters, open, pageNo, pageSize, searchKey, workspaceId]);

  useEffect(() => {
    if (open) {
      dispatch(updateSearchActiveScreen('buyer-remap-drawer'));
    } else {
      dispatch(clearAppliedFilter());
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
