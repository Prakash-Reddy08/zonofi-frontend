import {
  CreateOrderNoteRequest,
  useAppSelector,
  useCreateOrderNoteMutation,
  useLazyGetOrderNoteQuery,
  getWorkspaceId,
  JsonSchema,
  useUpdateActiveOrderItemMutation,
  POLines,
  Line,
  AddItemToActiveOrderRequest,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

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
  const [udpateActiveOrderNoteValues, updateActiveOrderNoteValuesRes] =
    useUpdateActiveOrderItemMutation();

  const getOrderNoteApi = () => {
    getOrderNoteData({ sellerWorkspaceId });
  };

  const updateOrderNoteValues = (
    lines: POLines[],
    customerId: string,
    notes: Record<string, any>
  ) => {
    const line = lines?.map((line) => ({
      productVariantId: line?.productVariantId,
      quantity: line?.quantity,
    })) as Line[];
    const payload = {
      body: {
        customerId: customerId,
        sellerWorkspaceId,
        source: 'manual',
        lines: line,
        notes: notes,
      } as AddItemToActiveOrderRequest,
      sellerWorkspaceId,
    };
    udpateActiveOrderNoteValues(payload);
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

  return {
    updateOrderNote,
    orderNoteFromEditor,
    setOrderNoteFromEditor,
    updateOrderNoteRes,
    schemaUpdateStatus,
    updateOrderNoteValues,
  };
};
