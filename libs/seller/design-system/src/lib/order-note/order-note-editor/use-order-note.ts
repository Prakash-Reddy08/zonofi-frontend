import {
  CreateOrderNoteRequest,
  useAppSelector,
  useCreateOrderNoteMutation,
  useLazyGetOrderNoteQuery,
  getWorkspaceId,
  JsonSchema,
  useEditOrderMutation,
  UpdateOrderRequest,
  OrderDataLine,
  UpdatedLine,
  OtherAdditionState,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { triggerToastMessage } from './toast-utils';

interface useOrderNoteProps {
  otherAdditionalState?: OtherAdditionState;
}

export const useOrderNote = () => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [orderNoteFromEditor, setOrderNoteFromEditor] = useState<JsonSchema>({
    type: 'object',
    properties: {},
    required: [],
  } as JsonSchema);

  const [schemaUpdateStatus, setSchemaUpdateStatus] = useState<boolean>(false);

  const [getOrderNoteData, orderNoteRes] = useLazyGetOrderNoteQuery();
  const [updateOrderNoteData, updateOrderNoteRes] =
    useCreateOrderNoteMutation();
  const [udpateOrderNoteValues, updateOrderNoteValuesRes] =
    useEditOrderMutation();

  const getOrderNoteApi = () => {
    getOrderNoteData({ sellerWorkspaceId });
  };

  const updateOrderNoteValues = (
    customerId: string,
    notes: Record<string, any>,
    lines: UpdatedLine[] = [] as UpdatedLine[],
    otherAdditionalState?: OtherAdditionState
  ) => {
    const payload = {
      body: {
        ...(lines && lines?.length > 0 && { orderId: lines[0]?.orderId }),
        customerId: customerId,
        sellerWorkspaceId,
        lines,
        notes: notes,
        deliveryTerms: otherAdditionalState?.termCondition,
        includePaymentLink: otherAdditionalState?.includePaymentLink,
        poNumber: otherAdditionalState?.poNumber,
        shippingAddress: {
          streetLine1: otherAdditionalState?.permanentAddress,
          ...(otherAdditionalState?.location
            ? {
                latitude: parseFloat(
                  otherAdditionalState.location.split(',')[0]
                ),
                longitude: parseFloat(
                  otherAdditionalState.location.split(',')[1]
                ),
              }
            : {}),
        },
      } as UpdateOrderRequest['body'],
      workspaceId: sellerWorkspaceId,
    } as UpdateOrderRequest;
    udpateOrderNoteValues(payload);
  };

  const updateOrderNote = () => {
    const payload: CreateOrderNoteRequest = {
      sellerWorkspaceId,
      params: {
        sellerWorkspaceId,
      },
      body: orderNoteFromEditor,
    };
    updateOrderNoteData(payload)
      ?.unwrap()
      ?.then((res) => {
        setSchemaUpdateStatus(true);
        getOrderNoteApi();
        setTimeout(() => setSchemaUpdateStatus(false), 2500);
      })
      ?.catch((err) => {
        setSchemaUpdateStatus(true);
        console.error('error in updating order note', err);
        setTimeout(() => setSchemaUpdateStatus(false), 2500);
      });
  };

  useEffect(() => {
    getOrderNoteApi();
  }, [updateOrderNoteRes]);

  useEffect(() => {
    if (orderNoteRes?.isSuccess && orderNoteRes?.data) {
      setOrderNoteFromEditor(orderNoteRes?.data?.orderNoteSchema);
    }
  }, [orderNoteRes]);

  useEffect(() => {
    if (updateOrderNoteValuesRes?.isError) {
      triggerToastMessage({
        message: (updateOrderNoteValuesRes?.error as any)?.data?.message
          ?.message,
        type: 'error',
      });
    } else if (updateOrderNoteValuesRes?.isSuccess) {
      triggerToastMessage({
        message: 'Order Details updated successfully',
        type: 'success',
      });
    }
  }, [updateOrderNoteValuesRes]);
  return {
    updateOrderNote,
    orderNoteFromEditor,
    setOrderNoteFromEditor,
    updateOrderNoteRes,
    schemaUpdateStatus,
    updateOrderNoteValues,
    updateOrderNoteValuesRes,
  };
};
