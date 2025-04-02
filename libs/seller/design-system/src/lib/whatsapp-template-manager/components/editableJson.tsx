import React, { useEffect, useState } from 'react';
import { JsonEditor } from 'json-edit-react';
import { OnChangeFunction } from 'json-edit-react';
import { Button } from '@mui/material';

interface JsonEditorComponentProps {
  setUpdateJson: any;
  updateJson: any;
  disableEdit: boolean;
  onSave?: () => void;
}

const JsonEditorComponent: React.FC<JsonEditorComponentProps> = ({
  setUpdateJson,
  updateJson,
  disableEdit = false,
  onSave,
}) => {
  const onChange: OnChangeFunction = ({ currentValue, newValue, name }) => {
    if (name === 'name' || name === 'id') {
      return currentValue;
    }
    return newValue;
  };

  return (
    <>
      <JsonEditor
        data={updateJson}
        setData={setUpdateJson}
        restrictEdit={disableEdit}
        restrictTypeSelection={disableEdit}
        restrictDelete={disableEdit}
        restrictAdd={disableEdit}
        restrictDrag={disableEdit}
        viewOnly={disableEdit}
        onChange={onChange}
        className={'json-editor-component'}
        collapse={false}
      />
      {!disableEdit && (
        <Button
          variant="contained"
          onClick={onSave}
          className="primary-font-regular"
          sx={{
            boxShadow: 'none',
            marginTop: '5px',
            padding: '12px 16px',
            boxSizing: 'border-box',
            borderRadius: '4px',
            fontSize: '14px',
            lineHeight: '20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white',
            backgroundColor: '#32a7e8',
          }}
        >
          Save Changes
        </Button>
      )}
    </>
  );
};

export default JsonEditorComponent;
