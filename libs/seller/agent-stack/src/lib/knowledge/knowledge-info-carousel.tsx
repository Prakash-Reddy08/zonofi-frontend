import ArrowBackIos from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React, { useMemo, useState } from 'react';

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

  const onArrowPress = (action: 'back' | 'next') => {
    let current = selectedTab;
    if (action === 'next') current = (current + 1) % KNOWLEDGE_CARDS.length;
    else if (action === 'back')
      current = current === 0 ? KNOWLEDGE_CARDS.length - 1 : current - 1;
    setSelectedTab(current);
  };

  const { image, content, title } = useMemo(
    () => KNOWLEDGE_CARDS[selectedTab],
    [selectedTab]
  );

  return (
    <div className="knowledge-info">
      <div className="knowledge-info-carousel">
        <div
          className="knowledge-info-carousel-arrow"
          onClick={() => onArrowPress('back')}
        >
          {/* <ArrowBackIos sx={{ color: '#454545' }} /> */}
          <img src={SHARED_SVGS.ToggleOpen} />
        </div>
        <div className="info-placeholder knowledge-info-carousel-card">
          <img src={image} height={80} width={80} alt="" />
          <div className="info-placeholder-content">
            <div className="primary-font-semibold seller-font-size-sub-heading">
              {title}
            </div>
            <div className="primary-font-regular seller-font-size-medium desc">
              {content}
            </div>
          </div>
        </div>
        <div
          className="knowledge-info-carousel-arrow"
          onClick={() => onArrowPress('next')}
        >
          {/* <ArrowForwardIos sx={{ color: '#454545' }} /> */}
          <img src={SHARED_SVGS.ToggleClose} />
        </div>
      </div>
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
