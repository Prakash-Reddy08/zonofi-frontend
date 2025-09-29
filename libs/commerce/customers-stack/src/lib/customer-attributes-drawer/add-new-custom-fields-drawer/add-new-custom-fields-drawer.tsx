import { Drawer } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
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
import { Toast } from '@zonofi/seller-design-system';
import { isEmpty } from 'lodash';

interface AddNewCustomFieldsDrawerProps {
  onCloseAddNew: () => void;
  onCloseDrawer: () => void;
  editDetails: {
    id: string;
    type: 'create' | 'edit';
  };
  setToastObj: (val: { displayToast: boolean; toastMessage: string }) => void;
}

export const AddNewCustomFieldsDrawer: React.FC<
  AddNewCustomFieldsDrawerProps
> = ({ onCloseAddNew, onCloseDrawer, editDetails, setToastObj }) => {
  const {
    onClickSave,
    fieldTypes,
    isDisplayNameHover,
    isDescriptionHover,
    setIsDisplayNameHover,
    setIsDescriptionHover,
    errorToast,
    setErrorToast,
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
    onCloseDrawer: onCloseAddNew,
    editDetails: editDetails,
    setToastObj: setToastObj,
  });

  const renderFieldType = () => {
    switch (customFieldsFormData.fieldType.label) {
      case 'Text':
        return (
          <FieldTypeText
            customFieldsFormData={customFieldsFormData}
            updateFieldProps={updateFieldProps}
            customFieldsFormErrors={customFieldsFormErrors}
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
            onClick={onCloseAddNew}
          />
          <span className="add-new-custom-fields-drawer-header-left-text primary-font-semibold">
            {editDetails?.type === 'create'
              ? 'Add New Custom Field'
              : 'Update Custom Field'}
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
            error={
              isEmpty(customFieldsFormData.displayName.trim()) &&
              customFieldsFormErrors.displayName?.isError
            }
            showIcon={
              isEmpty(customFieldsFormData.displayName.trim()) &&
              customFieldsFormErrors.displayName?.isError
            }
            helperText={
              isEmpty(customFieldsFormData.displayName.trim())
                ? customFieldsFormErrors.displayName?.errorMsg
                : ''
            }
            extraTitle={
              <ZoTooltip
                title={'This will appear as a field label'}
                arrowDirection="right"
              >
                <div
                  className="input-tooltip"
                  onMouseEnter={() => {
                    setIsDisplayNameHover(true);
                  }}
                  onMouseLeave={() => {
                    setIsDisplayNameHover(false);
                  }}
                >
                  <CustomSvg
                    svg={SHARED_SVGS.InfoIconComponent}
                    colors={{
                      fill: isDisplayNameHover ? '#32a7e8' : '#000000',
                    }}
                  />
                </div>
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
                <div
                  className="input-tooltip"
                  onMouseEnter={() => {
                    setIsDescriptionHover(true);
                  }}
                  onMouseLeave={() => {
                    setIsDescriptionHover(false);
                  }}
                >
                  <CustomSvg
                    svg={SHARED_SVGS.InfoIconComponent}
                    colors={{
                      fill: isDescriptionHover ? '#32a7e8' : '#000000',
                    }}
                  />
                </div>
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
            value={customFieldsFormData?.fieldType?.label}
            startAdornment={<customFieldsFormData.fieldType.icon />}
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
      <Toast
        open={errorToast.toastOpen}
        setToast={() =>
          setErrorToast({
            ...errorToast,
            toastTitle: '',
            toastMsg: '',
            toastOpen: false,
          })
        }
        title={errorToast.toastTitle}
        description={errorToast.toastMsg}
        toastType={errorToast.toastType}
      />
    </div>
  );
};
