import React from 'react';
import './ledger-screen.scss';
import { LedgerHeader } from '@zonofi/zono-money-whatsapp-stack';

export const LedgerScreen: React.FC = () => {
  return (
    <div className="ledger-screen">
      <div className="ledger-screen-header-category-container">
        <LedgerHeader />
      </div>
    </div>
  );
};
