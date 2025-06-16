import { AllInclusiveTable, SHARED_PNGS } from '@zonofi/shared';
import React from 'react';
import { useBeatRouteDetails } from './useBeatRouteDetails';
import { BeatCustomerDetails } from '../beat-plans-interface';

interface BeatRouteDetailsProps {
  beatRouteListEachDetails: BeatCustomerDetails[];
  beatChangesList: (
    index: number,
    updatedKey: string,
    updateValue: any,
    childKey: number
  ) => void;
  AddDeleteRow: (index: number, action: string, childKey: number) => void;
  activePerodic: boolean;
}

const BeatRouteDetailsComponent: React.FC<BeatRouteDetailsProps> = ({
  beatRouteListEachDetails,
  beatChangesList,
  AddDeleteRow,
  activePerodic,
}) => {
  const { columns, getColumnData } = useBeatRouteDetails(
    beatRouteListEachDetails,
    beatChangesList,
    AddDeleteRow,
    activePerodic
  );

  return (
    <div className="beat-route-details-container">
      <span className="beat-route-details-container-header primary-font-regular">
        Weekly (12/05/2025 - 18/05/2025) - 7 Days
      </span>
      {beatRouteListEachDetails?.length < 1 ? (
        <div className="beat-route-details-container-emtpy">
          <img
            src={SHARED_PNGS?.AssignLocation}
            alt="location"
            className="beat-route-details-container-emtpy-png"
          />
          <span className="beat-route-details-container-emtpy-header primary-font-regular">
            Beat Plan
          </span>
          <span className="beat-route-details-container-emtpy-paragraph primary-font-regular">
            Select team member and scheduler their daily route
          </span>
        </div>
      ) : (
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
      )}
    </div>
  );
};

export const BeatRouteDetails = React.memo(BeatRouteDetailsComponent);
