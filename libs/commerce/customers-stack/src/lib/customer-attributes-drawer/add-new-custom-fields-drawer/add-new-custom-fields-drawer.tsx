import { Drawer } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  ZoButton,
  ZoInputText,
  ZoSelect,
  ZoTooltip,
} from '@zonofi/zo-components';
import React from 'react';
import './add-new-custom-fields-drawer.scss';
import {
  FieldTypeCheckbox,
  FieldTypeDate,
  FieldTypeDropdown,
  FieldTypeNumber,
  FieldTypeText,
  FieldTypeTime,
} from './common';
import { useAddNewCustomFields } from './hooks/use-add-new-custom-fields';

interface AddNewCustomFieldsDrawerProps {
  onCloseDrawer: () => void;
  editDetails: {
    id: string;
    type: 'create' | 'edit';
  };
}

export const AddNewCustomFieldsDrawer: React.FC<
  AddNewCustomFieldsDrawerProps
> = ({ onCloseDrawer, editDetails }) => {
  const {
    onClickSave,
    fieldTypes,
    isAttributeBeingAdded,
    updateFormData,
    updateFieldProps,
    customFieldsFormData,
    customFieldsFormErrors,
    handleAddDropdownOption,
    handleEditDropdownOption,
    handleDeleteDropdownOption,
    handleClearAllDropdownOptions,
    handleDropdownDragEnd,
    handleAddCheckboxOption,
    handleEditCheckboxOption,
    handleDeleteCheckboxOption,
    handleClearAllCheckboxOptions,
    handleCheckboxDragEnd,
  } = useAddNewCustomFields({
    onCloseDrawer: onCloseDrawer,
    editDetails: editDetails,
  });

  const renderFieldType = () => {
    switch (customFieldsFormData.fieldType.label) {
      case 'Text':
        return (
          <FieldTypeText
            customFieldsFormData={customFieldsFormData}
            updateFieldProps={updateFieldProps}
          />
        );
      case 'Number':
        return (
          <FieldTypeNumber
            customFieldsFormData={customFieldsFormData}
            updateFieldProps={updateFieldProps}
          />
        );
      case 'Time':
        return (
          <FieldTypeTime
            customFieldsFormData={customFieldsFormData}
            updateFieldProps={updateFieldProps}
          />
        );
      case 'Date':
        return (
          <FieldTypeDate
            customFieldsFormData={customFieldsFormData}
            updateFieldProps={updateFieldProps}
          />
        );
      case 'Dropdown':
        return (
          <FieldTypeDropdown
            customFieldsFormData={customFieldsFormData}
            updateFieldProps={updateFieldProps}
            handleDragEnd={handleDropdownDragEnd}
            handleAddOption={handleAddDropdownOption}
            handleEditOption={handleEditDropdownOption}
            handleDeleteOption={handleDeleteDropdownOption}
            handleClearAllOptions={handleClearAllDropdownOptions}
          />
        );
      case 'Checkbox':
        return (
          <FieldTypeCheckbox
            customFieldsFormData={customFieldsFormData}
            updateFieldProps={updateFieldProps}
            handleDragEnd={handleCheckboxDragEnd}
            handleAddOption={handleAddCheckboxOption}
            handleEditOption={handleEditCheckboxOption}
            handleDeleteOption={handleDeleteCheckboxOption}
            handleClearAllOptions={handleClearAllCheckboxOptions}
          />
        );
      default:
        return null;
    }
  };
  return (
    <div className="add-new-custom-fields-drawer primary-font-regular">
      <div className="add-new-custom-fields-drawer-header">
        <div className="add-new-custom-fields-drawer-header-left">
          <img
            src={SHARED_SVGS.LeftArrowIcon}
            alt=""
            className="add-new-custom-fields-drawer-header-left-back-btn"
            onClick={onCloseDrawer}
          />
          <span className="add-new-custom-fields-drawer-header-left-text primary-font-semibold">
            Add New Custom Field
          </span>
        </div>
        <div className="add-new-custom-fields-drawer-header-right">
          <img
            src={SHARED_SVGS.closeBlackIcon}
            alt=""
            className="add-new-custom-fields-drawer-header-right-close"
            onClick={onCloseDrawer}
          />
        </div>
      </div>
      <div className="add-new-custom-fields-drawer-body">
        <div className="add-new-custom-fields-drawer-body-warning">
          <img
            src={SHARED_SVGS.InfoIconBlack}
            alt=""
            className="add-new-custom-fields-drawer-body-warning-icon"
          />
          <span className="add-new-custom-fields-drawer-body-warning-text">
            Once saved, this field will appear under the ‘Other Details’ section
            when adding a customer.
          </span>
        </div>
        <div className="add-new-custom-fields-drawer-body-details">
          <div className="add-new-custom-fields-drawer-body-details-header">
            <span className="add-new-custom-fields-drawer-body-details-header-heading primary-font-semibold">
              Details
            </span>
            <span className="add-new-custom-fields-drawer-body-details-header-subheading">
              Define the label and description for the custom field
            </span>
          </div>
          <ZoInputText
            name="displayName"
            title="Display Name"
            onBlur={() => {}}
            required={true}
            value={customFieldsFormData.displayName}
            error={customFieldsFormErrors.displayName?.isError}
            showIcon={customFieldsFormErrors.displayName?.isError}
            helperText={customFieldsFormErrors.displayName?.errorMsg}
            extraTitle={
              <ZoTooltip
                title={'This will appear as a field label'}
                arrowDirection="right"
              >
                <img
                  src={SHARED_SVGS.InfoIconBlack}
                  className="input-tooltip"
                />
              </ZoTooltip>
            }
            inputFieldProps={{
              name: 'displayName',
              value: customFieldsFormData.displayName,
              onChange: (e) => {
                const value = e.target.value;
                updateFormData('displayName', value);
              },
            }}
          />
          <ZoInputText
            name="description"
            title="Description"
            onBlur={() => {}}
            value={customFieldsFormData.description}
            extraTitle={
              <ZoTooltip
                title={'Guide users on what to enter'}
                arrowDirection="right"
              >
                <img
                  src={SHARED_SVGS.InfoIconBlack}
                  className="input-tooltip"
                />
              </ZoTooltip>
            }
            inputFieldProps={{
              name: 'description',
              value: customFieldsFormData.description,
              onChange: (e) => {
                const value = e.target.value;
                updateFormData('description', value);
              },
            }}
          />
        </div>
        <div className="add-new-custom-fields-drawer-body-fieldtype">
          <div className="add-new-custom-fields-drawer-body-fieldtype-header">
            <span className="add-new-custom-fields-drawer-body-fieldtype-header-heading primary-font-semibold">
              Field Type
            </span>
            <span className="add-new-custom-fields-drawer-body-fieldtype-header-subheading">
              Select the type of data this field will accept
            </span>
          </div>
          <ZoSelect
            options={fieldTypes}
            value={customFieldsFormData.fieldType.label}
            onSelectValue={(val) => {
              const selectedFieldType = fieldTypes.find(
                (opt) => opt.value === val
              );
              updateFormData('fieldType', selectedFieldType);
            }}
            placeholder={''}
          />
          {renderFieldType()}
        </div>
      </div>
      <div className="add-new-custom-fields-drawer-footer">
        <ZoButton
          label={'Cancel'}
          onClick={onCloseDrawer}
          startIcon={<img src={SHARED_SVGS.CloseRed} />}
          className="add-new-custom-fields-drawer-footer-cancel"
        />
        <ZoButton
          label={'Save'}
          onClick={() => {
            onClickSave();
          }}
          isLoading={isAttributeBeingAdded}
          startIcon={<img src={SHARED_SVGS.CheckWhiteIcon} />}
          className="add-new-custom-fields-drawer-footer-save"
        />
      </div>
    </div>
  );
};
