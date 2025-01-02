import React from 'react';
import './input-place-holder.scss';
interface InputPlaceHolderProps {
  label: string;
  value?: string;
  required?: boolean;
  emptyMessage?: string;
}
export const InputPlaceHolder: React.FC<InputPlaceHolderProps> = ({
  label,
  value,
  required,
  emptyMessage,
}) => {
  return (
    <div className="placeholder-wrapper primary-font-regular">
      <div className="placeholder-label">
        {label}
        {required && <span className="required">*</span>}
      </div>
      <div className={`placeholder-value ${!value ? 'no-value' : ''}`}>
        {value || emptyMessage}
      </div>
    </div>
  );
};
