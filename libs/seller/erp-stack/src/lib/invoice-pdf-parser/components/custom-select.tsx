import React from 'react';
import { ZoSelect } from '@zonofi/zo-components';
import './custom-select.scss';

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps {
  label: string;
  required?: boolean;
  value: string;
  options: Option[];
  placeholder?: string;
  onSelectValue: (value: string) => void;
  color: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  required = false,
  value,
  options,
  placeholder = 'Select',
  onSelectValue,
  color,
}) => {
  return (
    <div className="custom-select-container">
      <label className="custom-select-label primary-font-semibold">
        <span className="dot" style={{ backgroundColor: color }}></span>
        {label}
        {required && <span className="required">*</span>}
      </label>

      <ZoSelect
        placeholder={placeholder}
        options={options}
        value={value}
        onSelectValue={(val: string) => onSelectValue(val)}
      />
      <div className="custom-select-extracted primary-font-regular">
        Extracted Value
      </div>
    </div>
  );
};

export default CustomSelect;
