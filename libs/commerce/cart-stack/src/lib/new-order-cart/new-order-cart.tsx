import { ChatActionCreateOrder } from '@zonofi/communication-chats-stack';
import { getCartModalState, useAppSelector } from '@zonofi/seller-rtk-store';
import React from 'react';

export const NewOrderCart: React.FC = () => {
  const showModal = useAppSelector(getCartModalState);

  return showModal && <ChatActionCreateOrder />;
};
