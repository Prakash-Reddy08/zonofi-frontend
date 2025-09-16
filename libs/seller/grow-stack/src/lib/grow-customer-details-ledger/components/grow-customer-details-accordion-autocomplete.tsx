import React, { useEffect, useState } from 'react';
import { Autocomplete, TextField, Chip, Skeleton } from '@mui/material';
import { SegmentGroup } from '@zonofi/seller-design-system';

export const AccordionAutoCompleteInput: React.FC<{
  name: string;
  inputVal: { label: string; val: string }[];
  onBlur: (val: string[]) => void;
  onOpen: () => void;
  isUpdatingVal: boolean;
  isLoadingOptions: boolean;
  options: { label: string; val: string }[];
  folders: any[];
  groups: any[];
}> = ({
  inputVal,
  name,
  onOpen,
  onBlur,
  isUpdatingVal,
  isLoadingOptions,
  options,
  folders,
  groups,
}) => {
  const [val, setVal] = useState<{ label: string; val: string }[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const onChange = (id: string, val: boolean) => {
    setSelectedIds([...selectedIds, id]);
  };

  useEffect(() => {
    setVal(inputVal);
    setSelectedIds(inputVal?.map((i) => i?.val));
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
      isOptionEqualToValue={(option, value) => option.val === value.val}
      onBlurCapture={() => {
        onBlur(val?.map((v) => v?.val));
      }}
      getOptionLabel={(option) => option.label}
      loading={isLoadingOptions}
      clearOnEscape={false}
      clearIcon={null}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;
        return (
          <li key={key} {...optionProps}>
            <SegmentGroup
              folders={folders}
              channels={groups}
              selectedChannelIds={selectedIds?.map((i) => i)}
              toggleChecked={(id, val) => onChange}
            />
          </li>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="standard"
          InputProps={{
            ...params.InputProps,
            disableUnderline: false,
          }}
          className="primary-font-regular seller-font-size-regular grow-customer-details-info-column-input"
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
        value.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.val}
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
  );
};
