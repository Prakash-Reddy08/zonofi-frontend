import { Autocomplete, TextField } from '@mui/material';
import React from 'react';
import { CFAOption } from '../common/interface';

interface AddBankAccountDrawerBodyCfaProps {
  cfaOptions: CFAOption[];
  selectedCfaOptions: CFAOption[];
  handleCfaSelection: (_event: any, newValue: CFAOption[]) => void;
}

export const AddBankAccountDrawerBodyCfa: React.FC<
  AddBankAccountDrawerBodyCfaProps
> = ({ cfaOptions, selectedCfaOptions, handleCfaSelection }) => {
  return (
    <div className="add-bank-account-drawer-body-cfa">
      <div className="add-bank-account-drawer-body-cfa-text">
        <span className="add-bank-account-drawer-body-cfa-text-heading primary-font-semibold">
          {`Add CFA (Optional)`}
        </span>
        <span className="add-bank-account-drawer-body-cfa-text-subheading primary-font-regular">
          Add CFA to this Bank Details
        </span>
      </div>
      {/* <Autocomplete
        renderInput={(params) => <TextField {...params} />}
        options={cfaOptions}
        sx={{
          height: 36,
        }}
      /> */}
      <Autocomplete
        options={cfaOptions}
        value={selectedCfaOptions[0]}
        getOptionLabel={(option) => option.label}
        onChange={(_event, newValue) => handleCfaSelection(_event, [newValue])}
        renderInput={(params) => <TextField {...params} label="Select CFA" />}
      />
    </div>
  );
};
