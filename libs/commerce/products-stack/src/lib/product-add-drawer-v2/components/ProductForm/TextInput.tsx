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
  maxLength?: number;
  showCharCount?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false,
  helperText,
  prefix,
  maxLength,
  showCharCount = false,
}) => {
  return (
    <div className="form-field">
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <div
        className={`input-wrapper ${prefix ? 'has-prefix' : ''}`}
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input
          type={type}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          required={required}
          maxLength={maxLength}
        />
        {showCharCount && maxLength && (
          <span className="character-count">
            {value?.length || 0}/{maxLength}
          </span>
        )}
      </div>
      {helperText && <p className="helper-text">{helperText}</p>}
    </div>
  );
};
