import { ZoSelect } from '@zonofi/zo-components';
import React, { useEffect, useRef } from 'react';

import Switch from 'react-js-switch';
import { DatePickerWithDefinedRange } from '@zonofi/seller-design-system';

import {
  ListInputItem,
  BeatPlanningState,
} from '../beat-plan-container/hooks/use-beat-plan-container-hook';
import { CustomSvg, SelectedDateRange, SHARED_SVGS } from '@zonofi/shared';
import { StaticRange } from 'react-date-range';
import { BeatPlanDatePicker } from '../beat-plan-date-picker/beat-plan-date-picker';
import { getRange } from '@zonofi/common';

interface BeatPropsPalanning {
  teamMembersList: ListInputItem[];
  frequencyList: {
    label: string;
    value: string;
  }[];
  onChange: (key: string, value: any) => void;
  setActivePerodic: React.Dispatch<boolean>;
  activePerodic: boolean;
  customStaticRanges: StaticRange[];
  selectedDate: { startDate: string; endDate: string };
  setSelectedDate: React.Dispatch<
    React.SetStateAction<{ startDate: string; endDate: string }>
  >;
  selectedDateRange: {
    startDate: Date;
    endDate: Date;
  };
  beatPlanningState: BeatPlanningState;
  setIsDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isDropdownOpen: boolean;
  isUpdate: boolean;
}

export const BeatPlanning: React.FC<BeatPropsPalanning> = ({
  onChange,
  setActivePerodic,
  activePerodic,
  teamMembersList,
  frequencyList,
  customStaticRanges,
  setSelectedDate,
  selectedDate,
  beatPlanningState,
  setIsDropdownOpen,
  isDropdownOpen,
  selectedDateRange,
  isUpdate,
}) => {
  const dateButtonRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        dateButtonRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !dateButtonRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="beat-planning">
      <div className="beat-planning-header-container">
        <span className="beat-planning-header-container-title primary-font-semibold">
          Route Planning
        </span>

        <div className="beat-planning-header-container-periodic primary-font-regular">
          <span className="beat-planning-header-container-periodic-text primary-font-regular">
            Non Periodic
          </span>
          <Switch
            value={activePerodic}
            backgroundColor={{ off: '#2ABB7F', on: '#2ABB7F' }}
            borderColor={{ off: '#2ABB7F', on: '#2ABB7F' }}
            color={'#FFFFFF'}
            size={34}
            onChange={() => {
              setActivePerodic(!activePerodic);
            }}
          />
          <span className="beat-planning-header-container-periodic-text primary-font-semibold">
            Periodic
          </span>
        </div>
      </div>

      <div className="beat-planning-select-container ">
        <ZoSelect
          title="Team Member"
          options={teamMembersList?.map((x) => ({
            label: x?.label ?? '',
            value: x?.value ?? '',
            subValue: x?.mobile ?? '',
          }))}
          showAvatar={true}
          required={true}
          value={beatPlanningState?.teamMember?.value}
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
            width: activePerodic ? '100%' : '358px',
          }}
          placeholder={'Select'}
          isSearch
          disabled={isUpdate}
          customMenuStyles={{ maxHeight: '400px' }}
        />

        {activePerodic && (
          <ZoSelect
            title="Frequency"
            options={frequencyList?.map((x) => ({
              label: x?.label,
              value: x?.value,
            }))}
            required={true}
            value={beatPlanningState?.frequency}
            onSelectValue={(value) => {
              onChange('frequency', value);
            }}
            placeholder={'Select'}
            disabled={isUpdate}
          />
        )}
        {activePerodic && (
          <div className="beat-planning-date-container" ref={dateButtonRef}>
            <span style={{ display: 'flex' }}>
              <span className="beat-planning-date-container-text primary-font-regular">
                Date Range
              </span>
              <span style={{ color: 'red' }}>*</span>
            </span>
            <div
              className="beat-planning-date-container-input"
              onClick={() => {
                setIsDropdownOpen(!isDropdownOpen);
              }}
            >
              <button
                type="button"
                className="beat-planning-date-container-Input-button"
                onClick={(e) => {}}
              >
                {selectedDate?.startDate && selectedDate?.endDate ? (
                  getRange({
                    startDate: selectedDate?.startDate,
                    endDate: selectedDate?.endDate,
                  })
                ) : (
                  <span
                    style={{
                      color: '#bfbfbf',
                      fontSize: '16px',
                      fontFamily: 'Segoe-UI',
                    }}
                  >
                    Select
                  </span>
                )}
              </button>
              <CustomSvg
                svg={SHARED_SVGS?.FieldTypeDateIconComponent}
                height={20}
                width={20}
                colors={{
                  fill: '#8C8C8C',
                }}
                onClick={() => {
                  setIsDropdownOpen(!isDropdownOpen);
                }}
              />
            </div>
          </div>
        )}
      </div>
      {isDropdownOpen && (
        <div className="beat-date" ref={dropdownRef}>
          <div>
            <BeatPlanDatePicker
              customStaticRanges={customStaticRanges}
              setIsDateDropdownOpen={setIsDropdownOpen}
              selectedDate={selectedDate}
              selectedDateRange={selectedDateRange}
              disabled={isUpdate}
              applySelection={(date) => {
                setSelectedDate({
                  startDate: date.startDate,
                  endDate: date.endDate,
                });
                setIsDropdownOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
