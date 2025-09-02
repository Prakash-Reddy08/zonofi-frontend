import { getSellerWorkspaceId } from '@zonofi/zono-money-store';
import {
  CreateOrderNoteRequest,
  OrderNoteProperties,
  useAppSelector,
  useCreateOrderNoteMutation,
  useLazyGetOrderNoteQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const useOrderNote = () => {
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const [orderNoteData, setOrderNoteData] = useState<OrderNoteProperties>(
    {} as OrderNoteProperties
  );

  const [getOrderNoteData, getOrderNoteDataResp] = useLazyGetOrderNoteQuery();
  const [updateOrderNoteData, updateOrderNoteDataResp] =
    useCreateOrderNoteMutation();

  const updateOrderNote = () => {
    const payload: CreateOrderNoteRequest = {
      sellerWorkspaceId,
      params: {
        sellerWorpspaceId: sellerWorkspaceId,
      },
      body: {
        ...orderNoteData,
      } as OrderNoteProperties,
    };
    updateOrderNoteData(payload);
  };

  useEffect(() => {
    getOrderNoteData({
      sellerWorkspaceId,
    });
    console.log('orderNoteData', orderNoteData);
  }, []);

  useEffect(() => {
    if (getOrderNoteDataResp?.isSuccess && getOrderNoteDataResp?.data) {
      setOrderNoteData(getOrderNoteDataResp.data);
    }
  }, [getOrderNoteDataResp]);

  return { orderNoteData, updateOrderNote, setOrderNoteData };
};
