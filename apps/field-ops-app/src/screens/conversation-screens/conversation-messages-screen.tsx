import { ScreenWrapper } from '../layout';
import React from 'react';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';
import {
  ConversationMessageScreenContent,
  NetworkStatus,
  onClickBackToWhatsapp,
  SVGS,
} from '@zonofi/seller-hub';
import {
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const ConversationMessagesScreen: React.FC = () => {
  const currentConversation = useAppSelector(getCurrentConversation);
  const phoneNumber = currentConversation?.customerPhone?.slice(1);
  return (
    <ScreenWrapper
      headerProps={{
        title: currentConversation?.customerName ?? '-',
        rightIcons: phoneNumber
          ? [
              {
                icon: <NetworkStatus />,
                allowCustomStyle: true,
              },
              {
                icon: <PhoneIcon color="#FFFFFF" />,
                onPress: () => (window.location.href = `tel:${phoneNumber}`),
              },
              {
                icon: SVGS.Whatsapp,
                onPress: () =>
                  onClickBackToWhatsapp({ whatsappPhoneNo: phoneNumber }),
              },
            ]
          : [],
      }}
      disableScroll
    >
      <ConversationMessageScreenContent />
    </ScreenWrapper>
  );
};
