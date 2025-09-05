import {
  CreateOrderNoteRequest,
  useAppSelector,
  useCreateOrderNoteMutation,
  useLazyGetOrderNoteQuery,
  getWorkspaceId,
  JsonSchema,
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

  const getOrderNoteApi = () => {
    getOrderNoteData({ sellerWorkspaceId });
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
        getOrderNoteData({ sellerWorkspaceId });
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
  }, []);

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
  };
};
