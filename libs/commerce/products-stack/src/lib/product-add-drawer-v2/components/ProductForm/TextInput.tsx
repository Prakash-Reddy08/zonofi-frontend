import React from 'react';

interface TextInputProps {
  label: string | React.ReactElement;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  type?: string;
  required?: boolean;
  helperText?: string;
  prefix?: string;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false,
  helperText,
  prefix
}) => {
  return (
    <div className="form-field">
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <div className={`input-wrapper ${prefix ? 'has-prefix' : ''}`}>
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input
          type={type}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          required={required}
        />
      </div>
      {helperText && <p className="helper-text">{helperText}</p>}
    </div>
  );
};