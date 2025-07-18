import React from 'react';
import { WelcomeHighlight } from './interface';
import { ZoButton } from '@zonofi/zo-components';
import { CardStatusChip } from './card-status-chip/card-status-chip';
import { JTBDStatus } from '@zonofi/seller-rtk-store';

export const WelcomeHighlightCard = ({ item }: { item: WelcomeHighlight }) => {
  const renderBtnText = (status: JTBDStatus) => {
    switch (status) {
      case 'completed':
        return 'View';
      case 'not-started':
        return 'Start Tour';
      case 'in-progress':
        return 'Resume';
      default:
        return '';
    }
  };

  return (
    <div
      className="welcome-highlight-card"
      style={{
        ...(item?.pending ? { filter: 'grayScale(1)' } : {}),
      }}
    >
      <div className={`card-image ${item.imageClass}`}>
        <img src={item.imageUrl} alt="" />
        <CardStatusChip status={item?.status} />
      </div>
      <div className="card-body">
        <div className="card-body-text">
          <span className="body-heading primary-font-semibold">
            {item.heading}
          </span>
          <span className="body-description">{item.description}</span>
        </div>
        <ZoButton
          className="card-body-button"
          label={renderBtnText(item?.status)}
          onClick={item.onBtnClick}
        />
      </div>
    </div>
  );
};
