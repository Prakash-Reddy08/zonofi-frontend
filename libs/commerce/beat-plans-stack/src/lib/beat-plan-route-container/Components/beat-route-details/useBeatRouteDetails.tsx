import { CustomSvg, SHARED_SVGS, useReactTableCell } from '@zonofi/shared';
import React, { useState } from 'react';
import { beatRouteDetailsConfig } from './beatRouteDeatilsConfig';
import { ZoSelect } from '@zonofi/zo-components';
import { BeatCustomerDetails } from '../beat-plans-interface';

export const useBeatRouteDetails = (
  beatRouteListEachDetails: BeatCustomerDetails[],
  beatChangesList: (
    index: number,
    updatedKey: string,
    updateValue: any,
    childKey: number
  ) => void,
  AddDeleteRow: (index: number, action: string, childKey: number) => void
) => {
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
                <CustomSvg
                  svg={SHARED_SVGS.DeleteIcon}
                  colors={{
                    fill: '#DD360C',
                  }}
                  height={22}
                  width={22}
                  style={{ marginRight: '4px', cursor: 'pointer' }}
                  onClick={() => {
                    AddDeleteRow(index, 'Delete', childKey);
                  }}
                />

                {childKey === 0 && (
                  <img
                    src={SHARED_SVGS?.AddCircle}
                    alt="plus Icon"
                    className='"each-beat-details-container-plusIcon'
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
