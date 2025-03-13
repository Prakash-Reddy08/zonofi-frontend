import { SHARED_PNGS } from '@zonofi/shared';
import React from 'react';
import './upi-ids-empty-state.scss';

export const UpiIdsEmptyState: React.FC = () => {
  return (
    <div className="upi-ids-empty-state">
      <img src={SHARED_PNGS.UpiEmptyStateImage} alt="No UPI Accounts" />
      <span className="primary-font-semibold">No Upi Accounts Found</span>
    </div>
  );
};
