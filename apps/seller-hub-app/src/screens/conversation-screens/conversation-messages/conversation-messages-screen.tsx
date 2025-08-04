import { ScreenWrapper } from '../../../layout';
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';
import { SVGS } from '@zonofi/seller-hub';

export const ConversationMessagesScreen: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const conversationId = params['conversationId'] ?? '';

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Conv',
        onLeftPress: () => navigate(-1),
        rightIcons: [
          { icon: <PhoneIcon color="#FFFFFF" />, onPress: () => {} },
          { icon: SVGS.Whatsapp, onPress: () => {} },
        ],
      }}
    >
      <div>ConversationMessagesScreen {conversationId}</div>;
    </ScreenWrapper>
  );
};
