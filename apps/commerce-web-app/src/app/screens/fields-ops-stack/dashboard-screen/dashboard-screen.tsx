import React from 'react';
import { FieldsOpsHeader } from '../fields-ops-header/fields-ops-header';
import './dashboard-screen.scss';
import { globalStyles } from '@zonofi/shared';

export const DashboardScreen: React.FC = () => {
  return (
    <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
      <FieldsOpsHeader />
      <div className="field-ops-dashboard-screen">
        <div>dashboard screen</div>
      </div>
    </div>
  );
};
