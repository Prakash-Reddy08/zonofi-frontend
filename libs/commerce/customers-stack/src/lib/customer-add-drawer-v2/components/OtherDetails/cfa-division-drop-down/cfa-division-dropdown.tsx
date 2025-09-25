import React from 'react';
import { SelectedDivisions } from '../../../types';
import { useCfaDivisionDropDown } from './useCfaDivisionDropDown';

import './cfa-division-drop-down.scss';
import { AutoCompleteCFADivision } from './auto-complete-cfa-division';

interface cfaDivisionDropDownProps {
  isSwitchEnabled: boolean;
  expandedSupplier: number | null;
  supplierId: number;
  selectedDivisions: SelectedDivisions;
  setSelectedDivisions: (value: any) => void;
}

export const CfaDivisionDropDown: React.FC<cfaDivisionDropDownProps> = ({
  isSwitchEnabled,
  expandedSupplier,
  supplierId,
  selectedDivisions,
  setSelectedDivisions,
}) => {
  const activeList = selectedDivisions[supplierId];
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
