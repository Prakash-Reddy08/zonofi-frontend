import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import './empty-view-message.scss';
interface EmptyViewMessageProps {
  onClick?: () => void;
  type?: 'weekly' | 'monthly';
}
export const EmptyViewMessage: React.FC<EmptyViewMessageProps> = ({
  onClick,
  type,
}) => {
  return (
    <div className="empty-view-container">
      <div className="empty-view-container-message primary-font-semibold">
        This is a sample visualization of your {type} sales trend.
        <br />
        Start now to plan and optimize your sales team's strategy.
      </div>
      <ZoButton
        size="medium"
        variant="primary"
        startIcon={<img src={SHARED_SVGS.AddCircleWhite} />}
        label="Create Plan"
        onClick={onClick}
        style={{ width: 'max-content' }}
      />
    </div>
  );
};
