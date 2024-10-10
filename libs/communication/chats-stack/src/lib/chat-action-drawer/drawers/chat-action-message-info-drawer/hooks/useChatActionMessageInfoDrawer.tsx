import { useState } from 'react';
import { dispatch, updateChatActionDrawer } from '@zonofi/seller-rtk-store';
import { ChatActionType } from '@zonofi/common';

export const useChatActionMessageInfoDrawer = () => {
  const [selectedMsgState, setSelectedMsgState] = useState('');

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.DETAILS,
      })
    );
  };

  return { selectedMsgState, setSelectedMsgState, onCloseActionDrawer };
};
