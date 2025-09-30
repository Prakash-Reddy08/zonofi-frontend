import React from 'react';
import { SelectedDivisions } from '../../../types';
import { useCfaDivisionDropDown } from './useCfaDivisionDropDown';

import './cfa-division-drop-down.scss';
import {
  Autocomplete,
  Checkbox,
  Chip,
  ListSubheader,
  TextField,
} from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

interface cfaDivisionDropDownProps {
  isSwitchEnabled: boolean;
  expandedSupplier: number | null;
  supplierId: number;
  selectedDivisions: SelectedDivisions;
  setSelectedDivisions: (value: any) => void;
}

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

export const CfaDivisionDropDown: React.FC<cfaDivisionDropDownProps> = ({
  isSwitchEnabled,
  expandedSupplier,
  supplierId,
  selectedDivisions,
  setSelectedDivisions,
}) => {
  const activeList = selectedDivisions[supplierId];
  const {
    searchTerm,
    setSearchTerm,
    cfaDivisionDrownfnProps,
    handleSelectAllCheckBox,
    val,
    setVal,
  } = useCfaDivisionDropDown({ activeList, setSelectedDivisions, supplierId });

  const onChange = (
    e: any,
    newVal: { label: string; val: string; info?: string; icon?: any }[]
  ) => {
    const updateSelectedDiv = newVal?.map((each) => ({
      code: each?.val,
      name: each?.label,
    }));
    setVal(newVal);
    if (supplierId)
      setSelectedDivisions((prev) => {
        return {
          ...prev,
          [supplierId]: updateSelectedDiv,
        };
      });
  };

  return (
    <div className="cfa-division-drop-down">
      {(isSwitchEnabled || expandedSupplier === supplierId) && (
        <div className="listItems-edit">
          <Autocomplete
            multiple
            disableCloseOnSelect
            id={cfaDivisionDrownfnProps?.name}
            limitTags={2}
            options={[...(cfaDivisionDrownfnProps?.options ?? [])]}
            value={val || []}
            onOpen={cfaDivisionDrownfnProps?.onOpen}
            isOptionEqualToValue={(option, value) => option?.val === value?.val}
            onChange={onChange}
            onInputChange={(event, newInputValue) => {
              setSearchTerm(newInputValue);
            }}
            onBlurCapture={() => {
              cfaDivisionDrownfnProps?.onBlur &&
                cfaDivisionDrownfnProps?.onBlur(
                  val?.map((v) => ({ code: v?.val, name: v?.label }))
                );
            }}
            getOptionLabel={(option) => option?.label}
            loading={cfaDivisionDrownfnProps?.isLoadingOptions}
            clearOnEscape={false}
            clearIcon={null}
            groupBy={() => 'Divisions'}
            renderGroup={(params) => (
              <>
                <ListSubheader
                  key="header"
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    alignSelf: 'stretch',
                    margin: '0px',
                    padding: '0[x 16px 0px 16px',
                  }}
                >
                  {searchTerm?.length === 0 && (
                    <span className="cfa-divison-modal-header primary-font-regular">
                      Divisions ({val?.length}/
                      {cfaDivisionDrownfnProps?.options?.length})
                    </span>
                  )}
                  <div className="cfa-divison-modal-right-section">
                    <span
                      className="cfa-divison-modal-right-section-all primary-font-regular"
                      onClick={() => {
                        handleSelectAllCheckBox(false);
                      }}
                    >
                      Select All
                    </span>
                    <span
                      className="cfa-divison-modal-right-section-clear primary-font-regular"
                      onClick={() => setVal([])}
                    >
                      Clear{' '}
                    </span>
                  </div>
                </ListSubheader>
                {params.children}
              </>
            )}
            renderOption={(props, option, { selected }) => {
              const { key, ...optionProps } = props;
              return (
                <li
                  {...props}
                  key={key}
                  className="primary-font-regular"
                  style={{
                    padding: '0px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#fff',
                    cursor: 'pointer',
                    borderRadius: 4,
                    gap: 3,
                  }}
                >
                  <Checkbox
                    icon={icon}
                    checkedIcon={checkedIcon}
                    checked={selected}
                  />
                  <div className="grow-customer-details-autocomplete-option">
                    <div className="grow-customer-details-autocomplete-option-label">
                      <span className="seller-font-size-regular primary-font-semibold">
                        {option?.label}
                      </span>
                    </div>
                  </div>
                </li>
              );
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                placeholder={
                  params.InputProps.startAdornment ? '' : 'Select Division'
                }
                InputProps={{
                  ...params.InputProps,
                  disableUnderline: true,
                }}
                className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    // make the base outline deterministic
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: '1px solid #dfe0e0',
                      transition: 'none', // stop animated border changes
                    },
                    // override hover (use the class selector)
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      border: '1px solid rgba(0,0,0,0.23)',
                    },
                    // override focus
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      border: '1px solid #32A7E8',
                    },
                    // optional: make sure no boxShadow is applied on focus
                  },
                }}
              />
            )}
            sx={{
              flex: 1, // 👈 let it grow
              '& .MuiInputBase-root': {
                padding: 0,
                // flexWrap: 'nowrap', // 👈 keep chips in one row
              },
              '& .MuiChip-root': {
                flexShrink: 0, // 👈 prevent chips from squishing
              },
            }}
            renderTags={(value, getTagProps) =>
              value
                ?.filter((option) => option?.label) // only keep items with label
                .map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option?.val}
                    label={option.label}
                    size="small"
                    sx={{
                      borderRadius: '4px',
                      height: 20,
                      fontSize: '0.7rem',
                      backgroundColor: '#f0f0f0',
                      border: '1px solid #f0f0f0',
                      color: '#000',
                    }}
                  />
                ))
            }
          />
        </div>
      )}
    </div>
  );
};
