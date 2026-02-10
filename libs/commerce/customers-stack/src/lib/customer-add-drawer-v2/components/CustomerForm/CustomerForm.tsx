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
  updateTourProgress,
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
import {
  emailValidate,
  getPhoneMaxLength,
  splitPhoneNumber,
} from '@zonofi/common';
import { i18nService } from '@zonofi/i18n';

interface CustomerFormProps {
  formData: CompleteCustomerFormData;
  setFormData: (data: CompleteCustomerFormData) => void;
  onSubmit: (formData: CompleteCustomerFormData) => void;
  onCancel: () => void;
  isLoading: boolean;
  isEdit: boolean;
  isSwitchOn: boolean;
  setIsSwitchOn: (value: boolean) => void;
  customFields: CustomerAttribute[];
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[] | string[]
  ) => void;
  openCustomFieldsDrawer?: () => void;
  isParsingCustomer?: boolean;
  selectedCountryMobile1?: any;
  selectedCountryMobile2?: any;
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
  mobile2: ValidationResult;
  email: ValidationResult;
  code: ValidationResult;
}

const customerDetailsValidationInitialState: CustomerDetailsValidation = {
  name: validationResultInitialState,
  firmName: validationResultInitialState,
  mobile: validationResultInitialState,
  mobile2: validationResultInitialState,
  email: validationResultInitialState,
  code: validationResultInitialState,
};

const CustomerFormSkeleton = () => {
  return (
    <div className="customer-form">
      <div className="form-section" style={{ padding: '16px' }}>
        <div className="skeleton skeleton-text-sm" />
        <div className="skeleton skeleton-text-md" />

        {/* fields */}
        {[1, 2].map((i) => (
          <div className="form-field" key={i}>
            <div className="skeleton skeleton-text-sm" />
            <div className="skeleton skeleton-input" />
          </div>
        ))}

        {/* row */}
        <div className="form-row">
          {[1, 2].map((i) => (
            <div className="form-field" key={i}>
              <div className="skeleton skeleton-text-sm" />
              <div className="skeleton skeleton-input" />
            </div>
          ))}
        </div>

        {/* email */}
        <div className="form-field">
          <div className="skeleton skeleton-text-sm" />
          <div className="skeleton skeleton-input" />
        </div>
      </div>

      {/* other details */}
      <div style={{ padding: '0 16px', flex: 1 }}>
        <div className="skeleton" style={{ height: 72, borderRadius: 12 }} />
      </div>

      {/* footer */}
      <div
        className="form-actions"
        style={{ paddingRight: '24px', paddingLeft: '24px' }}
      >
        <div className="skeleton skeleton-button" />
        <div className="skeleton skeleton-button" />
      </div>
    </div>
  );
};

export const CustomerForm: React.FC<CustomerFormProps> = ({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  isLoading,
  isEdit,
  isSwitchOn,
  setIsSwitchOn,
  customFields,
  isParsingCustomer = false,
  updateCustomFieldValue = () => {},
  openCustomFieldsDrawer = () => {},
  selectedCountryMobile1,
  selectedCountryMobile2,
}) => {
  const [isOtherDetailsOpen, setIsOtherDetailsOpen] = useState(false);
  const [selectedDivisions, setSelectedDivisions] = useState<{
    [key: number]: DivisionPropsDetails[];
  }>({});
  const [customerDetailsValidation, setCustomerDetailsValidation] =
    useState<CustomerDetailsValidation>(customerDetailsValidationInitialState);
  const [isFocused, setIsFocused] = useState(false);
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [listHeadDivisionAPI] = useLazyGetHeadDivisionsQuery();

  const workspaces = useAppSelector(getWorkspaces);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const isTourActive = useAppSelector(getIsTourActive);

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

  // Helper function to validate phone number with specific country
  const validatePhoneWithCountry = (
    phoneValue: string,
    selectedCountry: any
  ): ValidationResult => {
    if (!phoneValue) {
      return { error: false, message: '' };
    }

    if (!selectedCountry) {
      return { error: true, message: 'Country not selected' };
    }

    const phoneData = splitPhoneNumber(phoneValue);
    const mobileNumber =
      phoneData.dialCode === selectedCountry.dial_code
        ? phoneData.phone
        : phoneValue;

    // Temporarily set i18nService to this country for validation
    const currentDialCode = i18nService.getCurrentDialCode();
    i18nService.setCurrentDialCode(selectedCountry.dial_code);
    const expectedLength = getPhoneMaxLength();
    i18nService.setCurrentDialCode(currentDialCode);

    const isValid = mobileNumber.length === expectedLength;

    return {
      error: !isValid,
      message: isValid
        ? ''
        : `Invalid Phone Number (must be ${expectedLength} digits)`,
    };
  };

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
      if (!val) {
        return { error: true, message: 'Mobile Number Required' };
      }
      return validatePhoneWithCountry(val, selectedCountryMobile1);
    },
    mobile2: (val) => {
      if (!val) {
        return { error: false, message: '' };
      }
      return validatePhoneWithCountry(val, selectedCountryMobile2);
    },
    email: (val) => {
      if (!val) {
        return { error: false, message: '' };
      }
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
          // For edit mode, still validate but with proper country context
          const validationResult = validationRules[key](
            value,
            customerDetailsValidation
          );
          newValidationState[key as keyof CustomerDetailsValidation] =
            validationResult;
          if (validationResult.error && key === 'mobile') {
            // Mobile is required, so error counts
            hasErrors = true;
          }
          // mobile2 errors don't block submission if it's optional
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
    ) || {
      error: false,
      message: '',
    };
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

  if (isParsingCustomer) {
    return <CustomerFormSkeleton />;
  }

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
          {!isEdit && isHulkFlow && isTourActive ? (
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
                  name="mobileNumber"
                  title="Mobile Number 1"
                  inputVariant="phone"
                  inputType="number"
                  placeholder="Mobile Number"
                  value={formData.mobile}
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
                  onBlur={(value) => {
                    handleInputChange('mobile', value);
                  }}
                  required={true}
                />
              </div>

              <ZoInputText
                title="Mobile Number 2"
                inputVariant="phone"
                placeholder="Mobile Number"
                value={formData.mobile2}
                required={false}
                onFocus={() => setIsFocused(true)}
                onBlur={(value) => {
                  if (value) {
                    handleInputChange('mobile2', value);
                  }
                }}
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
          <div style={{ width: '48%' }}>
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
