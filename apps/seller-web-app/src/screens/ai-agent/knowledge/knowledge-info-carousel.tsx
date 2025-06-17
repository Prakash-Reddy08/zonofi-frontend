import { SHARED_PNGS } from '@zonofi/shared';
import React, { useState } from 'react';

const KNOWLEDGE_CARDS = [
  {
    image: SHARED_PNGS.AgentKnowledge1,
    title: 'ZÖAI Agent',
    content:
      'ZÖAI is your AI-powered assistant trained on your product catalogs, order policies, schemes, and service workflows. It automatically responds to customer messages on WhatsApp, email, or chat — answering queries about orders, invoices, payments, returns, delivery status, and more.',
  },
  {
    image: SHARED_PNGS.AgentKnowledge2,
    title: 'Document Copilot',
    content:
      'Tag your files (e.g., “Brochure,” “Invoice Sample,” “Return Policy”) and map them to product categories or transaction types. A well-tagged knowledge base ensures that ZÖAI and Help Center respond with the right document at the right time.',
  },
  {
    image: SHARED_PNGS.AgentKnowledge3,
    title: 'Help Centre',
    content:
      'Your uploaded documents — like price lists, return policies, and scheme brochures — become part of a buyer-facing Help Center. Buyers can access these anytime from chat, enabling self-service and reducing back-and-forth.',
  },
];

export const KnowledgeInfoCarousel: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <div className="knowledge-info">
      <div className="knowledge-info-carousel"></div>
      <div className="knowledge-info-dots">
        {KNOWLEDGE_CARDS.map((_, idx) => (
          <div
            key={idx}
            className={`dot ${selectedTab === idx && 'dot-active'}`}
          />
        ))}
      </div>
    </div>
  );
};
