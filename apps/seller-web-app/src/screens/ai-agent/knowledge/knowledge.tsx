import React from 'react';
import { ChatPreview } from '../chat-preview/chat-preview';
import { KnowledgeInfoCarousel } from './knowledge-info-carousel';

export const Knowledge: React.FC = () => {
  return (
    <div className="agent-section-view">
      <div className="container left-panel">
        <KnowledgeInfoCarousel />
      </div>
      <ChatPreview />
    </div>
  );
};
