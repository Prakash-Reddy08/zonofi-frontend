import { ICellEditorParams } from 'ag-grid-community';
import React from 'react';
import { Autocomplete, InputBase } from '@mui/material';

export const QtyEditor: React.FC<ICellEditorParams & { context: any }> = (
  props
) => {
  const { baseUOM, additionalUOM, productVariantId, oldQty, packSize } =
    props.data;

  const [rawNumber, setRawNumber] = React.useState(
    props.value != null ? String(props.value || '') : ''
  );
  const isEditable = !!productVariantId;

  // Build dropdown options dynamically based on typed number
  const options = React.useMemo(() => {
    if (!rawNumber) return [];
    return [
      `${rawNumber} ${baseUOM}`,
      ...(additionalUOM ? [`${rawNumber} ${additionalUOM}`] : []),
    ];
  }, [rawNumber, baseUOM, additionalUOM]);

  const onChange = (value: string | null) => {
    if (!value) return;

    const [numStr, uom] = value.split(' ');
    const qtyNumber = Number(numStr);

    let finalQty = qtyNumber;
    if (uom === additionalUOM && packSize) {
      finalQty = qtyNumber * packSize;
    }

    props.context.onQuantityBlur(finalQty, props.rowIndex);
    props.api.stopEditing();
  };

  return (
    <Autocomplete
      openOnFocus
      autoHighlight
      disableClearable
      forcePopupIcon={false}
      disabled={!isEditable}
      options={options}
      value={rawNumber}
      inputValue={rawNumber}
      onChange={(_, chosen) => {
        onChange(chosen);
      }}
      onInputChange={(_, newValue) => {
        const digits = newValue.replace(/[^0-9]/g, '');
        setRawNumber(digits);
      }}
      renderInput={(params) => (
        <InputBase
          {...params.InputProps}
          inputProps={params.inputProps}
          autoFocus
          onFocus={(e) => e.target.select()}
          sx={{ width: '100%', border: 'none', fontSize: 14 }}
          className="primary-font-regular"
        />
      )}
      sx={{ width: '100%' }}
      slotProps={{
        popper: {
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [-8, 6], // ⬅ push popup 6px below input
              },
            },
          ],
        },
        paper: {
          sx: {
            width: '100%',
            '& .MuiAutocomplete-listbox': {
              fontSize: 14, // 🔹 smaller option font-size
              padding: 0, // optional cleanup
            },
            '& .MuiAutocomplete-option': {
              minHeight: 32, // optional smaller height
              fontSize: 14, // ensure consistency
              padding: '6px 10px',
            },

            // 🟦 hovered state
            '& .MuiAutocomplete-option:hover': {
              backgroundColor: '#e2f4ffff !important', // soft primary highlight
            },

            // 🟩 keyboard highlighted / focused state
            '& .Mui-focused': {
              backgroundColor: '#e2f4ffff !important',
            },
          },
        },
      }}
    />
  );
};
