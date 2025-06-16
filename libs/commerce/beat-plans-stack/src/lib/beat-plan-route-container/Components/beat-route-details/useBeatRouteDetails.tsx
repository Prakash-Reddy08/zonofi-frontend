import { SHARED_SVGS, useReactTableCell } from '@zonofi/shared';

import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { beatRouteDetailsConfig } from './beatRouteDeatilsConfig';
import { ZoSelect } from '@zonofi/zo-components';
import { BeatCustomerDetails } from '../beat-plans-interface';
import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const useBeatRouteDetails = (
  beatRouteListEachDetails: BeatCustomerDetails[],
  beatChangesList: (
    index: number,
    updatedKey: string,
    updateValue: any,
    childKey: number
  ) => void,
  AddDeleteRow: (index: number, action: string, childKey: number) => void,
  activePerodic: boolean
) => {
  const location = useLocation();
  const lastPath = location?.pathname.split('/').filter(Boolean).pop();
  const beatRouteDetailsConfig: Record<any, ColumnConfig> = {
    date: {
      name: 'Date',
    },
    day: {
      name: 'Day',
    },

    route: {
      name: lastPath === 'route' ? 'Route' : 'Customer',
    },
    type: {
      name: 'Type',
    },
    actions: {
      name: 'Actions',
      alignment: 'flex-end',
    },
  };
  const columns = useReactTableCell(
    beatRouteDetailsConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const typeOptionList = [
    { label: 'Leave', value: 'Leave' },
    { label: 'Holiday', value: 'Holiday' },
    { label: 'Week Off', value: 'Week Off' },
  ];

  const getColumnData = () => {
    return beatRouteListEachDetails?.map((item, index) => ({
      date: item?.date,
      day: item?.day,
      type: (
        <div className="each-beat-details-top-container">
          {item?.eachBeatPlanList?.map((eachBeatPlan, childKey) => {
            return (
              <ZoSelect
                options={typeOptionList}
                value={eachBeatPlan?.type?.name}
                onSelectValue={(value) => {
                  const updateSlectedValue = { id: '34323', name: value };
                  beatChangesList(index, 'type', updateSlectedValue, childKey);
                }}
                placeholder={'Select'}
                customZoContainerStyle={{ width: '253px' }}
              />
            );
          })}
        </div>
      ),
      route: (
        <div className="each-beat-details-top-container">
          {item?.eachBeatPlanList?.map((eachBeatPlan, childKey) => {
            return (
              <ZoSelect
                options={typeOptionList}
                value={eachBeatPlan?.customers?.name}
                onSelectValue={(value) => {
                  const updateSlectedValue = { id: '34323', name: value };
                  beatChangesList(
                    index,
                    'customers',
                    updateSlectedValue,
                    childKey
                  );
                }}
                placeholder={'Select'}
                customZoContainerStyle={{ width: '253px' }}
              />
            );
          })}
        </div>
      ),
      actions: (
        <div>
          {item?.eachBeatPlanList?.map((eachBeatDetails, childKey) => {
            return (
              <div key={childKey} className="each-beat-details-container">
                <img
                  src={SHARED_SVGS?.TrashIcon}
                  alt="deleteIcon"
                  onClick={() => {
                    childKey !== 0 && AddDeleteRow(index, 'Delete', childKey);
                  }}
                  width={20}
                  height={20}
                  className="each-beat-details-container-delete"
                />
                {childKey === 0 && (
                  <img
                    src={SHARED_SVGS?.AddCircle}
                    alt="plus Icon"
                    className='"each-beat-details-container-plusIcon'
                    width={20}
                    height={20}
                    onClick={() => {
                      AddDeleteRow(index, 'Add', childKey);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      ),
    }));
  };

  return {
    columns,
    getColumnData,
  };
};
