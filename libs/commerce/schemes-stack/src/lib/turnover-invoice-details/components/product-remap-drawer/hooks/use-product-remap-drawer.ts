import {
  useLazyGetTurnoverInvoicesDetailsQuery,
  useUpdateTurnoverInvoiceMutation,
} from '@zonofi/graph-ql-store';
import {
  dispatch,
  getActionToastData,
  getSearchKey,
  getUserData,
  getWorkspaceId,
  MultiToastType,
  Product,
  updateActionToastData,
  useAppSelector,
  useGetProductsListMutation,
  useRemapCustomerProductMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';

interface useProductRemapDrawerProps {
  invoiceId: string;
  invoiceLineId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const useProductRemapDrawer = ({
  invoiceId,
  invoiceLineId,
  onClose,
  onSuccess,
}: useProductRemapDrawerProps) => {
  const actionToastData = useAppSelector(getActionToastData);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  }>({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });

  const [getProductsReq, getProductsRes] = useGetProductsListMutation();
  const [remapProductReq] = useRemapCustomerProductMutation();
  const [getInvoiceLineDetailsReq] = useLazyGetTurnoverInvoicesDetailsQuery();
  const [updateInvoiceStatusReq] = useUpdateTurnoverInvoiceMutation();

  const onSearchEnter = useCallback(() => {
    getProductsReq({
      workspaceId: workspaceId,
      params: { sellerWorkspaceId: workspaceId },
      body: {
        searchKey: searchKey,
      },
    });
  }, [searchKey]);

  const remapProduct = useCallback(
    async (product: Product) => {
      try {
        // First, get the current invoice line details to extract original product info
        const invoiceLineQuery = {
          turnoverinvoice_line_by_pk: {
            __args: {
              id: invoiceLineId,
            },
            id: true,
            product_name: true,
            sku_code: true,
            product_variant_id: true,
          },
        };

        const invoiceLineResponse = await getInvoiceLineDetailsReq({
          sellerWorkspaceId: workspaceId,
          query: invoiceLineQuery,
        }).unwrap();

        const currentLine = (invoiceLineResponse as any)
          ?.turnoverinvoice_line_by_pk;

        if (!currentLine) {
          dispatch(
            updateActionToastData({
              visibility: true,
              title: 'Mapping Error',
              description: 'Unable to find invoice line details.',
              type: MultiToastType.ERROR,
            })
          );
          return;
        }

        // Call the new remap API
        await remapProductReq({
          invoiceId: invoiceId,
          productName: currentLine.product_name || '',
          productVariantId: currentLine.product_variant_id || '',
          skuCode: currentLine.sku_code || '',
          mappedProductName: product.productVariants?.[0]?.name || '',
          mappedSkuCode: product.productVariants?.[0]?.sku || '',
        }).unwrap();

        // Update invoice evaluate_status to false
        const mutationQuery = {
          update_turnoverinvoice_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceId,
              },
              _set: {
                evaluate_status: false,
                lastUpdatedBy:
                  `${userData?.firstName?.trim()} ${userData?.lastName?.trim()}`.trim(),
              },
            },
            evaluate_status: true,
            lastUpdatedBy: true,
          },
        };

        await updateInvoiceStatusReq({
          sellerWorkspaceId: workspaceId,
          query: mutationQuery,
        }).unwrap();

        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Success',
            description: 'Product remapped successfully.',
            type: MultiToastType.SUCCESS,
          })
        );

        onSuccess();
        onClose();
      } catch (e: any) {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Mapping Error',
            description:
              e?.data?.message ||
              'Something went wrong while mapping the product.',
            type: MultiToastType.ERROR,
          })
        );
      }
    },
    [
      invoiceId,
      invoiceLineId,
      workspaceId,
      userData,
      getInvoiceLineDetailsReq,
      remapProductReq,
      updateInvoiceStatusReq,
      onSuccess,
      onClose,
    ]
  );

  useEffect(() => {
    if (searchKey !== '') return;
    getProductsReq({
      workspaceId: workspaceId,
      params: { pageNo: pageNo, pageSize: pageSize },
      body: { includeAllProducts: true },
    });
  }, [pageNo, pageSize, searchKey, workspaceId]);

  useEffect(() => {
    if (getProductsRes?.isSuccess) {
      const data = getProductsRes?.data;
      setPagination({
        startRecord: data?.startRecord ?? 0,
        endRecord: data?.endRecord ?? 0,
        totalRecords: data?.total ?? 0,
      });
    }
  }, [getProductsRes]);

  return {
    actionToastData,
    data: getProductsRes?.data?.products ?? [],
    isLoading: getProductsRes?.isLoading,
    onSearchEnter,
    pageNo,
    pageSize,
    pagination,
    remapProduct,
    setPageNo,
    setPageSize,
  };
};
