import { ZoButton, ZoSelect } from '@zonofi/zo-components';
import React, { useEffect, useRef } from 'react';

import Switch from 'react-js-switch';
import { DatePickerWithDefinedRange } from '@zonofi/seller-design-system';

import {
  ListInputItem,
  BeatPlanningState,
} from '../beat-plan-container/hooks/use-beat-plan-container-hook';
import {
  CustomSvg,
  globalStyles,
  SelectedDateRange,
  SHARED_SVGS,
} from '@zonofi/shared';
import { StaticRange } from 'react-date-range';
import { BeatPlanDatePicker } from '../beat-plan-date-picker/beat-plan-date-picker';
import { getRange } from '@zonofi/common';
import { ArrowBackIos } from '@mui/icons-material';
import { useAppSelector } from '@zonofi/seller-rtk-store';
import { useNavigationService } from '@zonofi/seller-utilities';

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
  beatPlanType: string;
  onCreateBeatPlan: () => void;
  onUpdateBeatPlan: () => void;
  getTeamMembers: (searchKey?: string | undefined) => void;
  teamMemberIdQueryParams?: string;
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
  beatPlanType,
  onCreateBeatPlan,
  onUpdateBeatPlan,
  getTeamMembers,
  teamMemberIdQueryParams,
}) => {
  const dateButtonRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const navigateFunctions = useNavigationService();

  const goToBeatPlans = () => {
    if (teamMemberIdQueryParams) {
      navigateFunctions?.navigateToSalesTeam();
    } else {
      navigateFunctions.navigateToBeatPlans();
    }
  };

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
    <>
      <div className="beat-planning-header-container">
        <div className="beat-plan-headers-container-left">
          <div onClick={goToBeatPlans} style={{ cursor: 'pointer' }}>
            <ArrowBackIos fontSize="small" />
          </div>
          <span className="primary-font-semibold">
            {isUpdate
              ? 'Edit Beat Plan'
              : `Create Beat Plan By ${
                  beatPlanType === 'route' ? 'Route' : 'Customers'
                }`}
          </span>
        </div>

        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            gap: '12px',
          }}
        >
          <div className="beat-planning-header-container-periodic primary-font-regular">
            <span
              className={`${
                activePerodic
                  ? 'beat-planning-header-container-periodic-text primary-font-regular'
                  : 'beat-planning-header-container-periodic-text-active primary-font-semibold'
              }`}
            >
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
            <span
              className={`${
                !activePerodic
                  ? 'beat-planning-header-container-periodic-text primary-font-regular'
                  : 'beat-planning-header-container-periodic-text-active primary-font-semibold'
              }`}
            >
              Periodic
            </span>
          </div>

          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '12px',
            }}
          >
            <ZoButton
              onClick={goToBeatPlans}
              label={'Cancel'}
              className="beat-plan-headers-container-right-cancel  primary-font-regular"
              style={{
                backgroundColor: 'transparent',
                color: '#32A7E8',
                border: '1px soild #32A7E8',
                height: '36px',
              }}
            />

            <ZoButton
              onClick={() => {
                if (isUpdate) {
                  onUpdateBeatPlan();
                } else {
                  onCreateBeatPlan();
                }
              }}
              label={isUpdate ? 'Save' : 'Create'}
              style={{
                height: '36px',
              }}
              className="beat-plan-headers-container-right-save primary-font-regular"
            />
          </div>
        </div>
      </div>
      <div className="beat-planning">
        <div className="beat-planning-select-container ">
          <ZoSelect
            title="Team Member"
            options={teamMembersList?.map((x) => ({
              label: x?.label ?? '',
              value: x?.value ?? '',
              subValue: x?.mobile ? `+${x?.mobile}` : '',
            }))}
            required={true}
            showAvatar={true}
            onSearchKeyEnter={(text: string) => {
              getTeamMembers(text);
            }}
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
            disabled={isUpdate || (teamMemberIdQueryParams?.length ?? 0) > 0}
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
                  className="beat-planning-date-container-Input-button primary-font-regular"
                  onClick={(e) => {}}
                >
                  {selectedDate?.startDate && selectedDate?.endDate ? (
                    getRange({
                      startDate: selectedDate?.startDate,
                      endDate: selectedDate?.endDate,
                    })
                  ) : (
                    <span
                      className="primary-font-regular"
                      style={{
                        color: '#bfbfbf',
                        fontSize: '16px',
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
    </>
  );
};
