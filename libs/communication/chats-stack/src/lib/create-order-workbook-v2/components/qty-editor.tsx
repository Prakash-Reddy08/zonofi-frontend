import { ICellEditorParams } from 'ag-grid-community';
import React, { SyntheticEvent } from 'react';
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
    if (isNaN(qtyNumber) || qtyNumber === oldQty) {
      props.stopEditing();
      return;
    }

    let finalQty = qtyNumber;

    // ✔ Convert pack to base UOM
    if (selectedUOM === additionalUOM && packSize) {
      finalQty = qtyNumber * packSize;
    }

    props.context.onQuantityBlur(finalQty, props.rowIndex);
    props.stopEditing();
  };

  return (
    <Autocomplete
      freeSolo
      disabled={!isEditable}
      options={options}
      value={selectedUOM ? `${rawNumber} ${selectedUOM}` : rawNumber}
      onInputChange={(_, newValue) => {
        const digits = newValue.replace(/[^0-9]/g, '');
        setRawNumber(digits);
        setSelectedUOM(null);
      }}
      onChange={(_, chosen) => {
        if (!chosen) return;
        if (chosen.endsWith(additionalUOM)) {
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
      openOnFocus
    />
  );
};
