import { ZoSelect } from '@zonofi/zo-components';
import React from 'react';

import { useBeatRoutePlnning } from './useBeatRoutePlnning';
import { BeatPlanRouteList } from '../beat-plans-interface';

interface BeatPropsPalanning {
  BeatRouteList: BeatPlanRouteList;
  onChange: (key: string, value: any) => void;
}

export const BeatRoutePlanning: React.FC<BeatPropsPalanning> = ({
  BeatRouteList,
  onChange,
}) => {
  const { teamMembersList, frequencyList } = useBeatRoutePlnning();

  return (
    <div className="beat-route-planning">
      <span className="beat-route-planning-header primary-font-regular">
        Route Planning
      </span>
      <div className="beat-route-planning-select-container ">
        <ZoSelect
          title="Team Member"
          options={teamMembersList?.map((x) => ({
            label: x?.label,
            value: x?.value,
          }))}
          required={true}
          value={BeatRouteList?.teamMember?.name}
          onSelectValue={(value) => {
            const findSelectedId = teamMembersList?.find(
              (eachTeam) => eachTeam?.value === value
            );
            onChange('teamMember', {
              id: findSelectedId?.id,
              name: findSelectedId?.value,
            });
          }}
          placeholder={'Select'}
        />

        <ZoSelect
          title="Frequency"
          options={frequencyList?.map((x) => ({
            label: x?.label,
            value: x?.value,
          }))}
          required={true}
          value={BeatRouteList?.frequency}
          onSelectValue={(value) => {
            onChange('Frequency', value);
          }}
          placeholder={'Select'}
        />
        <ZoSelect
          title="Date Range"
          options={[]}
          required={true}
          value={BeatRouteList?.date}
          onSelectValue={function (val: any): void {
            throw new Error('Function not implemented.');
          }}
          placeholder={'Select Date'}
        />
      </div>
    </div>
  );
};
