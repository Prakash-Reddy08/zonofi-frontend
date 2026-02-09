import React from 'react';
import './input-wrapper.scss';

interface InputWrapperProps {
  icon?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export const InputWrapper: React.FC<InputWrapperProps> = ({
  icon,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div className="input-wrapper">
      {icon && (
        <span className="input-wrapper--icon">
          <img src={icon} width={24} height={24} />
        </span>
      )}

      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-wrapper--input font-medium"
      />
    </div>
  );
};
