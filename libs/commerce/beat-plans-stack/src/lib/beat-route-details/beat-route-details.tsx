import {
  AllInclusiveTable,
  SHARED_PNGS,
  SelectedDateRange,
} from '@zonofi/shared';
import React from 'react';
import { useBeatRouteDetails } from './hooks/useBeatRouteDetails';
import { BeatCustomerDetails } from '@zonofi/seller-rtk-store';

interface BeatRouteDetailsProps {
  beatListEachDetails: BeatCustomerDetails[];
  beatChangesList: (
    index: number,
    updatedKey: string,
    updateValue: any,
    childKey: number
  ) => void;
  AddDeleteRow: (index: number, action: string, childKey: number) => void;
  activePerodic: boolean;
  miscellaneousList: BeatCustomerDetails[];
  selectedDate: SelectedDateRange;
}

const BeatRouteDetailsComponent: React.FC<BeatRouteDetailsProps> = ({
  beatListEachDetails,
  beatChangesList,
  AddDeleteRow,
  activePerodic,
  miscellaneousList,
  selectedDate,
}) => {
  const { columns, getColumnData, isRoute } = useBeatRouteDetails(
    beatListEachDetails,
    beatChangesList,
    AddDeleteRow,
    activePerodic,
    miscellaneousList
  );

  return (
    <div className="beat-route-details-container">
      <span className="beat-route-details-container-header primary-font-regular">
        {activePerodic
          ? selectedDate?.label
          : `Add ${isRoute ? 'Route' : 'Customer'}`}
        {/* {'Weekly (12/05/2025 - 18/05/2025) - 7 Days'} */}
      </span>
      {beatListEachDetails?.length < 1 ? (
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
          data={getColumnData(beatListEachDetails) || []}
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
            'fixActionColumn product-data-table beat-plan-table'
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
