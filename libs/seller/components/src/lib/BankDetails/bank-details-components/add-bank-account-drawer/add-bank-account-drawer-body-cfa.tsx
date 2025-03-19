import React from 'react';
import { BankDetails, CFAOption } from '../common/interface';
import { ZoSelect } from '@zonofi/zo-components';

interface AddBankAccountDrawerBodyCfaProps {
  cfaOptions: CFAOption[];
  selectedCfaOption: CFAOption;
  handleBankDetailsChange: (field: keyof BankDetails, value: any) => void;
  addBankDetailsData: BankDetails;
}

export const AddBankAccountDrawerBodyCfa: React.FC<
  AddBankAccountDrawerBodyCfaProps
> = ({
  cfaOptions,
  selectedCfaOption,
  handleBankDetailsChange,
  addBankDetailsData,
}) => {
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
      <ZoSelect
        options={cfaOptions?.map((item) => {
          return {
            value: item?.name,
            label: item?.label,
          };
        })}
        value={addBankDetailsData?.cfa?.label}
        onSelectValue={(selectedValue) => {
          const selectedObject = cfaOptions?.find(
            (item) => item.name === selectedValue
          );
          if (selectedObject) {
            handleBankDetailsChange('cfa', selectedObject); // Pass the full object
          }
        }}
        placeholder={'ALL'}
      />
    </div>
  );
};
