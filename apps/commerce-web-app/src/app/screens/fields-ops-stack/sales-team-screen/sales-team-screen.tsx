import React from 'react';
import './sales-team-screen.scss';
import { FieldsOpsHeader } from '../fields-ops-header/fields-ops-header';
import { globalStyles } from '@zonofi/shared';
import { CommerceSalesTeamStack } from '@zonofi/sales-team-stack';

export const SalesTeamScreen: React.FC = () => {
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        flex: 1,
        overflow: 'hidden',
      }}
    >
      <FieldsOpsHeader />
      <div className="sales-team-screen">
        <CommerceSalesTeamStack />
      </div>
    </div>
  );
};
