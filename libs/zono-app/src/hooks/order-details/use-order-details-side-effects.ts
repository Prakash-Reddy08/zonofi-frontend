import {
  ComOrderData,
  ComOrderDataLine,
  dispatch,
  ErrorVariants,
  extractDataFromOrder,
  showToast,
  SuccessOrderModalType,
  updateSuccesOrderModal,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { BackHandler } from 'react-native';
import { Strings } from '../../locales';

interface OrderDetailsSideEffectsParams {
  data: ComOrderData;
  editOrderResponse: any;
  remapOrderResponse: any;
  replaceOrderLineResponse: any;
  approveOrderResponse: any;
  approvePoResponse: any;
  checkoutResponse: any;
  orderDetailsSummary: ComOrderData;
  editLines: ComOrderDataLine[];
  isCreateOrderFlow: boolean;
  isSubmitOrder: boolean;
  isPOFile: boolean;
  setEditLines: React.Dispatch<React.SetStateAction<ComOrderDataLine[]>>;
  setOrderDetailsSummary: React.Dispatch<React.SetStateAction<ComOrderData>>;
  getOrder: () => void;
  onGoBack: () => void;
}

export const useOrderDetailsSideEffects = ({
  data,
  editOrderResponse,
  remapOrderResponse,
  replaceOrderLineResponse,
  approveOrderResponse,
  approvePoResponse,
  checkoutResponse,
  setEditLines,
  setOrderDetailsSummary,
  orderDetailsSummary,
  editLines,
  isCreateOrderFlow,
  isSubmitOrder,
  isPOFile,
  getOrder,
  onGoBack,
}: OrderDetailsSideEffectsParams) => {
  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onGoBack();
        return true;
      },
    );
    return () => backHandler.remove();
  }, []);

  React.useEffect(() => {
    if (data?.lines?.length) {
      setEditLines(data.lines);
      setOrderDetailsSummary(data);
    }
  }, [data]);

  React.useEffect(() => {
    getOrder();
  }, []);

  React.useEffect(() => {
    if (remapOrderResponse.isSuccess && !remapOrderResponse.isLoading)
      getOrder();
  }, [remapOrderResponse]);

  React.useEffect(() => {
    if (editOrderResponse.isSuccess && !editOrderResponse.data?.errors.length) {
      getOrder();
      setOrderDetailsSummary({
        ...orderDetailsSummary,
        total: Number(editOrderResponse?.data?.order?.total || '0'),
        totalWithTax: Number(
          editOrderResponse?.data?.order?.totalWithTax || '0',
        ),
        tax: editOrderResponse?.data?.order?.taxAmount,
        discount: editOrderResponse?.data?.order?.discount,
        skuCount: editOrderResponse?.data?.order?.skucount?.toString() || '0',
      });

      const formattedEditResponse = extractDataFromOrder(
        editOrderResponse?.data?.order,
      );

      const updatedLine = formattedEditResponse?.lines?.[0];

      const foundUpdatedLineIndex = editLines.findIndex(
        (line) => line.productVariantId === updatedLine?.productVariantId,
      );
      if (updatedLine && editOrderResponse?.data?.order?.lines?.length >= 1) {
        if (foundUpdatedLineIndex > -1) {
          // case update: existing line

          const updatedEditLines = [...editLines];
          updatedEditLines[foundUpdatedLineIndex] = {
            ...updatedLine,
            moq: updatedEditLines[foundUpdatedLineIndex].moq,
          };
          setEditLines(updatedEditLines);
        } else {
          //case add: new line
          setEditLines((prev) => [...prev, updatedLine]);
        }
      }
    }

    if (
      editOrderResponse.isError ||
      (editOrderResponse.isSuccess && editOrderResponse.data?.errors.length)
    ) {
      const defaultErrorMessage = Strings.SOMETHING_WENT_WRONG;
      const errorMessage = editOrderResponse.isError
        ? // @ts-ignore
          typeof editOrderResponse.error?.data?.message?.message === 'string'
          ? // @ts-ignore
            editOrderResponse.error?.data?.message?.message
          : defaultErrorMessage
        : editOrderResponse.data.message || defaultErrorMessage;
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: errorMessage,
          canDisplay: true,
          responseStatus: '',
        }),
      );
    }
  }, [editOrderResponse]);

  React.useEffect(() => {
    if (
      replaceOrderLineResponse.isSuccess &&
      !replaceOrderLineResponse.data?.errors.length
    ) {
      setOrderDetailsSummary({
        ...orderDetailsSummary,
        total: Number(replaceOrderLineResponse?.data?.order?.total || '0'),
        totalWithTax: Number(
          replaceOrderLineResponse?.data?.order?.totalWithTax || '0',
        ),
        tax: replaceOrderLineResponse?.data?.order?.taxAmount,
        discount: replaceOrderLineResponse?.data?.order?.discount,
        skuCount:
          replaceOrderLineResponse?.data?.order?.skucount?.toString() || '0',
      });

      const formattedEditResponse = extractDataFromOrder(
        replaceOrderLineResponse?.data?.order,
      );

      const updatedLine = formattedEditResponse?.lines?.[0];

      const foundUpdatedLineIndex = editLines.findIndex(
        (line) => line.productVariantId === updatedLine?.productVariantId,
      );
      if (
        updatedLine &&
        replaceOrderLineResponse?.data?.order?.lines?.length >= 1
      ) {
        if (foundUpdatedLineIndex > -1) {
          // case update: existing line

          const updatedEditLines = [...editLines];
          updatedEditLines[foundUpdatedLineIndex] = {
            ...updatedLine,
            moq: updatedEditLines[foundUpdatedLineIndex].moq,
          };
          setEditLines(updatedEditLines);
        } else {
          //case add: new line
          setEditLines((prev) => [...prev, updatedLine]);
        }
      }
    }

    if (
      replaceOrderLineResponse.isError ||
      (replaceOrderLineResponse.isSuccess &&
        replaceOrderLineResponse.data?.errors.length)
    ) {
      const defaultErrorMessage = Strings.SOMETHING_WENT_WRONG;
      const errorMessage = replaceOrderLineResponse.isError
        ? // @ts-ignore
          typeof replaceOrderLineResponse.error?.data?.message?.message ===
          'string'
          ? // @ts-ignore
            replaceOrderLineResponse.error?.data?.message?.message
          : defaultErrorMessage
        : replaceOrderLineResponse.data.message || defaultErrorMessage;
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: errorMessage,
          canDisplay: true,
          responseStatus: '',
        }),
      );
    }
  }, [replaceOrderLineResponse]);

  React.useEffect(() => {
    if (
      approveOrderResponse.isSuccess ||
      approvePoResponse.isSuccess ||
      checkoutResponse.isSuccess
    ) {
      dispatch(
        updateSuccesOrderModal({
          isOpen: true,
          isOnlyNavigateToThreads: isCreateOrderFlow,
          type: isSubmitOrder
            ? SuccessOrderModalType.SUBMITTED
            : SuccessOrderModalType.APPROVED,
          data: isSubmitOrder
            ? {
                orderNo: checkoutResponse.data?.orders?.[0].refOrderNumber,
                skuCount: checkoutResponse.data?.orders?.[0].orderLine?.length,
              }
            : isPOFile
              ? {
                  skuCount: approvePoResponse.data?.[0]?.lines?.length,
                  orderNo:
                    approvePoResponse.data?.[0]?.orderMetaData?.refOrderNumber,
                }
              : {
                  skuCount: approveOrderResponse.data?.[0]?.lines?.length,
                  orderNo:
                    approveOrderResponse.data?.[0]?.orderMetaData
                      ?.refOrderNumber,
                },
        }),
      );
    } else if (
      approveOrderResponse.isError ||
      approvePoResponse.isError ||
      checkoutResponse.isError
    ) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: `Order Failed to ${
            isSubmitOrder ? 'Submitted' : 'Approved'
          } please try again`,
          canDisplay: true,
          responseStatus: '',
        }),
      );
    }
  }, [isPOFile, checkoutResponse, approvePoResponse, approveOrderResponse]);
};
