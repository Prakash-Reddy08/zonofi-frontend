import { ICellEditorParams } from 'ag-grid-community';
import React, { SyntheticEvent } from 'react';
import { Autocomplete, InputBase } from '@mui/material';

export const QtyEditor: React.FC<ICellEditorParams & { context: any }> = (
  props
) => {
  const { baseUOM, additionalUOM, productVariantId, oldQty, packSize } =
    props.data;
  const [val, setVal] = React.useState(
    props.value != null ? String(props.value || '') : ''
  );

  const inputRef = React.useRef<HTMLInputElement>(null);
  const isEditable = !!productVariantId;

  const onChange = (e: SyntheticEvent<Element, Event>, value: any) => {
    const newValue = value.replace(/[^0-9]/g, '');
    setVal(newValue);
  };

  const onBlur = () => {
    const newQty = Number(val || 0);

    // 🔥 trigger quantity API just like original QtyInputField
    if (!isNaN(newQty) && newQty !== oldQty) {
      props.context.onQuantityBlur(newQty, props.rowIndex);
    }

    props.stopEditing();
  };

  React.useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  return (
    <Autocomplete
      disabled={!isEditable}
      className="primary-font-regular"
      options={[`${val} ${baseUOM}`, `${val} ${additionalUOM}`]}
      value={val}
      onInputChange={(_, newValue) => setVal(newValue)}
      onChange={onChange}
      onBlur={onBlur}
      openOnFocus
      slotProps={{
        paper: {
          sx: {
            fontSize: '14px',
          },
        },
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          onBlur();
        }
        if (e.key === 'Escape') {
          props.stopEditing();
        }
      }}
      renderInput={(params) => (
        <InputBase
          autoFocus
          inputRef={params.InputProps.ref}
          inputProps={params.inputProps}
          sx={{
            width: '100%',
            border: 'none',
            fontSize: 14,
          }}
          className="primary-font-regular"
        />
      )}
      sx={{
        width: '100%',
      }}
    />
  );
};
