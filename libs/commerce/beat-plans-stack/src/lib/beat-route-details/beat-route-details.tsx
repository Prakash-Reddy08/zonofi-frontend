import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_PNGS,
  SHARED_SVGS,
  SelectedDateRange,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import { useBeatRouteDetails } from './hooks/useBeatRouteDetails';
import {
  BeatCustomerDetails,
  BeatPlanFrequency,
  BeatPlanList,
  CustomerData,
  FolderItem,
} from '@zonofi/seller-rtk-store';
import './beat-route-details.scss';
import { getRange } from '@zonofi/common';
import { GetString } from '@zonofi/zo-components';
import { Button } from '@mui/material';

interface BeatRouteDetailsProps {
  beatPlanList: BeatPlanList;
  beatChangesList: (
    index: number,
    updatedKey: string,
    updateValue: any,
    childKey: number
  ) => void;
  beatMiscellaneousChangesList: (
    index: number,
    updatedKey: string,
    updateValue: any,
    childKey: number
  ) => void;
  AddDeleteRow: (index: number, action: string, childKey: number) => void;
  AddDeleteRowMiscellaneous: (
    index: number,
    action: string,
    childKey: number,
    deleteRow?: boolean
  ) => void;
  folders: FolderItem[];
  activePerodic: boolean;
  selectedDate: {
    startDate: any;
    endDate: any;
  };
  onBeatChange: (key: string, value: any) => void;
  onAddmiscellaneousItem: () => void;
  beatPlanType: string;
  isMiscellaneousAllowed: boolean;
  frequency: BeatPlanFrequency | null;
  getValidDatesList: () => string[];
  AddDeleteNonPeriodicRow: (
    index: number,
    action: string,
    childKey: number
  ) => void;
  beatNonPeroidicChangesList: (
    index: number,
    updatedKey: string,
    updateValue: any,
    childKey: number
  ) => void;
}

const BeatRouteDetailsComponent: React.FC<BeatRouteDetailsProps> = ({
  beatPlanList,
  beatChangesList,
  beatMiscellaneousChangesList,
  AddDeleteRow,
  activePerodic,
  selectedDate,
  folders,
  onBeatChange,
  onAddmiscellaneousItem,
  AddDeleteRowMiscellaneous,
  beatPlanType,
  isMiscellaneousAllowed,
  frequency,
  getValidDatesList,
  AddDeleteNonPeriodicRow,
  beatNonPeroidicChangesList,
}) => {
  const { columns, getColumnData } = useBeatRouteDetails(
    activePerodic,
    folders,
    onBeatChange,
    beatPlanList.miscellaneousList,
    beatPlanList.beatDetailsList,
    beatPlanType,
    getValidDatesList
  );

  let frequencyText: string | null = null;

  switch (frequency) {
    case BeatPlanFrequency.Weekly:
      frequencyText =
        'Weekly frequency selected. The chosen routes will repeat for the selected date range';
      break;
    case BeatPlanFrequency.Bi_Weekly:
      frequencyText =
        'Bi Weekly frequency selected. The chosen routes will repeat for the selected date range';
      break;
    case BeatPlanFrequency.Monthly:
      frequencyText =
        'Monthly frequency selected. The chosen routes will repeat for the selected date range';
      break;
    default:
      frequencyText = null;
      break;
  }

  return (
    <div className="beat-details-container">
      <span className="beat-details-container-header primary-font-regular">
        {activePerodic
          ? selectedDate?.startDate &&
            selectedDate?.endDate &&
            `Date Range ${getRange({
              startDate: selectedDate?.startDate,
              endDate: selectedDate?.endDate,
            })}`
          : `Add ${beatPlanType === 'route' ? 'Route' : 'Customer'}`}
      </span>
      {activePerodic && selectedDate?.startDate && selectedDate?.endDate && (
        <GetString
          text={frequencyText || ''}
          fontColor="#454545"
          fontSize="12px"
          style={{ ...globalStyles.pL16, ...globalStyles.pB8 }}
        />
      )}

      {beatPlanList.beatDetailsList?.length < 1 && activePerodic ? (
        <div className="beat-details-container-emtpy">
          <img
            src={SHARED_PNGS?.AssignLocation}
            alt="location"
            className="beat-details-container-emtpy-png"
          />
          <span className="beat-details-container-emtpy-header primary-font-semibold">
            Beat Plan
          </span>
          <span className="beat-details-container-emtpy-paragraph primary-font-regular">
            {`Select team member and scheduler their daily ${beatPlanType}`}
          </span>
        </div>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={
            getColumnData(
              activePerodic
                ? beatPlanList.beatDetailsList
                : beatPlanList.NonPeriodicList,
              activePerodic ? beatChangesList : beatNonPeroidicChangesList,
              activePerodic ? AddDeleteRow : AddDeleteNonPeriodicRow,
              false,
              activePerodic
            ) || []
          }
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
      {activePerodic && beatPlanList.miscellaneousList?.length > 0 && (
        <div className="beat-miscellaneous-container">
          <span className="beat-miscellaneous-container-header primary-font-semibold">
            Miscellaneous
          </span>
          <AllInclusiveTable
            columns={columns}
            data={
              getColumnData(
                beatPlanList.miscellaneousList,
                beatMiscellaneousChangesList,
                AddDeleteRowMiscellaneous,
                true,
                activePerodic
              ) || []
            }
            overrideCellWidth={true}
            headerPaddingLeft={28}
            customStyles={{
              borderTop: '1px solid #EEEFF2',
              borderBottom: '1px solid #EEEFF2',
            }}
            wrapperClassName={
              'fixActionColumn product-data-table beat-plan-table'
            }
          />
        </div>
      )}

      {activePerodic && isMiscellaneousAllowed && (
        <Button
          startIcon={
            <CustomSvg
              svg={SHARED_SVGS.plusIconComponent}
              height={14}
              width={14}
              colors={{
                fill: '#32A7E8',
              }}
            />
          }
          onClick={() => {
            onAddmiscellaneousItem();
          }}
          sx={{
            color: '#fff',
            textTransform: 'none',
            backgroundColor: '#EBF6FD',
            borderColor: 'transparent',
            padding: '12px 16px',
            width: '182px',
            height: '36px',
            margin: '16px 20px',
            '&:hover': {
              backgroundColor: '#EBF6FD',
              borderColor: 'transparent',
            },
            fontSize: {
              xs: 14,
              sm: 14,
              md: 14,
              lg: 14,
              xl: 16,
            },
          }}
        >
          <GetString
            text="Add Miscellaneous"
            fontSize="14px"
            fontStyle="semibold"
            fontColor="#32A7E8"
          />
        </Button>
      )}

      {!activePerodic && (
        <Button
          startIcon={
            <CustomSvg
              svg={SHARED_SVGS.plusIconComponent}
              height={14}
              width={14}
              colors={{
                fill: '#32A7E8',
              }}
            />
          }
          onClick={() => {
            AddDeleteNonPeriodicRow(0, 'Add', 0);
          }}
          sx={{
            color: '#fff',
            textTransform: 'none',
            backgroundColor: '#EBF6FD',
            borderColor: 'transparent',
            padding: '12px 16px',
            width: '182px',
            height: '36px',
            margin: '16px 20px',
            '&:hover': {
              backgroundColor: '#EBF6FD',
              borderColor: 'transparent',
            },
            fontSize: {
              xs: 14,
              sm: 14,
              md: 14,
              lg: 14,
              xl: 16,
            },
          }}
        >
          <GetString
            text={`Add ${beatPlanType === 'route' ? 'Route' : 'Customer'}`}
            fontSize="14px"
            fontStyle="semibold"
            fontColor="#32A7E8"
          />
        </Button>
      )}
    </div>
  );
};

export const BeatRouteDetails = React.memo(BeatRouteDetailsComponent);
