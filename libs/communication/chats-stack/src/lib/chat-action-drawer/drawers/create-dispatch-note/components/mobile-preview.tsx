import React from 'react';
import { ChatMobileLayout } from '../../../../chat-mobile-layout/chat-mobile-layout';
import { TemplatePreviewBubble } from '../../create-campaigns/template-preview-bubble';
import GetString from './getString';

const MobilePreview = () => {
  return (
    <div className="dispatch-note-mobile-preview">
      {GetString({
        text: 'Buyer Message preview',
        fontSize: '16px',
        marginBottom: '0px',
        marginTop: '0px',
      })}
        <ChatMobileLayout>hghghg</ChatMobileLayout>
    </div>
  );
};

export default MobilePreview;
