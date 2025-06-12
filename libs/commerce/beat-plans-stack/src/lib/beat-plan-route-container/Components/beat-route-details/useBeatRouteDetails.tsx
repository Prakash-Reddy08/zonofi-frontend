import { useReactTableCell } from '@zonofi/shared';
import React, { useState } from 'react';
import { beatRouteDetailsConfig } from './beatRouteDeatilsConfig';
import { ZoSelect } from '@zonofi/zo-components';

export const useBeatRouteDetails = () => {
  const dummyData = [
    { date: '12/05/2025', day: 'Monday', type: 'leave', Route: '' },
    { date: '13/05/2025', day: 'Tuesday', type: '', Route: '' },
    { date: '14/05/2025', day: 'Wednesday', type: '', Route: '' },
    { date: '15/05/2025', day: 'Thursday', type: '', Route: '' },
    { date: '16/05/2025', day: 'Friday', type: '', Route: '' },
    { date: '17/05/2025', day: 'Saturday', type: '', Route: '' },
    { date: '18/05/2025', day: 'Sunday', type: '', Route: '' },
  ];
  const [beatRouteDetailsList, setBeatRouteDetailsList] =
    useState<any[]>(dummyData);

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
    return beatRouteDetailsList?.map((item, index) => ({
      date: item?.date,
      day: item?.day,
      type: (
        <div>
          <ZoSelect
            options={typeOptionList}
            value={item?.type}
            onSelectValue={(value) => {
              setBeatRouteDetailsList((prev) =>
                prev?.map((each, i) =>
                  i === index ? { ...each, type: value } : each
                )
              );
            }}
            placeholder={'Select'}
            customZoContainerStyle={{ width: '253px' }}
          />
        </div>
      ),
      route: (
        <ZoSelect
          options={typeOptionList}
          value={item?.type}
          onSelectValue={(value) => {
            setBeatRouteDetailsList((prev) =>
              prev?.map((each, i) =>
                i === index ? { ...each, type: value } : each
              )
            );
          }}
          placeholder={'Select'}
          customZoContainerStyle={{ width: '253px' }}
        />
      ),
    }));
  };

  return {
    columns,
    getColumnData,
    beatRouteDetailsList,
  };
};
