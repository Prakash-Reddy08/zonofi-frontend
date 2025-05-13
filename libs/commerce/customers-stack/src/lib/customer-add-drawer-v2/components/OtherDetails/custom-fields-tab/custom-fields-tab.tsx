import React from 'react';
import { CustomFieldsTabForm } from './common';
import './custom-fields-tab.scss';
import { AttributeOptionValue, CustomerAttribute } from '../../../types';

interface CustomFieldsTabProps {
  customFields: CustomerAttribute[];
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
}

export const CustomFieldsTab: React.FC<CustomFieldsTabProps> = ({
  customFields,
  updateCustomFieldValue,
}) => {
  return (
    <div className="custom-fields-tab">
      <CustomFieldsTabForm
        customFields={customFields}
        updateCustomFieldValue={updateCustomFieldValue}
      />
      <div style={{ height: '100px' }} />
    </div>
  );
};
