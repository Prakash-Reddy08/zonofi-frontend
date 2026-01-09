import {
  cartSummary,
  getChatActionDrawer,
  getWorkspaceId,
  OtherAdditionState,
  POLineData,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useCart } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useCallback, useEffect, useState } from 'react';

interface UseOrderORCartData {
  customerId?: string;
}
export const useGetOrderOrCartData = ({ customerId }: UseOrderORCartData) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { entityId: orderId, orderStatus } = actionDrawer;
  const isPoFile = _.isNaN(Number(orderId));
  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [orderProductsInCart, setOrderProductsInCart] = useState<POLineData[]>(
    []
  );

  const [shippingAddress, setShippingAddress] = useState<any>({});
  const [refOrderNumber, setRefOrderNumber] = useState('');
  const [isFirstCall, setIsFirstCall] = useState(true);
  const [submittedOrderSummary, setSubmittedOrderSummary] =
    useState<cartSummary>({
      totalFreeQuantity: 0,
      totalSKUCount: 0,
      grossOrderValue: 0,
      totalDiscount: 0,
      totalTax: 0,
      totalItemsCount: 0,
      totalOrderValue: 0,
      grossOrderNumber: 0,
    });
  const {
    callCartAPI,
    productsInCart,
    cartSummaryAPIResponse,
    cartAPIResponse,
    onDelete,
    onReplace,
    onChangeQuantity,
    editOrderResponse,
    onApplyDiscount,
    onDeleteUnmapped,
    onReplaceUnMappedProduct,
    addToCartAPIResponse,
    addToCartAPI,
    onChangePrice,
    otherDetails,
    setOtherDetails,
    setOrderNotes,
    orderNotes,
  } = useCart();

  const callOrderOrCartAPI = useCallback(() => {
    orderId && orderStatus === 'SubmittedByCustomer'
      ? isPoFile
        ? fetchPoFile({
            workspaceId,
            body: {
              includeInvoice: false,
              includeTax: true,
              pofileId: String(orderId),
              sortBy: 'sequence',
            },
            isFirstCall,
          })
        : fetchOrder({
            workspaceId,
            orderId: Number(orderId),
            dispatchFilters: false,
            body: {
              includeInvoice: false,
              includeTax: true,
              includeCustomer: false,
              includePromotions: true,
              customerId: customerId || '',
            },
            isFirstCall,
          })
      : callCartAPI({
          workspaceId,
          customerId: customerId || '',
          sellerWorkspaceId: workspaceId,
          isFirstCall,
        });
    setIsFirstCall(false);
  }, [customerId, isPoFile, orderId, orderStatus, workspaceId, isFirstCall]);

  const updateDetails = (key: string, value: string) => {
    setOtherDetails((prev) => {
      return {
        ...prev,
        [key]: value,
      };
    });
  };

  useEffect(() => {
    if (fetchPoFileResponse?.isSuccess && fetchPoFileResponse?.data) {
      setOrderProductsInCart(() => {
        const lines: POLineData[] = [];
        fetchPoFileResponse?.data?.lines?.forEach((line) => {
          lines.push({
            orderId: line?.orderId as any,
            orderLineId: line?.orderLineId as any,
            CFA: line?.cfa ?? '',
            CFAId: line?.cfaId ?? '',
            discountedLinePrice: line?.discountedLinePrice ?? '',
            linePrice: line?.linePrice ?? '',
            discountedLinePriceWithTax: line?.discountedLinePriceWithTax ?? '',
            linePriceWithTax: line?.linePriceWithTax ?? '',
            discountedUnitPrice: Number(line?.proratedUnitPrice ?? 0),
            unitPrice: Number(line?.unitPrice ?? 0),
            divisionId: line?.divisionId ?? '',
            divisionName: line?.divisionName ?? '',
            freeQuantity: 0,
            id: line?.poFileLineId ?? '',
            lineDiscount: line?.lineDiscount as any,
            modeOfOrder: '',
            productVariantId:
              line?.productVariantId ??
              line?.productVariant?.productVariantId ??
              0,
            promotionId: line?.promotionId ?? 0,
            promotionName: line?.promotionNames?.[0] ?? '',
            proratedLinePrice: line?.proratedLinePrice ?? '',
            proratedLinePriceWithTax: line?.proratedLinePriceWithTax ?? '',
            refOrderNumber: line?.refOrderNumber ?? '',
            schemeType: '',
            status: line?.status ?? '',
            assetUrl: line?.productVariant?.assetUrl || '',
            assetUrls: (line?.assets as any) || [],
            creditLimit: 0,
            errorMessage: line?.errorMessage,
            headDivisionId: line?.headDivisionId || '',
            headDivisionName: line?.headDivisionName,
            poFileId: fetchPoFileResponse?.data?.pofileId ?? '',
            promotions: [],
            taxCategory: line?.taxLines?.[0]?.taxCategory || '',
            uploadedQty: line?.uploadedQty,
            product: {
              sku: line?.productVariant?.sku || '',
              MOQ: line?.productVariant?.MOQ,
              description:
                line?.productVariant?.translations?.[0]?.name ||
                line?.distributorProductName ||
                '',
              name:
                line?.productVariant?.translations?.[0]?.name ||
                line?.distributorProductName ||
                '',
              packSize: line?.productVariant?.packSize,
              productVariantId: line?.productVariant?.productVariantId,
              dtProductName: '',
              additionalUOM: line?.productVariant?.additionalUOM,
              baseUOM: line?.productVariant?.baseUOM,
            },
            quantity: line?.quantity || 0,
            sequence: line?.sequence ?? 0,
            facets:
              line?.productVariant?.facetValues?.map((facet) => ({
                facetName: facet?.facet?.name,
                facetValue: facet?.code,
                facetValueCode: facet?.code,
              })) || [],
          });
        });
        return lines?.sort((a, b) => a?.sequence - b?.sequence);
      });
      setSubmittedOrderSummary({
        totalFreeQuantity: 0,
        totalSKUCount: Number(fetchPoFileResponse?.data?.skuCount) || 0,
        grossOrderValue: Number(fetchPoFileResponse?.data?.totalWithTax) || 0,
        totalDiscount: Number(fetchPoFileResponse?.data?.discount) || 0,
        totalTax: Number(fetchPoFileResponse?.data?.tax) || 0,
        totalItemsCount: Number(fetchPoFileResponse?.data?.totalQuantity) || 0,
        totalOrderValue: Number(fetchPoFileResponse?.data?.subTotal) || 0,
        grossOrderNumber: 0,
      });
      setOtherDetails({
        poNumber: fetchPoFileResponse?.data?.poNumber,
        permanentAddress:
          fetchPoFileResponse?.data?.shippingAddress?.streetLine1,
        location: fetchPoFileResponse?.data?.shippingAddress?.latitude
          ? `${parseFloat(
              fetchPoFileResponse?.data?.shippingAddress?.latitude
            )}, ${parseFloat(
              fetchPoFileResponse?.data?.shippingAddress?.longitude
            )}`
          : '',
        paymentEnable: fetchPoFileResponse?.data?.includePaymentLink ?? false,

        termCondition: fetchPoFileResponse?.data?.deliveryTerms ?? '',
        includePaymentLink:
          fetchPoFileResponse?.data?.includePaymentLink ?? false,
      });
      setOrderNotes(fetchPoFileResponse?.data?.notes as Record<string, any>);
      setShippingAddress(fetchPoFileResponse?.data?.shippingAddress);
      setRefOrderNumber(fetchPoFileResponse?.data?.refOrderNumber || '');
    }
  }, [fetchPoFileResponse]);

  useEffect(() => {
    if (fetchOrderResponse?.isSuccess && fetchOrderResponse?.data) {
      setOrderProductsInCart(() => {
        const lines: POLineData[] = [];
        fetchOrderResponse?.data?.lines?.forEach((line) => {
          lines.push({
            orderId: line?.orderId as any,
            orderLineId: line?.id,
            CFA: line?.orderLineMetaData?.cfa ?? '',
            CFAId: line?.cfaId ?? '',
            discountedLinePrice: line?.discountedLinePrice ?? '',
            linePrice: line?.linePrice ?? '',
            discountedLinePriceWithTax: line?.discountedLinePriceWithTax ?? '',
            linePriceWithTax: line?.linePriceWithTax ?? '',
            discountedUnitPrice: Number(line?.proratedUnitPrice ?? 0),
            unitPrice: Number(line?.unitPrice ?? 0),
            divisionId: line?.divisionId ?? '',
            divisionName: line?.divisionName ?? '',
            freeQuantity: 0,
            id: line?.poFileLineId ?? '',
            lineDiscount: line?.lineDiscount as any,
            modeOfOrder: '',
            productVariantId:
              (line?.productVariant?.productVariantId ||
                line?.productVariant?.id) ??
              0,
            promotionId: Number(line?.promotionIds?.[0]) ?? 0,
            promotionName: line?.promotionNames?.[0] ?? '',
            proratedLinePrice: line?.proratedLinePrice ?? '',
            proratedLinePriceWithTax: line?.proratedLinePriceWithTax ?? '',
            refOrderNumber: line?.refOrderNumber ?? '',
            schemeType: '',
            status: '',
            assetUrl: line?.productVariant?.assetUrl || '',
            assetUrls: (line?.assets as any) || [],
            creditLimit: 0,
            errorMessage: '',
            headDivisionId: line?.divisionId || '',
            headDivisionName: line?.orderLineMetaData?.headDivisonName,
            poFileId: fetchOrderResponse?.data?.poFile.id ?? '',
            promotions: [],
            taxCategory: line?.taxLines?.[0]?.taxCategory || '',
            uploadedQty: line?.uploadedQty,
            product: {
              sku: line?.productVariant?.sku || '',
              MOQ: 0,
              description: line.productVariant?.translations?.[0]?.name || '',
              name: line.productVariant?.translations?.[0]?.name || '',
              packSize: line?.productVariant?.packSize,
              productVariantId: line?.productVariant?.productVariantId,
              dtProductName: '',
              additionalUOM: line?.productVariant?.additionalUOM,
              baseUOM: line?.productVariant?.baseUOM,
            },
            quantity: line.quantity || 0,
            sequence: line.sequence ?? 0,
            facets:
              line?.productVariant?.facetValues?.map((facet) => ({
                facetName: facet?.facet?.name,
                facetValue: facet?.code,
                facetValueCode: facet?.code,
              })) || [],
          });
        });
        return lines?.sort((a, b) => a?.sequence - b?.sequence);
      });
      setSubmittedOrderSummary({
        totalFreeQuantity: 0,
        totalSKUCount: Number(fetchOrderResponse?.data?.skucount) || 0,
        grossOrderValue: Number(fetchOrderResponse?.data?.totalWithTax) || 0,
        totalDiscount: Number(fetchOrderResponse?.data?.discount) || 0,
        totalTax: Number(fetchOrderResponse?.data?.tax) || 0,
        totalItemsCount: Number(fetchOrderResponse?.data?.totalQuantity) || 0,
        totalOrderValue: Number(fetchOrderResponse?.data?.total) || 0,
        grossOrderNumber: 0,
      });
      setOrderNotes(fetchOrderResponse?.data?.notes as Record<string, any>);
      setOtherDetails({
        poNumber: fetchOrderResponse?.data?.poNumber ?? '',
        permanentAddress:
          fetchOrderResponse?.data?.shippingAddress?.streetLine1,
        location: fetchOrderResponse?.data?.shippingAddress?.latitude
          ? `${parseFloat(
              fetchOrderResponse?.data?.shippingAddress?.latitude
            )}, ${parseFloat(
              fetchOrderResponse?.data?.shippingAddress?.longitude
            )}`
          : '',
        paymentEnable: fetchOrderResponse?.data?.includePaymentLink ?? false,

        termCondition: fetchOrderResponse?.data?.deliveryTerms ?? '',
        includePaymentLink:
          fetchOrderResponse?.data?.includePaymentLink ?? false,
      });
      setShippingAddress(fetchOrderResponse?.data?.shippingAddress);
      setRefOrderNumber(fetchOrderResponse?.data?.refOrderNumber || '');
    }
  }, [fetchOrderResponse]);
  return {
    callOrderOrCartAPI,
    productsInCart:
      orderId && orderStatus === 'SubmittedByCustomer'
        ? orderProductsInCart
        : productsInCart,
    cartSummaryAPIResponse,
    orderOrCartAPIResponse:
      orderId && orderStatus === 'SubmittedByCustomer'
        ? isPoFile
          ? fetchPoFileResponse
          : fetchOrderResponse
        : cartAPIResponse,
    onDelete,
    onReplace,
    onChangeQuantity,
    editOrderResponse,
    onApplyDiscount,
    onDeleteUnmapped,
    onReplaceUnMappedProduct,
    addToCartAPIResponse,
    addToCartAPI,
    submittedOrderSummary,
    refOrderNumber,
    setIsFirstCall,
    onChangePrice,
    orderNotes,
    setOrderNotes,
    shippingAddress,
    otherDetails,
    updateDetails,
  };
};
