import { isNaN } from 'lodash';
import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';

interface InvoiceInputProps {
  initialVal: string;
  onChange: (val: string) => any;
  maxVal: string;
  focused: boolean;
}

export const ChatActionCreateInvoiceInput: React.FC<InvoiceInputProps> = ({
  initialVal,
  onChange,
  maxVal,
  focused,
}) => {
  const ref = useRef(null);
  const [value, setValue] = useState(initialVal ? initialVal : '0');

  useEffect(() => {
    if (focused) {
      ref.current.focus();
    } else {
      ref.current.blur();
    }
  }, [focused]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <input
        style={{
          padding: 10,
          width: 60,
          borderRadius: 6,
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: '#4481B480',
          textAlign: 'center',
        }}
        ref={ref}
        value={value}
        onChange={(e) => {
          if (!isNaN(Number(e.target.value))) {
            setValue(e?.target.value);
          }
        }}
        onFocus={() => {
          if (value === '0') {
            setValue(maxVal);
          }
        }}
        onBlur={() => {
          console.log('onBlur triggered');
          if (Number(value) <= Number(maxVal)) {
            onChange(value);
          } else {
            setValue(maxVal);
          }
        }}
      />
    </div>
  );
};
