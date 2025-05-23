import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface CustomFieldsDrawerEmptyStateProps {
  onClick: () => void;
}

export const CustomFieldsDrawerEmptyState: React.FC<
  CustomFieldsDrawerEmptyStateProps
> = ({ onClick }) => {
  return (
    <div className="custom-fields-drawer-empty-state">
      <img
        src={SHARED_PNGS.NoCustomFieldsImage}
        alt=""
        className="empty-state-image"
      />
      <div className="empty-state-text">
        <span className="empty-state-text-heading primary-font-semibold">
          No Custom Fields Added Yet
        </span>
        <span className="empty-state-text-subheading primary-font-regular">
          Start by adding fields to capture additional customer details like
          zone, payment terms, or distributor type.
        </span>
      </div>
      <ZoButton
        onClick={onClick}
        label={'Add New'}
        startIcon={<img src={SHARED_SVGS.IconPlus} />}
        className="empty-state-btn"
      />
    </div>
  );
};
