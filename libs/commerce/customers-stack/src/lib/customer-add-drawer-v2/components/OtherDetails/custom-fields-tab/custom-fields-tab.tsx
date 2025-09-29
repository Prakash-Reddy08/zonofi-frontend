import React from 'react';
import { CustomFieldsTabForm } from './common';
import './custom-fields-tab.scss';
import { AttributeOptionValue, CustomerAttribute } from '../../../types';

interface CustomFieldsTabProps {
  customFields: CustomerAttribute[];
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[] | string[]
  ) => void;
  openCustomFieldsDrawer: () => void;
}

export const CustomFieldsTab: React.FC<CustomFieldsTabProps> = ({
  customFields,
  updateCustomFieldValue,
  openCustomFieldsDrawer,
}) => {
  return (
    <CustomFieldsTabForm
      customFields={customFields}
      updateCustomFieldValue={updateCustomFieldValue}
      openCustomFieldsDrawer={openCustomFieldsDrawer}
    />
  );
};
