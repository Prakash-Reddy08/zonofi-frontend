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
  const [remapProductReq] = useUpdateTurnoverInvoiceMutation();
  const [getExistingProductDataReq] = useLazyGetTurnoverInvoicesDetailsQuery();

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
          turnoverinvoice: {
            turnoverinvoice_detail: {
              turnoverinvoice: {
                turnoverinvoice_lines_aggregate: {
                  __args: {
                    where: {
                      sku_code: {
                        _eq: product?.productVariants?.[0]?.sku,
                      },
                    },
                  },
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
        };

        const response = await getExistingProductDataReq({
          sellerWorkspaceId: workspaceId,
          query: query,
        }).unwrap();

        if (
          response?.turnoverinvoice?.[0]?.turnoverinvoice_detail
            ?.turnoverinvoice?.turnoverinvoice_lines_aggregate?.aggregate
            ?.count <= 0
        ) {
          remap(product);
        } else {
          dispatch(
            updateActionToastData({
              visibility: true,
              title: 'Mapping Error',
              description: 'This product is already mapped to another line.',
              type: MultiToastType.ERROR,
            })
          );
        }
      } catch (e) {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Mapping Error',
            description: 'Something went wrong while mapping the product.',
            type: MultiToastType.ERROR,
          })
        );
      }
    },
    [invoiceId]
  );

  const remap = useCallback(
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
                remark: 'Product remapped',
                lastUpdatedBy: `${userData?.firstName?.trim()} ${userData?.lastName?.trim()}`,
              },
            },
            id: true,
            sku_code: true,
            product_name: true,
            product_variant_id: true,
            remark: true,
            lastUpdatedBy: true,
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
                lastUpdatedBy:
                  `${userData?.firstName?.trim()} ${userData?.lastName?.trim()}`.trim(),
              },
            },
            evaluate_status: true,
            lastUpdatedBy: true,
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
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Error',
            description: 'Error occured while trying to remap the product',
            type: MultiToastType.ERROR,
          })
        );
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
