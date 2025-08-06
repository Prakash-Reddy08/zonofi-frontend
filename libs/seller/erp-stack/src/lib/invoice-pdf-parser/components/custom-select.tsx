import React from 'react';
import { ZoButton, ZoSelect } from '@zonofi/zo-components';
import './custom-select.scss';
import { SHARED_SVGS } from '@zonofi/shared';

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
  extractedValue?: string;
  onEditClick?: () => void;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  required = false,
  value,
  options,
  placeholder = 'Select',
  onSelectValue,
  color,
  extractedValue,
  onEditClick,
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
        {extractedValue || 'Extracted Value'}
        {extractedValue && (
          <ZoButton
            onClick={() => {
              onEditClick?.();
            }}
            startIcon={
              <img src={SHARED_SVGS.EditIconBlack} width={16} alt="" />
            }
            variant={'secondary'}
            label={''}
            style={{
              border: 'none',
              width: 'max-content',
              height: 'max-content',
              padding: '4px',
            }}
          />
        )}
      </div>
    </div>
  );
};

export default CustomSelect;
