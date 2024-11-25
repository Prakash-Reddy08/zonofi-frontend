import React from 'react';
import { RecentOrdersReport } from './tables/RecentOrdersReport';
import { RecentInvoicesReport } from './tables/RecentInvoicesReport';
import { RecentPaymentsReport } from './tables/RecentPaymentsReport';
import { SelectedReportDate } from '@zonofi/shared';
interface latestActivityReport {
  selectedDate: SelectedReportDate;
}

export const LatestActivityReport: React.FC<latestActivityReport> = ({
  selectedDate,
}) => {
  return (
    <div style={{ display: 'flex', gap: 20, flexDirection: 'column' }}>
      <div style={{ display: 'flex', gap: 20 }}>
        <RecentOrdersReport selectedDate={selectedDate} />
        <RecentInvoicesReport selectedDate={selectedDate} />
      </div>
      <RecentPaymentsReport selectedDate={selectedDate} />
    </div>
  );
};
