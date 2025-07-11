import React from 'react';
import { FieldsOpsHeader } from '../fields-ops-header/fields-ops-header';
import './dashboard-screen.scss';
import { WeeklySalesTrends } from './components/field-ops-dashboard/weekly-sales-trends';
import { MonthlySalesTrends } from './components/field-ops-dashboard/monthly-sales-trends';
export const DashboardScreen: React.FC = () => {
  return (
    <div className="field-ops-dashboard-wrapper">
      <FieldsOpsHeader />
      <div className="field-ops-dashboard-screen">
        <WeeklySalesTrends />
        <MonthlySalesTrends />
      </div>
    </div>
  );
};
