import React, { useState, useEffect } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { ZoInputText, ZoButton } from '@zonofi/zo-components';
import {
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  getActiveTourTooltipIndex,
  getWorkspaces,
  dispatch,
  updateActiveTourTooltipIndex,
  getIsTourActive,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  updateShowChecklistCompletionModal,
} from '@zonofi/seller-rtk-store';
import { OtherDetails } from '../OtherDetails/OtherDetails';
import './CustomerForm.scss';
import {
  AttributeOptionValue,
  CompleteCustomerFormData,
  CustomerAttribute,
} from '../../types';
import {
  CustomBeacon,
  CustomSvg,
  SHARED_SVGS,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { updateTourProgress } from '@zonofi/seller-tour-stack';
import {
  emailValidate,
  isPhoneNumberValid,
  mobileNumberValidate,
  splitPhoneNumber,
} from '@zonofi/common';
import { digitCounts, i18nService } from '@zonofi/i18n';

interface CustomerFormProps {
  formData: CompleteCustomerFormData;
  setFormData: (data: CompleteCustomerFormData) => void;
  onSubmit: (formData: CompleteCustomerFormData) => void;
  onCancel: () => void;
  isLoading: boolean;
  isLoadingCustomer: boolean;
  isEdit: boolean;
  isSwitchOn: boolean;
  setIsSwitchOn: (value: boolean) => void;
  customFields: CustomerAttribute[];
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
  openCustomFieldsDrawer: () => void;
}

interface DivisionPropsDetails {
  code: string;
  name: string;
}

interface ValidationResult {
  error: boolean;
  message: string;
}

const validationResultInitialState: ValidationResult = {
  error: false,
  message: '',
};

interface CustomerDetailsValidation {
  name: ValidationResult;
  firmName: ValidationResult;
  mobile: ValidationResult;
  email: ValidationResult;
  code: ValidationResult;
}

const customerDetailsValidationInitialState: CustomerDetailsValidation = {
  name: validationResultInitialState,
  firmName: validationResultInitialState,
  mobile: validationResultInitialState,
  email: validationResultInitialState,
  code: validationResultInitialState,
};

export const CustomerForm: React.FC<CustomerFormProps> = ({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  isLoading,
  isLoadingCustomer,
  isEdit,
  isSwitchOn,
  setIsSwitchOn,
  customFields,
  updateCustomFieldValue,
  openCustomFieldsDrawer,
}) => {
  const navigate = useNavigate();
  const [isOtherDetailsOpen, setIsOtherDetailsOpen] = useState(false);
  const [selectedDivisions, setSelectedDivisions] = useState<{
    [key: number]: DivisionPropsDetails[];
  }>({});
  const [customerDetailsValidation, setCustomerDetailsValidation] =
    useState<CustomerDetailsValidation>(customerDetailsValidationInitialState);
  const [isFocused, setIsFocused] = useState(false);
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const workspaces = useAppSelector(getWorkspaces);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const isTourActive = useAppSelector(getIsTourActive);
  const countryCode = i18nService.getCurrentCountryCode();

  const digitCount = digitCounts[countryCode.toUpperCase()];

  const isHulkFlow =
    workspaces?.[0]?.isSelfService && workspaces?.[0]?.isSellerTeamOwner;

  useEffect(() => {
    if (selectedPrincipal?.sellerId) {
      listHeadDivisionAPI(selectedPrincipal.sellerId);
      listDivisionAPI({
        workspaceId: selectedPrincipal.sellerId,
        sortBy: 'createdDate',
      });
    }
  }, [selectedPrincipal?.sellerId]);

  const validationRules: Record<
    string,
    (value: any, state: typeof customerDetailsValidation) => ValidationResult
  > = {
    name: (val) => ({
      error: val.length === 0,
      message: 'Customer Name Required',
    }),
    firmName: (val) => ({
      error: val.length === 0,
      message: 'Company Name Required',
    }),
    mobile: (val) => {
      const validate = isPhoneNumberValid(val, countryCode);

      return {
        error: !validate,
        message: 'Invalid Phone Number',
      };
    },
    email: (val) => {
      const validate = emailValidate(val);
      return {
        error: !validate.success,
        message: validate.error ?? 'Invalid Email',
      };
    },
    code: (val) => ({
      error: val.length === 0,
      message: 'Customer Code Required',
    }),
  };

  const submitForm = () => {
    let hasErrors = false;
    const newValidationState: CustomerDetailsValidation = {
      ...customerDetailsValidation,
    };

    Object.keys(formData).forEach((key) => {
      if (validationRules[key]) {
        const value = formData[key as keyof CompleteCustomerFormData];
        if (isEdit && (key === 'mobile2' || key === 'mobile')) {
          hasErrors = false;
        } else {
          const validationResult = validationRules[key](
            value,
            customerDetailsValidation
          );
          newValidationState[key as keyof CustomerDetailsValidation] =
            validationResult;
          if (validationResult.error) {
            hasErrors = true;
          }
        }
      }
    });
    if (hasErrors) {
      setIsOtherDetailsOpen(false);
    }
    setCustomerDetailsValidation(newValidationState);

    if (!hasErrors) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (name: string, value: string) => {
    const validationResult = validationRules[name]?.(
      value,
      customerDetailsValidation
    ) || { error: false, message: '' };
    setCustomerDetailsValidation((prev) => ({
      ...prev,
      [name]: validationResult,
    }));
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const showCFAError = formData.division && formData.cfas?.length === 0;

  return !isOtherDetailsOpen ? (
    <div
      className={`joyride-${
        isEdit ? 'edit' : 'add'
      }-customer-drawer tour-customer-add-drawer tour-customer-edit-drawer`}
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div className="customer-form-header">
        <h2>{isEdit ? 'Edit customer' : 'Add new customer'}</h2>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          {!isEdit && isHulkFlow ? (
            <div
              className="primary-font-regular"
              style={{ position: 'relative' }}
            >
              <div
                className="create-customers-auto-fill-data semi-bold-14"
                style={{
                  cursor: 'pointer',
                  color:
                    isTourActive && currentTourStepIndex !== 9
                      ? '#32A7E8'
                      : '#8C8C8C',
                  marginRight: '16px',
                }}
                onClick={() => {
                  // handleInputChange('firmName', 'Zotok');
                  // handleInputChange('code', 'Zo100');
                  // handleInputChange('mobile', '9881217192');
                  if (isTourActive && currentTourStepIndex !== 9) {
                    setFormData({
                      ...formData,
                      firmName: 'Zotok',
                      code: 'Zo100',
                      mobile: '9881217192',
                      name: 'Zotok',
                    });
                    if (isTourActive && currentTourStepIndex === 8) {
                      dispatch(
                        updateActiveTourTooltipIndex(currentTourStepIndex + 1)
                      );
                    }
                  }
                }}
              >
                Auto Fill Data
              </div>
              {currentTourStepIndex === 8 && isTourActive && (
                <CustomBeacon style={{ top: 0, left: '-20%' }} />
              )}
            </div>
          ) : null}
          <Tooltip title="Close" arrow>
            <div
              style={{ cursor: 'pointer' }}
              className={`customer-add-drawer-close-button-wrapper`}
            >
              <CustomSvg
                svg={SHARED_SVGS.CloseIconNewComp}
                colors={{
                  fill: [4, 8, 9].includes(currentTourStepIndex)
                    ? '#8C8C8C'
                    : '#000',
                }}
                className={`customer-add-drawer-close-button ${
                  [4, 8, 9].includes(currentTourStepIndex) && isTourActive
                    ? 'customer-add-drawer-close-button-disabled'
                    : ''
                } tour-customer-drawer-close-icon`}
                onClick={() => {
                  if (isTourActive) {
                    ![4, 8, 9].includes(currentTourStepIndex) && onCancel();
                  } else {
                    onCancel();
                  }
                }}
              />
            </div>
          </Tooltip>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitForm();
        }}
        className="customer-form"
        style={{
          backgroundColor: 'rgb(236,242,247)',
          flex: 1,
          overflow: 'auto',
          paddingBottom: '100px',
        }}
      >
        <div style={{ backgroundColor: 'rgb(236,242,247)' }}>
          <div
            className="form-section"
            style={{
              margin: '16px',
              padding: '16px 16px .1px',
              borderRadius: 12,
              backgroundColor: 'white',
              marginBottom: '8px',
            }}
          >
            <h3>Basic details</h3>
            <p className="section-description">
              Fill in the key details to create the profile.
            </p>

            <div
              style={{
                marginBottom: 16,
              }}
            >
              <ZoInputText
                title="Company Name"
                required={true}
                placeholder="Company Name"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                showIcon={customerDetailsValidation['firmName'].error}
                error={customerDetailsValidation['firmName'].error}
                helperText={
                  customerDetailsValidation['firmName']?.error
                    ? customerDetailsValidation['firmName']?.message
                    : ''
                }
                helperTextProps={{
                  style: {
                    color: 'red',
                  },
                }}
                inputFieldProps={{
                  name: 'firmName',
                  value: formData.firmName,
                  onChange: (e: { target: { value: string } }) =>
                    handleInputChange('firmName', e.target.value),
                  style: {
                    textTransform: 'capitalize',
                  },
                }}
                name={''}
              />
            </div>
            <div
              style={{
                marginBottom: 16,
              }}
            >
              <ZoInputText
                title="Customer Name"
                required={true}
                placeholder="Customer Name"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                showIcon={customerDetailsValidation['name'].error}
                error={customerDetailsValidation['name'].error}
                helperText={
                  customerDetailsValidation['name']?.error
                    ? customerDetailsValidation['name']?.message
                    : ''
                }
                helperTextProps={{
                  style: {
                    color: 'red',
                  },
                }}
                inputFieldProps={{
                  name: 'name',
                  value: formData.name,
                  onChange: (e: { target: { value: string } }) =>
                    handleInputChange('name', e.target.value),
                  style: {
                    textTransform: 'capitalize',
                  },
                }}
                name={''}
              />
            </div>
            <div className="form-row" style={{ marginBottom: 16 }}>
              <div className="create-customer-mobile-number">
                <ZoInputText
                  title="Mobile Number 1"
                  inputVariant="phone"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  disabled={isEdit}
                  showIcon={customerDetailsValidation['mobile'].error}
                  error={customerDetailsValidation['mobile'].error}
                  helperText={
                    customerDetailsValidation['mobile']?.error
                      ? customerDetailsValidation['mobile']?.message
                      : ''
                  }
                  helperTextProps={{
                    style: {
                      color: 'red',
                    },
                  }}
                  inputFieldProps={{
                    name: 'mobile',
                    onChange: (e: { target: { value: string } }) => {
                      const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
                      if (value.length <= 15) {
                        // Allow only up to 10 digits
                        handleInputChange('mobile', value);
                      }
                    },
                    maxLength: digitCount, // Ensure no more than 10 digits
                  }}
                  required={true}
                  endAdornment={
                    <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                      {formData.mobile?.length}/{digitCount}
                    </span>
                  }
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  name="mobile"
                />
              </div>

              <ZoInputText
                title="Mobile Number 2"
                inputVariant="phone"
                placeholder="Mobile Number"
                value={formData.mobile2}
                disabled={isEdit}
                inputFieldProps={{
                  name: 'mobile2',
                  onChange: (e: { target: { value: string } }) => {
                    console.log('e.target.value', e.target.value.length);
                    const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
                    if (value.length <= 15) {
                      // Allow only up to 10 digits
                      handleInputChange('mobile2', value);
                    }
                  },
                  maxLength: digitCount,
                }}
                required={false}
                endAdornment={
                  <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                    {formData.mobile2?.length}/{digitCount}
                  </span>
                }
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                name="mobile2"
              />
            </div>
            <div
              style={{
                marginBottom: 16,
              }}
            >
              <ZoInputText
                title="Email"
                required={false}
                placeholder="Email"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                showIcon={customerDetailsValidation['email'].error}
                error={customerDetailsValidation['email'].error}
                helperText={
                  customerDetailsValidation['email']?.error
                    ? customerDetailsValidation['email']?.message
                    : ''
                }
                helperTextProps={{
                  style: {
                    color: 'red',
                  },
                }}
                inputFieldProps={{
                  name: 'email',
                  value: formData.email,
                  onChange: (e: { target: { value: string } }) =>
                    handleInputChange('email', e.target.value),
                }}
                name={''}
              />
            </div>
            <div className="form-row" style={{ marginBottom: 16 }}>
              <ZoInputText
                title="Customer Code"
                placeholder="Customer Code"
                disabled={isEdit}
                showIcon={customerDetailsValidation['code'].error}
                error={customerDetailsValidation['code'].error}
                helperText={
                  customerDetailsValidation['code']?.error
                    ? customerDetailsValidation['code']?.message
                    : ''
                }
                helperTextProps={{
                  style: {
                    color: 'red',
                  },
                }}
                inputFieldProps={{
                  name: 'code',
                  value: formData.code,
                  onChange: (e: { target: { value: string } }) =>
                    handleInputChange('code', e.target.value),
                  maxLength: 10,
                  style: {
                    textTransform: 'uppercase',
                  },
                }}
                required={true}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                name="code"
              />
            </div>
          </div>
        </div>
        <div
          className="other-details-button-container"
          style={{
            backgroundColor: 'rgb(236,242,247',
            padding: '0px 16px 16px 16px',
          }}
        >
          <button
            type="button"
            onClick={() => setIsOtherDetailsOpen(true)}
            className="other-details-button"
          >
            <div>
              <h3
                style={{
                  marginBottom: '0.25rem',
                  marginTop: 0,
                  fontWeight: 600,
                }}
              >
                Other details (Optional)
              </h3>
              <p>
                Click here to enter the customer shipping information and CFA's
                selection
              </p>
            </div>
            <ChevronRight className="chevron-icon" size={24} />
          </button>
        </div>
        <div style={{ height: '200px' }} />
        {showCFAError && (
          <div
            style={{
              color: '#DD360C',
              textAlign: 'center',
              padding: '0.5rem',
              position: 'absolute',
              bottom: '80px',
              width: '100%',
            }}
          >
            CFA selection in other details is required if division is selected
          </div>
        )}
        <div
          className="form-actions"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1rem',
            paddingLeft: '24px',
            paddingRight: '24px',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-around',
            zIndex: 99,
            margin: 0,
            width: '100%',
            boxSizing: 'border-box',
            backgroundColor: '#132c45',
          }}
        >
          <div style={{ width: '48%' }}>
            <ZoButton
              className="font-semiBold"
              style={{ width: '100%' }}
              label="Cancel"
              variant="secondaryDanger"
              size="medium"
              shape="squared"
              startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
              // endIcon={<ArrowForwardIcon />}
              onClick={() => {
                if (isTourActive) {
                  if (currentTourStepIndex === 4) {
                    dispatch(updateActiveTourTooltipIndex(6));
                  }
                  if ([8, 9].includes(currentTourStepIndex)) {
                    onCancel();
                    dispatch(
                      updateActiveTourTooltipIndex(currentTourStepIndex + 2)
                    );
                    dispatch(updateShowChecklistCompletionModal(1));
                  }
                  const checklistItemId = tourDataFromFirebase?.find(
                    (tour) => tour.order === activeChecklistItemIndex
                  )?.id;
                  checklistItemId && updateTourProgress(checklistItemId);
                } else {
                  onCancel();
                }
              }}
            />
          </div>
          <div style={{ position: 'relative', flex: 1, width: '48%' }}>
            <ZoButton
              className="customer-details-add-customer-button font-semiBold"
              style={{ width: '100%' }}
              label={
                isLoading
                  ? 'Adding...'
                  : isEdit
                  ? 'Update Customer'
                  : 'Add Customer'
              }
              variant="primary"
              size="medium"
              shape="squared"
              startIcon={isLoading ? null : <Check size={20} />}
              isLoading={isLoading}
              // disabled={isLoading || isLoadingProduct}
              onClick={() => {
                submitForm();
              }}
            />
            {[4, 9].includes(currentTourStepIndex) && isTourActive && (
              <CustomBeacon style={{ top: '10%', left: '50%' }} />
            )}
          </div>
        </div>
      </form>
    </div>
  ) : (
    <OtherDetails
      formData={formData}
      setFormData={setFormData}
      onClose={() => onCancel()}
      isEdit={isEdit}
      listDivisionAPIResponse={listDivisionAPIResponse}
      onBack={() => setIsOtherDetailsOpen(false)}
      onContinue={() => {
        setIsOtherDetailsOpen(false);
      }}
      setSelectedDivisions={setSelectedDivisions}
      selectedDivisions={selectedDivisions}
      isSwitchOn={isSwitchOn}
      isLoading={isLoading}
      setIsSwitchOn={setIsSwitchOn}
      submitForm={submitForm}
      customFields={customFields}
      updateCustomFieldValue={updateCustomFieldValue}
      openCustomFieldsDrawer={openCustomFieldsDrawer}
    />
  );
};
