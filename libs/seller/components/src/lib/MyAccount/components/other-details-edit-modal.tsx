import React from 'react';
import { Modal } from './modal';
import { ZoSelect } from '@zonofi/zo-components';
import {
  currencyOptionsNew,
  languageOptionsNew,
  timeZoneOptions,
} from '../constants';
import './other-details-edit-modal.scss';
interface otherDetails {
  timeZone: string;
  currency: string;
  language: string;
}

interface OtherDetailsEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  details: otherDetails;
  setDetails: React.Dispatch<React.SetStateAction<otherDetails>>;
  isSaving?: boolean;
}
export const OtherDetailsEditModal: React.FC<OtherDetailsEditModalProps> = ({
  isOpen,
  onClose,
  onSave,
  details,
  setDetails,
  isSaving,
}) => {
  return (
    <Modal
      header="Edit Other Details"
      isOpen={isOpen}
      onClose={onClose}
      primaryBtnText="Save"
      secondaryBtnText="Cancel"
      onSecondaryClick={onClose}
      onPrimaryClick={onSave}
      isLoading={isSaving}
    >
      <div className="other-details-2-cols">
        <ZoSelect
          title="Currency"
          options={currencyOptionsNew.map((i) => ({
            value: i.value,
            label: i.label,
          }))}
          value={
            currencyOptionsNew.find((i) => i.value === details.currency)
              ?.label || details.currency
          }
          onSelectValue={(selectedValue) => {
            setDetails({ ...details, currency: selectedValue });
          }}
          placeholder="Select Currency"
          disabled={true} // Enable or disable as needed
          required={false}
        />
        <ZoSelect
          title="Time Zone"
          options={timeZoneOptions.map((option) => ({
            value: option,
            label: option,
          }))}
          value={details.timeZone}
          onSelectValue={(selectedValue) => {
            setDetails({ ...details, timeZone: selectedValue });
          }}
          placeholder="Select Time Zone"
        />
        <ZoSelect
          title="Language"
          options={languageOptionsNew.map((option) => ({
            value: option.value,
            label: option?.label,
          }))}
          value={details.language}
          onSelectValue={(selectedValue) => {
            setDetails({ ...details, language: selectedValue });
          }}
          placeholder="Select Language"
        />
      </div>
    </Modal>
  );
};
