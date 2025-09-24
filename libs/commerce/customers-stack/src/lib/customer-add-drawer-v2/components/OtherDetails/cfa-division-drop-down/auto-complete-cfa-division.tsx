import React, { useEffect, useMemo, useState } from 'react';
import {
  Autocomplete,
  TextField,
  Chip,
  Checkbox,
  Skeleton,
  ListSubheader,
} from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

export const AutoCompleteCFADivision: React.FC<{
  name: string;
  inputVal: { label: string; val: string; info?: string; icon?: any }[];
  onBlur?: (val: { code: string; name: string }[]) => void;
  onOpen: () => void;
  isUpdatingVal: boolean;
  isLoadingOptions: boolean;
  options: { label: string; val: string; info?: string; icon?: any }[];
  setSearchTerm: (searchKey: string) => void;
  handleSelectAllCheckBox: (status: boolean) => void;
}> = ({
  inputVal,
  name,
  onOpen,
  onBlur,
  isUpdatingVal,
  isLoadingOptions,
  options,
  setSearchTerm,
  handleSelectAllCheckBox,
}) => {
  const selectAllOption = {
    label: 'Select All',
    val: '__select_all__',
    icon: '',
    info: '',
  };
  const [val, setVal] = useState<
    { label: string; val: string; info?: string; icon?: any }[]
  >([...inputVal]);

  useEffect(() => {
    if (!inputVal || inputVal.length === 0) {
      setVal([]);
      return;
    }

    const mapped = inputVal
      .filter((iv) => iv) // skip undefined
      .map((iv) => {
        if (!iv) return null; // safety check
        const matchedOption = options?.find((o) => o?.val === iv.val);
        return matchedOption || iv;
      })
      .filter(Boolean) as typeof inputVal; // remove nulls

    setVal(mapped);
  }, [inputVal, options]);

  // check if all real options are selected
  const isAllSelected = useMemo(() => {
    if (!options || options.length === 0) return false;
    const optionVals = new Set(options.map((o) => o.val));
    const selectedCount = (val || []).reduce(
      (acc, v) => acc + (optionVals.has(v?.val) ? 1 : 0),
      0
    );
    return selectedCount === options.length;
  }, [options, val]);

  const onChange = (
    e: any,
    newVal: { label: string; val: string; info?: string; icon?: any }[]
  ) => {
    // detect "Select All"
    const hasSelectAll = newVal.some((v) => v.val === '__select_all__');
    console.log(hasSelectAll, 'return the hasSelectedAll');
    if (hasSelectAll) {
      if (isAllSelected) {
        // deselect all
        setVal([]);
        onBlur?.([]);
        handleSelectAllCheckBox(false);
      } else {
        // select all real options
        setVal(options.slice());
        onBlur?.(options.map((o) => ({ code: o.val, name: o.label })));
        handleSelectAllCheckBox(true);
      }
    } else {
      setVal(newVal);
      onBlur?.(newVal.map((v) => ({ code: v.val, name: v.label })));
    }
  };

  console.log(val, 'return the valll');

  useEffect(() => {
    setVal(inputVal);
  }, [inputVal]);

  if (isUpdatingVal) {
    return (
      <Skeleton
        animation="wave"
        variant="text"
        width={170}
        height={16}
        sx={{ padding: '3px 0' }}
      />
    );
  }

  return (
    <Autocomplete
      multiple
      disableCloseOnSelect
      id={name}
      limitTags={2}
      options={[...options]}
      value={val || []}
      onOpen={onOpen}
      isOptionEqualToValue={(option, value) => option?.val === value?.val}
      onChange={onChange}
      onBlurCapture={() => {
        onBlur && onBlur(val?.map((v) => ({ code: v?.val, name: v?.label })));
      }}
      getOptionLabel={(option) => option?.label}
      loading={isLoadingOptions}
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
            <span className="cfa-divison-modal-header primary-font-regular">
              Divisions{val?.length}/{options?.length}
            </span>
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
                // onClick={() => handleSelectAllCheckBox(true)}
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
              margin: 8,
              padding: '8px 4px',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: selected ? '#f8f8f8ff' : '#fff',
              borderBottom: '1px solid #eee',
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
              {option?.icon ? <img src={option?.icon} /> : <></>}
              <div className="grow-customer-details-autocomplete-option-label">
                <span className="seller-font-size-regular primary-font-semibold">
                  {option?.label}
                </span>
                <span className="seller-font-size-small">{option?.info}</span>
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
        value?.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option?.val}
            label={option?.label}
            size="small"
            onDelete={() => {
              console.log('reurrn the onBlur ');
              onBlur &&
                onBlur(
                  val
                    ?.filter((i) => i?.val !== option?.val) // remove the deleted item
                    ?.map((v) => ({ code: v?.val, name: v?.label })) // transform to {code, name}
                );
            }}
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
  );
};
