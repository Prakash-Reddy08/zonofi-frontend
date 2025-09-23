import React from 'react';

import { SHARED_SVGS } from '@zonofi/shared';
import { Checkbox, IconButton, ListItemSecondaryAction } from '@mui/material';
import { ZoInputText } from '@zonofi/zo-components';
import { selectedDivisionList, SelectedDivisions } from '../../../types';
import { useCfaDivisionDropDown } from './useCfaDivisionDropDown';

import './cfa-division-drop-down.scss';
import { AutoCompleteCFADivision } from './auto-complete-cfa-division';

interface cfaDivisionDropDownProps {
  isSwitchEnabled: boolean;
  expandedSupplier: number | null;
  supplierId: number;
  localSelectDivision: selectedDivisionList[];
  selectedDivisions: SelectedDivisions;
  setSelectedDivisions: (value: any) => void;
  selectDivisionsDrownAction: boolean;
  handleTagClick: (supplierId: number) => void;
  handleDivisionClick: (each: any) => void;
  setExpandedSupplier: (supplierId: number | null) => void;
  handleSelectAllClick: (
    id: number,
    selectedDivisions: selectedDivisionList[]
  ) => void;
  setLocalSelectDivision: (
    localSelectedDivision: selectedDivisionList[]
  ) => void;
  clearSelections: (id: number) => void;
}

export const CfaDivisionDropDown: React.FC<cfaDivisionDropDownProps> = ({
  isSwitchEnabled,
  expandedSupplier,
  supplierId,
  localSelectDivision,
  selectedDivisions,
  selectDivisionsDrownAction,
  handleTagClick,
  handleDivisionClick,
  setExpandedSupplier,
  handleSelectAllClick,
  setLocalSelectDivision,
  clearSelections,
  setSelectedDivisions,
}) => {
  const activeList =
    expandedSupplier === supplierId
      ? localSelectDivision
      : selectedDivisions[supplierId];
  const {
    inputRef,
    searchTerm,
    setSearchTerm,
    divisionDetails,
    cfaDivisionDrownfnProps,
    handleSelectAllCheckBox,
  } = useCfaDivisionDropDown({ activeList, setSelectedDivisions, supplierId });
  return (
    <div className="cfa-division-drop-down">
      {(isSwitchEnabled || expandedSupplier === supplierId) && (
        <div className="listItems-edit">
          <AutoCompleteCFADivision
            name={cfaDivisionDrownfnProps?.name}
            inputVal={cfaDivisionDrownfnProps?.value}
            onBlur={cfaDivisionDrownfnProps?.onBlur}
            onOpen={cfaDivisionDrownfnProps?.onOpen}
            options={cfaDivisionDrownfnProps?.options}
            isUpdatingVal={cfaDivisionDrownfnProps?.isUpdatingVal}
            isLoadingOptions={cfaDivisionDrownfnProps?.isLoadingOptions}
            setSearchTerm={setSearchTerm}
            handleSelectAllCheckBox={handleSelectAllCheckBox}
          />
        </div>
      )}
    </div>
  );
};
