import React from 'react';
import { FieldsOpsHeader } from '../fields-ops-header/fields-ops-header';
import './dashboard-screen.scss';
import { globalStyles } from '@zonofi/shared';
import { WeeklySalesTrends } from './components/field-ops-dashboard/weekly-sales-trends';

export const DashboardScreen: React.FC = () => {
  return (
    <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
      <FieldsOpsHeader />
      <div className="field-ops-dashboard-screen">
        <WeeklySalesTrends />
      </div>
    </div>
  );
};
