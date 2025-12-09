import { ZoInputText } from '@zonofi/zo-components';
import { useEffect, useState } from 'react';

export const MappingInputRow = ({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (val: string) => void;
  error: boolean;
}) => {
  const [localValue, setLocalValue] = useState(value || '');

  // Sync with parent if parent value changes externally
  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleBlur = () => {
    if (localValue !== value) {
      onChange(localValue);
    }
  };

  return (
    <ZoInputText
      name=""
      placeholder="Enter"
      onBlur={handleBlur} // Only triggers parent re-render here
      inputFieldProps={{
        value: localValue,
        placeholder: 'Enter',
        onChange: (e) => setLocalValue(e.target.value), // Fast local update
        style: {
          fontSize: 13,
        },
      }}
      error={error}
      helperText={error ? 'This is a required field' : ''}
      helperTextProps={{ style: { color: 'red' } }}
    />
  );
};
