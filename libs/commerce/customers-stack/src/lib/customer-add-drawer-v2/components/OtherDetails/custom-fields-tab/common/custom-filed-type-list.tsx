import React, { useState } from 'react';
import { AttributeOptionValue } from '../../../../types';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface CustomFieldTypeTextProps {
  id: string;
  value: string[];
  displayName: string;
  description: string;

  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[] | string[]
  ) => void;
}

export const CustomerFiledTypeList: React.FC<CustomFieldTypeTextProps> = ({
  id,
  value,
  description,
  displayName,
  updateCustomFieldValue,
}) => {
  const [listOptions, setListOptions] = useState<string[]>(value);
  const [inputText, setInputText] = useState<string>('');
  const AddList = () => {
    if (inputText?.length > 0) {
      const newList = [...listOptions, inputText];
      setListOptions(newList);
      updateCustomFieldValue(id, newList);
      setInputText('');
    }
  };
  const removeFromList = (each) => {
    const updatedList = listOptions.filter((listOp) => listOp !== each);

    setListOptions(updatedList);

    updateCustomFieldValue(id, updatedList);
    setInputText('');
  };
  return (
    <div className="customer-filed-type-list-main">
      <div className="custom-filed-type-list-container">
        <ZoInputText
          name=""
          onBlur={() => {}}
          title={displayName}
          value={inputText}
          inputFieldProps={{
            onChange: (e) => {
              setInputText(e?.target.value);
            },
            onKeyDown: (e) => {
              if (e?.key === 'Enter') {
                e.preventDefault();
                AddList();
              }
            },
          }}
          showIcon={description !== '' || description !== undefined}
          helperText={description && description}
          placeholder="Enter"
        />
        <ZoButton
          label="Add"
          className="custom-filed-type-list-container-button"
          style={{ marginTop: description !== '' ? '0px' : '20px' }}
          startIcon={<img src={SHARED_SVGS.AddCircle} width={16} height={16} />}
          onClick={() => {
            AddList();
          }}
        />
      </div>
      <div className="each-list-options-container">
        {listOptions?.map((each) => (
          <div className="each-list-options-container-each">
            <span className="e">{each}</span>
            <img
              src={SHARED_SVGS.closeBlackIcon}
              alt='"'
              width={16}
              height={16}
              onClick={() => {
                removeFromList(each);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
