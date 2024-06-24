import React from 'react';
import { RecentOrdersReport } from './tables/RecentOrdersReport';
import { RecentInvoicesReport } from './tables/RecentInvoicesReport';
import { RecentPaymentsReport } from './tables/RecentPaymentsReport';

export const LatestActivityReport: React.FC = () => {
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <RecentOrdersReport />
      <RecentInvoicesReport />
      <RecentPaymentsReport />
    </div>
  );
};
