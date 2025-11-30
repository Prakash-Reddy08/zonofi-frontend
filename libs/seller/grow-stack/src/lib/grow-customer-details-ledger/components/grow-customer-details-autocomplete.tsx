import React, { useEffect, useState } from 'react';
import {
  Autocomplete,
  TextField,
  Chip,
  Checkbox,
  Skeleton,
} from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { ZoAvatar } from '@zonofi/zo-components';

// const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const icon = <img src={SHARED_SVGS.UncheckedBox} />;
const checkedIcon = <img src={SHARED_SVGS.CheckBoxZonoBlue} />;

export const AutoCompleteInput: React.FC<{
  name: string;
  inputVal: {
    label: string;
    val: string;
    info?: string;
    icon?: any;
    avatar?: any;
  }[];
  onBlur?: (val: string[]) => void;
  onOpen: () => void;
  isUpdatingVal: boolean;
  isLoadingOptions: boolean;
  options: {
    label: string;
    val: string;
    info?: string;
    icon?: any;
    avatar?: any;
  }[];
}> = ({
  inputVal = [],
  name,
  onOpen,
  onBlur,
  isUpdatingVal,
  isLoadingOptions,
  options,
}) => {
  const [val, setVal] = useState<
    { label: string; val: string; info?: string; icon?: any; avatar?: any }[]
  >([...inputVal]);

  const onChange = (
    e: any,
    newVal: React.SetStateAction<
      { label: string; val: string; info?: string; icon?: any; avatar?: any }[]
    >
  ) => {
    setVal(newVal);
  };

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
      options={options || []}
      value={val || []}
      onOpen={onOpen}
      isOptionEqualToValue={(option, value) => option?.val === value?.val}
      onChange={onChange}
      onBlurCapture={() => {
        onBlur && onBlur(val?.map((v) => v?.val));
      }}
      getOptionLabel={(option) => option?.label}
      loading={isLoadingOptions}
      clearOnEscape={false}
      clearIcon={null}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;

        return (
          <li
            {...props}
            key={key}
            className="primary-font-regular"
            style={{
              margin: '0px 0px',
              padding: '8px 4px',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: selected ? '#fff' : '#fff',
              // backgroundColor: isHovered ? '#e6f0ff' : '#fff',
              borderBottom: '1px solid #eee',
              cursor: 'pointer',
              borderRadius: 0,
              gap: 3,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = '#e6f0ff')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = '#fff')
            }
          >
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              checked={selected}
            />
            <div className="grow-customer-details-autocomplete-option">
              {/* {option?.icon ? <img src={option?.icon} /> : <></>} */}

              {option?.avatar ? (
                option.avatar
              ) : option?.icon ? (
                <img
                  src={option.icon}
                  style={{ width: 32, height: 32, borderRadius: '50%' }}
                  alt=""
                />
              ) : (
                <ZoAvatar title={option?.label} />
              )}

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
          variant="standard"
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
          borderBottom: '1px solid #d9d9d9',
          // flexWrap: 'nowrap', // 👈 keep chips in one row
          '&:hover': {
            borderBottom: '0px',
          },
        },
        '& .MuiChip-root': {
          flexShrink: 0, // 👈 prevent chips from squishing
        },
        '& .MuiAutocomplete-tag': {
          backgroundColor: '#f0f0f0',
          borderRadius: '4px',
          fontSize: '12px',
          fontFamily: '"Segoe-UI-VF" !important',
          height: '26px',
          margin: '0px 2px',
        },
        '& span.MuiAutocomplete-tag.MuiAutocomplete-tagSizeMedium': {
          padding: '0 8px',
        },
      }}
      renderTags={(value, getTagProps) =>
        value?.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option?.val}
            label={option?.label}
            size="small"
            deleteIcon={<img src={SHARED_SVGS.CloseIconSmall} />}
            onDelete={() => {
              onBlur &&
                onBlur(
                  val
                    ?.filter((i) => {
                      return i?.val !== option?.val;
                    })
                    ?.map((v) => v?.val)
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
