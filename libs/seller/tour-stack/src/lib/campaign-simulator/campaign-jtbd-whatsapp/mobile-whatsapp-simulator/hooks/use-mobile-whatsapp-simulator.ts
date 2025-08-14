import { usePublishMessage } from '@zonofi/chats-common';
import {
  CustomerSearchResponse,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useMemo, useState } from 'react';

export const useMobileWhatsappSimulator = () => {
  const [msgText, setMsgText] = useState<string>('');
  const [customer, setCustomer] = useState<CustomerSearchResponse | null>(null);
  const workspace = useAppSelector(getWorkspace);
  const { publishWhatsappMessage } = usePublishMessage();

  const textLines = useMemo(() => {
    if (!msgText) return false;
    return msgText.includes('\n') || msgText.length > 35;
  }, [msgText]);

  const chatInputBorderRadius = useMemo(
    () => (textLines ? '12px' : '50px'),
    [textLines]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      if (e.shiftKey) {
        return;
      } else {
        e.preventDefault();
        if (!isEmpty(msgText.trim())) {
          sendWhatsappMessage();
        }
      }
    }
  };

  const sendWhatsappMessage = () => {
    if (!isEmpty(msgText.trim())) {
      publishWhatsappMessage({
        name: customer?.name || '',
        customerPhone: customer?.telephone?.slice(1) || '',
        text: msgText.trim(),
      });
      setMsgText('');
    }
  };

  return {
    chatInputBorderRadius,
    customer,
    firmName: workspace?.spaceName || '',
    handleKeyDown,
    msgText,
    publishWhatsappMessage,
    sendWhatsappMessage,
    setCustomer,
    setMsgText,
  };
};
