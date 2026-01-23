import { useUpdateTurnoverInvoiceMutation } from '@zonofi/graph-ql-store';
import {
  getSearchKey,
  getWorkspaceId,
  Product,
  useAppSelector,
  useGetProductsListMutation,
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
  const [remapProductReq, remapProductRes] = useUpdateTurnoverInvoiceMutation();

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
        const query = {
          update_turnoverinvoice_line_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceLineId,
              },
              _set: {
                sku_code: product.productVariants?.[0]?.sku,
                product_name: product.productVariants?.[0]?.name,
                product_variant_id:
                  product.productVariants?.[0]?.productVariantId?.toString(),
                status: 'MAPPED',
              },
            },
            id: true,
            sku_code: true,
            product_name: true,
            product_variant_id: true,
          },
        };

        const mutationQuery = {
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

        await remapProductReq({
          sellerWorkspaceId: workspaceId,
          query: query,
        }).unwrap();

        await remapProductReq({
          sellerWorkspaceId: workspaceId,
          query: mutationQuery,
        }).unwrap();

        onSuccess();
        onClose();
      } catch (error) {
        // TODO: handle error logic with a toast or something
      }
    },
    [invoiceId, invoiceLineId]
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
