import React from 'react';
import { getCartModalState, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChatActionCreateOrder } from '../chat-action-create-order/chat-action-create-order';

export const NewOrderCart: React.FC = () => {
  const showModal = useAppSelector(getCartModalState);

  return showModal && <ChatActionCreateOrder />;
};
