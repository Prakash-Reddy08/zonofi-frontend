import { ZoDatePicker, ZoSelect } from '@zonofi/zo-components';
import React from 'react';
import { useBeatRoutePlnning } from '../useBeatRoutePlnning';
import { BeatPlanRouteList } from '../beat-plans-interface';

interface BeatPropsPalanning {
  BeatRouteList: BeatPlanRouteList;
  onChange: (key: string, value: string) => void;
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
          options={teamMembersList.map((x) => ({
            label: x?.label,
            value: x?.value,
          }))}
          value={BeatRouteList?.teamMember}
          onSelectValue={(value) => {
            onChange('teamMember', value);
          }}
          placeholder={'Select'}
        />
        <ZoSelect
          title="Date Range"
          options={[]}
          value={BeatRouteList?.date}
          onSelectValue={function (val: any): void {
            throw new Error('Function not implemented.');
          }}
          placeholder={'Select Date'}
        />
        <ZoSelect
          title="Frequency"
          options={frequencyList.map((x) => ({
            label: x?.label,
            value: x?.value,
          }))}
          value={BeatRouteList?.frequency}
          onSelectValue={(value) => {
            onChange('Frequency', value);
          }}
          placeholder={'Select'}
        />
      </div>
    </div>
  );
};
