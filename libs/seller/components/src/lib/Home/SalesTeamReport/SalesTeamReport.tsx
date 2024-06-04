import React from 'react';
import './SalesTeamReport.scss';
import { ReceivedOrdersChart } from './charts/received-orders';

export const SalesTeamReport: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  return (
    <div className="sales-team-report-root">
      <ReceivedOrdersChart startDate={startDate} endDate={endDate} />
      <div></div>
      <div></div>
    </div>
  );
};
