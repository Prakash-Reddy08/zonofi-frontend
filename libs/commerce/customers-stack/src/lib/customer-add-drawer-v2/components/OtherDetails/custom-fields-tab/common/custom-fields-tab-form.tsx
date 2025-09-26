import { SHARED_SVGS } from '@zonofi/shared';
import {
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
  ZoTooltip,
} from '@zonofi/zo-components';
import React from 'react';
import { AttributeOptionValue, CustomerAttribute } from '../../../../types';
import { FieldTypeEnum } from './interface';
import { CustomFieldTypeText } from './custom-field-type-text';
import { CustomFieldTypeNumber } from './custom-field-type-number';
import { CustomFieldTypeDropdown } from './custom-field-type-dropdown';
import { CustomFieldTypeCheckbox } from './custom-field-type-checkbox';
import { CustomFieldTypeDate } from './custom-field-type-date';
import { CustomFieldTypeTime } from './custom-field-type-time';
import { CustomerFiledTypeList } from './custom-filed-type-list';

interface CustomFieldsTabFormProps {
  customFields: CustomerAttribute[];
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[] | string[]
  ) => void;
  openCustomFieldsDrawer: () => void;
}

export const CustomFieldsTabForm: React.FC<CustomFieldsTabFormProps> = ({
  customFields,
  updateCustomFieldValue,
  openCustomFieldsDrawer,
}) => {
  return (
    <div className="custom-fields-tab-form primary-font-regular">
      <div className="custom-fields-tab-form-warning">
        <img
          src={SHARED_SVGS.InfoIconBlack}
          alt=""
          className="custom-fields-tab-form-warning-icon"
        />
        <span className="custom-fields-tab-form-warning-text">
          To edit custom fields{' '}
          <span onClick={openCustomFieldsDrawer} className="text-btn">
            click here
          </span>
        </span>
      </div>
      <div className="custom-fields-tab-form-body">
        {customFields?.map((item: CustomerAttribute) => {
          switch (item?.fieldType) {
            case FieldTypeEnum.TEXT:
              return (
                <CustomFieldTypeText
                  id={item?.id || ''}
                  displayName={item?.displayName || ''}
                  description={item?.description || ''}
                  pattern={item?.pattern || ''}
                  value={item?.value as string}
                  updateCustomFieldValue={updateCustomFieldValue}
                />
              );
            case FieldTypeEnum.NUMBER:
              return (
                <CustomFieldTypeNumber
                  id={item?.id || ''}
                  value={(item?.value as string) || ''}
                  displayName={item?.displayName || ''}
                  description={item?.description || ''}
                  min={item?.min || 0}
                  max={item?.max || 0}
                  updateCustomFieldValue={updateCustomFieldValue}
                />
              );
            case FieldTypeEnum.PICKLIST:
              return (
                <CustomFieldTypeDropdown
                  id={item?.id || ''}
                  value={(item?.value as string) || ''}
                  displayName={item?.displayName || ''}
                  description={item?.description || ''}
                  options={
                    item?.attributeOptions?.map((option) => ({
                      optionId: option?.optionId || '',
                      optionValue: option?.textOptionValue || '',
                      isSelected: false,
                    })) || []
                  }
                  updateCustomFieldValue={updateCustomFieldValue}
                />
              );
            case FieldTypeEnum.MULTI_PICKLIST:
              return (
                <CustomFieldTypeCheckbox
                  id={item?.id || ''}
                  value={(item?.value as AttributeOptionValue[]) || []}
                  displayName={item?.displayName || ''}
                  description={item?.description || ''}
                  updateCustomFieldValue={updateCustomFieldValue}
                  customFields={customFields}
                />
              );
            case FieldTypeEnum.DATE:
              return (
                <CustomFieldTypeDate
                  id={item?.id || ''}
                  value={(item?.value as string) || ''}
                  displayName={item?.displayName || ''}
                  updateCustomFieldValue={updateCustomFieldValue}
                />
              );
            case FieldTypeEnum.LIST:
              return (
                <CustomerFiledTypeList
                  id={item?.id || ''}
                  value={(item?.value as string[]) || []}
                  displayName={item?.displayName || ''}
                  description={item?.description || ''}
                  updateCustomFieldValue={updateCustomFieldValue}
                />
              );
            case FieldTypeEnum.TIME:
              return (
                <CustomFieldTypeTime
                  id={item?.id || ''}
                  value={(item?.value as string) || ''}
                  displayName={item?.displayName || ''}
                  timeFormat={item?.timeFormat}
                  updateCustomFieldValue={updateCustomFieldValue}
                />
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};
