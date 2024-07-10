import React from 'react';
import './SalesTeamReport.scss';
import { ReceivedOrdersChart } from './charts/received-orders';
import { SalesLeaderboard } from './charts/sales-leaderboard';
import { ZoaiReport } from './charts/zoai-report';

export const SalesTeamReport: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  return (
    <div className="sales-team-report-root">
      <SalesLeaderboard startDate={startDate} endDate={endDate} />
      <ReceivedOrdersChart startDate={startDate} endDate={endDate} />
      <ZoaiReport />
    </div>
  );
};
