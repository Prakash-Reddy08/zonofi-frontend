import React from 'react';

interface TextAreaProps {
  label: string | React.ReactElement;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  maxLength?: number;
  required?: boolean;
  helperText?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  name,
  value,
  onChange,
  maxLength,
  required = false,
  helperText,
}) => {
  return (
    <div className="form-field">
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        maxLength={maxLength}
        required={required}
      />
      {maxLength && (
        <div className="character-count">
          {value.length}/{maxLength}
        </div>
      )}
      {helperText && <p className="helper-text">{helperText}</p>}
    </div>
  );
};
