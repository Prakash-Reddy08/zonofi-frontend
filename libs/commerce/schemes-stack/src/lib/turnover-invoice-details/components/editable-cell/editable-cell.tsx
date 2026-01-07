import React, { useEffect, useState } from 'react';
import { InvoiceItem } from '../../hooks';
import { ZoInputText } from '@zonofi/zo-components';

export const EditableCell = React.memo(
  ({
    rowId,
    field,
    value,
    updateItem,
  }: {
    rowId: string;
    field: keyof InvoiceItem;
    value: any;
    updateItem: (id: string, field: keyof InvoiceItem, value: any) => void;
  }) => {
    const [localVal, setLocalVal] = useState(value);

    useEffect(() => {
      if (localVal !== value) setLocalVal(value);
    }, [value]);

    return (
      <ZoInputText
        name=""
        onBlur={() => {
          updateItem(rowId, field, localVal);
        }}
        inputFieldProps={{
          value: localVal,
          onChange: (e) => {
            const inputValue = e.target.value;
            setLocalVal(inputValue);
          },
        }}
      />
    );
  }
);
