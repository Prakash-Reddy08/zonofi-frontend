import { ReplyData } from '../../../common/interface';
import { useCallback, useState } from 'react';

export const useMessageState = () => {
  const [msgText, setMsgText] = useState<string>('');
  const [replyData, setReplyData] = useState<ReplyData | null>(null);

  const clearMessage = useCallback(() => {
    setMsgText('');
    setReplyData(null);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        return msgText.trim();
      }
      return null;
    },
    [msgText]
  );

  return {
    msgText,
    setMsgText,
    replyData,
    setReplyData,
    clearMessage,
    handleKeyDown,
  };
};
