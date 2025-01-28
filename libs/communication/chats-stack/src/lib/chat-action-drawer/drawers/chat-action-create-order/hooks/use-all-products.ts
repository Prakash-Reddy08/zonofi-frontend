import {
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  LineInOrder,
  POLineData,
  useAppSelector,
  useEditOrderMutation,
  useGetCfaProductsListMutation,
  useGetOrderDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { ProductDetailsList } from './interface';

interface useAllProductsProps {
  editOrderResponse: ReturnType<typeof useEditOrderMutation>[1];
  callCartAPI: any;
  cartAPIResponse: any;
}
export const useAllProducts = ({
  editOrderResponse,
  callCartAPI,
  cartAPIResponse,
}: useAllProductsProps) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);
  const [searchQuery, setSearchQuery] = useState('');

  const [fetchProducts, fetchProductsResponse] =
    useGetCfaProductsListMutation();
  const [productDetails, setProductDetails] = useState<ProductDetailsList[]>(
    []
  );
  console.log(editOrderResponse);
  const triggerFetchProducts = useCallback(() => {
    fetchProducts({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        customerId: currentChannel?.customerId,
      },
      body: {
        customerId: currentChannel?.customerId,
        includeFacets: false,
        includeDivisions: false,
        includeCfas: false,
        includeCategoryCodesList: true,
        sortDirection: 'ASC',
        ...(searchQuery ? { searchKey: searchQuery } : {}),
      },
    });
  }, [
    currentChannel?.customerId,
    pageNo,
    pageSize,
    searchQuery,
    selectedPrincipal?.sellerId,
  ]);
  useEffect(() => {
    if (editOrderResponse.isLoading) {
      const pvid =
        editOrderResponse?.originalArgs?.body?.lines?.[0]?.productVariantId;
      if (pvid) {
        setProductDetails((prev) => {
          return prev.map((product) => {
            if (product?.productVariantId === pvid) {
              return {
                ...product,
                isLoading: true,
              };
            }
            return product;
          });
        });
      } else {
        setProductDetails((prev) => {
          return prev.map((product) => {
            return {
              ...product,
              isLoading: false,
            };
          });
        });
      }
    }
    if (editOrderResponse.isSuccess) {
      callCartAPI({
        workspaceId: selectedPrincipal?.sellerId,
        customerId: currentChannel?.customerId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (cartAPIResponse?.isSuccess) {
      let linesInOrder: POLineData[] = [];
      cartAPIResponse?.data?.files?.forEach((file: any) => {
        if (file?.lines) {
          linesInOrder.push(
            ...(file?.lines?.map((line: any) => {
              return {
                ...line,
                poFileId: file?.id,
              };
            }) || [])
          );
        }
      });
      setProductDetails((prevState) => {
        return prevState?.map((item) => {
          let isAddedToCart = false;
          let addedQty = 0;
          let lineInOrder: LineInOrder = null;
          const selectedOrder = linesInOrder?.filter(
            (line) => item?.productVariantId === line?.productVariantId
          )?.[0];

          if (selectedOrder) {
            isAddedToCart = true;
            addedQty = selectedOrder?.quantity;
            lineInOrder = {
              quantity: selectedOrder?.quantity,
              orderId: selectedOrder?.orderId,
              productVariantId: selectedOrder?.productVariantId,
              orderLineId: selectedOrder?.orderLineId,
              poFileId: selectedOrder?.poFileId,
            };
          }
          return {
            ...item,
            isLoading: false,
            isAddedToCart: isAddedToCart,
            addedQty: addedQty,
            lineInOrder: lineInOrder,
          };
        });
      });
    }
  }, [cartAPIResponse]);
  useEffect(() => {
    triggerFetchProducts();
  }, [triggerFetchProducts]);

  useEffect(() => {
    if (fetchProductsResponse.isSuccess && fetchProductsResponse?.data) {
      const products: ProductDetailsList[] =
        fetchProductsResponse.data.products.map((item) => {
          const product = item?.productVariants?.[0];
          const disc = Number(product?.promotions?.[0]?.discount);

          let discountedPrice;
          if (disc) {
            const orgPrice = product?.price / 100;
            const discAmt = (orgPrice / 100) * disc;
            discountedPrice = orgPrice - discAmt;
          }
          return {
            name: product?.name,
            productVariantId: product?.productVariantId,
            sku: product?.sku,
            minOrderQty: product?.minOrderQty,
            pts: product?.price,
            ptr: product?.PTR,
            margin: product?.PTR ? product?.PTR - product?.price : 0,
            isAddedToCart: false,
            addedQty: 0,
            lineInOrder: undefined,
            promotions: product?.promotions,
            discountedPrice: discountedPrice,
            productImage: product?.assets?.[0]?.redirectUrl || '',
            categories: product?.categories,
            isLoading: false,
          };
        });
      setProductDetails(products);
      callCartAPI({
        workspaceId: selectedPrincipal?.sellerId,
        customerId: currentChannel?.customerId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [fetchProductsResponse]);
  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    searchQuery,
    setSearchQuery,
    fetchProductsResponse,
    productDetails,
  };
};
