import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import './editable-footer-field.scss';

interface EditableFooterFieldProps {
  value: string;
  isEditable: boolean;
  onClick: () => void;
}

export const EditableFooterField: React.FC<EditableFooterFieldProps> = ({
  value,
  isEditable,
  onClick,
}) => {
  if (!isEditable) {
    return null;
  }

  return (
    <div
      className="editable-footer-field editable"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <img src={SHARED_SVGS.EditBlackIcon} alt="Edit" className="edit-icon" />
    </div>
  );
};
