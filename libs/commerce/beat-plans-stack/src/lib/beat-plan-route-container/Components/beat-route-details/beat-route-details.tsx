import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';
import { useBeatRouteDetails } from './useBeatRouteDetails';

export const BeatRouteDetails: React.FC = () => {
  const { columns, getColumnData } = useBeatRouteDetails();

  return (
    <div className="beat-route-details-container">
      <span className="beat-route-details-container-header primary-font-regular">
        Weekly (12/05/2025 - 18/05/2025) - 7 Days
      </span>
      <AllInclusiveTable
        columns={columns}
        data={getColumnData() || []}
        overrideCellWidth={true}
        headerPaddingLeft={28}
        customStyles={{
          borderTop: '1px solid #EEEFF2',
          borderBottom: '1px solid #EEEFF2',
        }}
        wrapperClassName={
          'fixActionColumn product-data-table tour-campaign-data-table'
        }
      />
    </div>
  );
};
