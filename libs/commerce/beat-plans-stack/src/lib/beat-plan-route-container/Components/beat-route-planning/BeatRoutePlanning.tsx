import { ZoSelect } from '@zonofi/zo-components';
import React, { useState } from 'react';

import { useBeatRoutePlnning } from './useBeatRoutePlnning';
import { BeatPlanRouteList } from '../beat-plans-interface';
import Switch from 'react-js-switch';
// import DatePickerWithDefinedRange from './DatePickerWithDefinedRange';
import { DatePickerWithDefinedRange } from '@zonofi/seller-design-system';
import {
  EpochScreenType,
  getEpochRangeWithScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  DateFilter,
  getDateFilter,
  SelectedDateRange,
  SHARED_SVGS,
} from '@zonofi/shared';

interface BeatPropsPalanning {
  BeatRouteList: BeatPlanRouteList;
  onChange: (key: string, value: any) => void;
  setActivePerodic: React.Dispatch<boolean>;
  activePerodic: boolean;
}

export const BeatRoutePlanning: React.FC<BeatPropsPalanning> = ({
  BeatRouteList,
  onChange,
  setActivePerodic,
  activePerodic,
}) => {
  const { teamMembersList, frequencyList, customStaticRanges } =
    useBeatRoutePlnning();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const selectedDateRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.HOME)
  );
  const [selectedDate, setSelectedDate] = useState<SelectedDateRange>({
    label: getDateFilter(
      selectedDateRange.startDate,
      selectedDateRange.endDate
    ),
    range: () => ({
      startDate: selectedDateRange.startDate,
      endDate: selectedDateRange.endDate,
      key: 'selection',
      label: DateFilter.This_Week,
    }),
  });

  return (
    <div className="beat-route-planning">
      <div className="beat-route-planning-header-container">
        <span className="beat-route-planning-header-container-title primary-font-regular">
          Route Planning
        </span>

        <div className="beat-route-planning-header-container-periodic primary-font-regular">
          <span className="beat-route-planning-header-container-periodic-text primary-font-regular">
            Non Periodic
          </span>
          <Switch
            value={activePerodic}
            backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
            borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
            color={activePerodic ? '#FFFFFF' : '#8C8C8C'}
            size={34}
            onChange={() => {
              setActivePerodic(!activePerodic);
            }}
          />
          <span className="beat-route-planning-header-container-periodic-text primary-font-semibold">
            Periodic
          </span>
        </div>
      </div>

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
          customZoContainerStyle={{
            width: activePerodic ? '358px' : '100%',
          }}
          placeholder={'Select'}
        />

        {!activePerodic && (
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
        )}
        {!activePerodic && (
          <div className="beat-planning-date-container">
            <span className="beat-planning-date-container-text primary-font-regular">
              Date Range
            </span>
            <div className="beat-planning-date-container-input">
              <button
                type="button"
                className="beat-planning-date-container-Input-button"
                onClick={() => {
                  setIsDropdownOpen(true);
                }}
              >
                12/05/2025-21/05/2025
              </button>
              <CustomSvg
                svg={SHARED_SVGS?.FieldTypeDateIconComponent}
                height={20}
                width={20}
                colors={{
                  fill: '#8C8C8C',
                }}
                onClick={() => {
                  setIsDropdownOpen(true);
                }}
              />
            </div>
          </div>
        )}

        {/* <div className="beat-planning-date-container">
          <span className="beat-planning-date-container-text primary-font-regular">
            Date Range
          </span>
          <button
            type="button"
            onClick={() => {
              setIsDropdownOpen(true);
            }}
            className="beat-planning-date-container-button"
          >
            <span>12/05/2025 - 21/05/2025</span>
            <CustomSvg
              svg={SHARED_SVGS?.FieldTypeDateIconComponent}
              height={16}
              width={16}
              colors={{
                fill: '#8C8C8C',
              }}
            />
          </button>
        </div> */}

        {/* <ZoSelect
          title="Date Range"
          options={[]}
          required={true}
          value={BeatRouteList?.date}
          onSelectValue={function (val: any): void {
            throw new Error('Function not implemented.');
          }}
          placeholder={'Select Date'}
        /> */}
      </div>
      {isDropdownOpen && (
        <div className="beat-route-date">
          <div>
            <DatePickerWithDefinedRange
              customStaticRanges={customStaticRanges}
              setIsDateDropdownOpen={setIsDropdownOpen}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              applySelection={() => {
                setIsDropdownOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
