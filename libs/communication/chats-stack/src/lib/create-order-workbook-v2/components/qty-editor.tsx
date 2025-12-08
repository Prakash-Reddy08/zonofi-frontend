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

  const [selectedUOM, setSelectedUOM] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const isEditable = !!productVariantId;

  // Build dropdown options dynamically based on typed number
  const options = React.useMemo(() => {
    if (!rawNumber) return [];
    return [
      `${rawNumber} ${baseUOM}`,
      ...(additionalUOM ? [`${rawNumber} ${additionalUOM}`] : []),
    ];
  }, [rawNumber, baseUOM, additionalUOM]);

  React.useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const onBlur = () => {
    const qtyNumber = Number(rawNumber || 0);
    if (isNaN(qtyNumber)) {
      props.stopEditing();
      return;
    }

    let finalQty = qtyNumber;

    // ✔ Convert pack to base UOM
    if (selectedUOM === additionalUOM && packSize) {
      finalQty = qtyNumber * packSize;
    }
    if (finalQty === oldQty) {
      props.stopEditing();
      return;
    }

    props.context.onQuantityBlur(finalQty, props.rowIndex);
    props.stopEditing();
  };

  return (
    <Autocomplete
      freeSolo
      openOnFocus
      disabled={!isEditable}
      options={options}
      value={rawNumber}
      onChange={(_, chosen) => {
        if (!chosen) return;

        const [numStr, uom] = chosen.split(' ');
        const qtyNumber = Number(numStr);

        setRawNumber(numStr);
        setSelectedUOM(uom);

        let finalQty = qtyNumber;
        if (uom === additionalUOM && packSize) {
          finalQty = qtyNumber * packSize;
        }

        props.context.onQuantityBlur(finalQty, props.rowIndex);
        props.stopEditing();
      }}
      onInputChange={(_, newValue) => {
        const digits = newValue.replace(/[^0-9]/g, '');
        setRawNumber(digits);
        setSelectedUOM(null);
      }}
      onHighlightChange={(event, option) => {
        console.log('Active Option:', option);
        if (!option) return;
        if (option.endsWith(additionalUOM)) {
          setSelectedUOM(additionalUOM);
        } else {
          setSelectedUOM(baseUOM);
        }
      }}
      onBlur={onBlur}
      renderInput={(params) => (
        <InputBase
          {...params.InputProps}
          inputRef={inputRef}
          inputProps={params.inputProps}
          autoFocus
          sx={{ width: '100%', border: 'none', fontSize: 14 }}
          className="primary-font-regular"
        />
      )}
      sx={{ width: '100%' }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          onBlur();
        }
        if (e.key === 'Escape') {
          props.stopEditing();
        }
      }}
      slotProps={{
        popper: {
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [0, 6], // ⬅ push popup 6px below input
              },
            },
          ],
        },
        paper: {
          sx: {
            width: '100%',
          },
        },
      }}
    />
  );
};
