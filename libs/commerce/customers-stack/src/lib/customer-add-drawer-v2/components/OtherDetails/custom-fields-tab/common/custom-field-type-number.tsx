import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText, ZoTooltip } from '@zonofi/zo-components';
import React from 'react';
import { AttributeOptionValue } from '../../../../types';

interface CustomFieldTypeNumberProps {
  id: string;
  value: string;
  displayName: string;
  description: string;
  min: number;
  max: number;
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
}

export const CustomFieldTypeNumber: React.FC<CustomFieldTypeNumberProps> = ({
  id,
  value,
  displayName,
  description,
  min,
  max,
  updateCustomFieldValue,
}) => {
  return (
    <ZoInputText
      name=""
      onBlur={() => {}}
      title={displayName}
      value={value}
      extraTitle={
        <ZoTooltip title={description} arrowDirection="right">
          <img src={SHARED_SVGS.InfoIconBlack} className="input-tooltip" />
        </ZoTooltip>
      }
      inputFieldProps={{
        onChange: (e) => {
          const value = e.target.value;
          updateCustomFieldValue(id, value);
        },
      }}
      customZoInputContinaerTitle={{
        fontSize: '12px',
      }}
      showIcon={description !== '' || description !== undefined}
      helperText={description && description}
      placeholder="Enter"
    />
  );
};
