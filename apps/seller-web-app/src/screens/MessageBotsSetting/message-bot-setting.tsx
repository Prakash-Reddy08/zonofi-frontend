import React, { useMemo } from 'react';
import './message-bot-setting.scss';
import {
  MessageBotsDefaultSetting,
  MessageBotsWelcomeSetting,
} from '@zonofi/seller-components';
import { useSearchParams } from 'react-router-dom';

export const MessageBotsSetting: React.FC = () => {
  const [params] = useSearchParams();
  const IsWelcomeBot = params.get('intent');

  const isWelcomeBot = useMemo(() => {
    return IsWelcomeBot === 'welcome';
  }, [IsWelcomeBot]);

  if (isWelcomeBot) {
    return <MessageBotsWelcomeSetting />;
  }

  return <MessageBotsDefaultSetting />;
};
