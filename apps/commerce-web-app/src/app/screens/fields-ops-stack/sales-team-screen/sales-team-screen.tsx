import React from 'react';
import './sales-team-screen.scss';
import { FieldsOpsHeader } from '../fields-ops-header/fields-ops-header';
import { globalStyles } from '@zonofi/shared';

export const SalesTeamScreen: React.FC = () => {
  return (
    <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
      <FieldsOpsHeader />
      <div className="sales-team-screen">
        <div>sales team screen</div>
      </div>
    </div>
  );
};
