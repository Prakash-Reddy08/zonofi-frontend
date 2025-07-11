import React, { useMemo } from 'react';
import './message-bot-setting.scss';
import {
  MessageBotsDefaultSetting,
  MessageBotsWelcomeSetting,
} from '@zonofi/seller-components';
import { useSearchParams } from 'react-router-dom';

export const MessageBotsSetting: React.FC = () => {
  const [params] = useSearchParams();
  const botId = params.get('id');

  const isWelcomeBot = useMemo(() => {
    return botId === 'welcome';
  }, [botId]);

  if (isWelcomeBot) {
    return <MessageBotsWelcomeSetting />;
  }

  return <MessageBotsDefaultSetting />;
};
