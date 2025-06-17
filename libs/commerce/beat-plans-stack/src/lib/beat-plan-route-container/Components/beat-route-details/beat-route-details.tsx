import { AllInclusiveTable, SHARED_PNGS } from '@zonofi/shared';
import React from 'react';
import { useBeatRouteDetails } from './useBeatRouteDetails';
import { BeatCustomerDetails } from '../beat-plans-interface';
import { height } from '@mui/system';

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
  miscellaneousList: BeatCustomerDetails[];
}

const BeatRouteDetailsComponent: React.FC<BeatRouteDetailsProps> = ({
  beatRouteListEachDetails,
  beatChangesList,
  AddDeleteRow,
  activePerodic,
  miscellaneousList,
}) => {
  const { columns, getColumnData } = useBeatRouteDetails(
    beatRouteListEachDetails,
    beatChangesList,
    AddDeleteRow,
    activePerodic,
    miscellaneousList
  );
  console.log(miscellaneousList, 'miscellaneousList');
  return (
    <div className="beat-route-details-container">
      <span className="beat-route-details-container-header primary-font-regular">
        {activePerodic
          ? 'Weekly (12/05/2025 - 18/05/2025) - 7 Days'
          : 'Add Rotes'}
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
          data={getColumnData(beatRouteListEachDetails) || []}
          overrideCellWidth={true}
          headerPaddingLeft={28}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
          tableContainerStyles={{
            height: 'auto',
          }}
          wrapperClassName={
            'fixActionColumn product-data-table tour-campaign-data-table'
          }
        />
      )}
      {miscellaneousList?.length > 0 && (
        <div className="beat-miscellaneous-container">
          <span className="beat-miscellaneous-container-header primary-font-semibold">
            Miscalleneous
          </span>
          <AllInclusiveTable
            columns={columns}
            data={getColumnData(miscellaneousList) || []}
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
      )}
      {}
    </div>
  );
};

export const BeatRouteDetails = React.memo(BeatRouteDetailsComponent);
