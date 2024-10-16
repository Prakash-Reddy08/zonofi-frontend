import { useEffect, useState } from 'react';
import {
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatActionType } from '@zonofi/common';

export const useChatActionMessageInfoDrawer = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [selectedMsgState, setSelectedMsgState] = useState({
    id: '',
    title: '',
  });

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.DETAILS,
      })
    );
  };

  const onBack = () => {
    setSelectedMsgState({
      id: '',
      title: '',
    });
  };

  useEffect(() => {
    setSelectedMsgState({
      id: '',
      title: '',
    });
  }, [actionDrawer?.msgEnvolope]);

  return { selectedMsgState, setSelectedMsgState, onCloseActionDrawer, onBack };
};
