import { Drawer } from '@mui/material';
import React from 'react';
import './add-principal-user-modal.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { AddPrincipalFormSection } from './components/add-principal-form-section';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { SUPER_SVGS } from '../assets';
import { useAddPrincipalUser } from './useAddPrincipalUser';
import { Check } from 'lucide-react';
import { ToastComponent } from '@zonofi/seller-design-system';
import { digitCounts, i18nService } from '@zonofi/i18n';
import { getPhoneMaxLength } from '@zonofi/common';
interface AddPrincipalUserModalProps {
  onClose: () => void;
  isOpen: {
    isOpen: boolean;
    text: 'New' | 'Edit';
  };
  principalUserId?: string;
}
export const AddPrincipalUserModal: React.FC<AddPrincipalUserModalProps> = ({
  onClose,
  isOpen,
  principalUserId = '',
}) => {
  const {
    showAddressFields,
    setShowAddressFields,
    states,
    gstToggle,
    setGstToggle,
    categories,
    industries,
    accountStatusOption,
    formData,
    errors,
    handleInputChange,
    verifyGst,
    submitForm,
    showOtherIndustryField,
    createPrincipalUserAPIResponse,
    setFormData,
    initialFormData,
  } = useAddPrincipalUser({ onClose, principalUserId, isOpen });

  const errorTextStyle = { color: '#e53935' };

  return (
    <Drawer
      open={isOpen?.isOpen}
      onClose={() => {
        onClose();
        setFormData(initialFormData);
        setGstToggle(false); // Reset form data when modal is closed
      }}
      anchor="right"
      //   PaperProps={{
      //     sx: {
      //       width: '35%',
      //       height: '100vh',
      //       overflowX: 'hidden',
      //       zIndex: 999999,
      //       backgroundColor: 'none',
      //     },
      //   }}
      className="add-principal-modal"
    >
      <div className="add-principal-modal-header">
        <div className="add-principal-modal-header-left primary-font-semibold">
          {isOpen?.text === 'New' ? 'Add' : 'Edit'} Principal User (
          {isOpen?.text !== 'New' && formData.companyName})
        </div>
        <div className="add-principal-modal-header-right">
          <SHARED_SVGS.CloseGrey onClick={onClose} />
        </div>
      </div>
      <div className="add-principal-modal-body">
        <AddPrincipalFormSection
          heading="GST Details"
          subHeading="Enable if the customer is having GSTIN"
          showSwitchButton={true}
          onToggleSwitchButton={(val) => setGstToggle(val)}
          switchButtonCurrentState={gstToggle}
        >
          {gstToggle ? (
            <>
              <div className="add-principal-user-modal-gstin">
                <ZoInputText
                  title={'GST Number'}
                  name={'gstin'}
                  required={true}
                  value={formData.gstin}
                  onBlur={() => {}}
                  focusInput={true}
                  customZoInputContainerStyle={{
                    flex: 1,
                  }}
                  inputFieldProps={{
                    name: 'gstin',
                    value: formData.gstin,
                    onChange: (e: { target: { value: string } }) => {
                      setFormData({ ...formData, gstVerified: false });
                      handleInputChange('gstin', e.target.value);
                    },
                    maxLength: 15,
                  }}
                  showIcon
                  endAdornment={
                    <span className="add-principal-user-modal-gstin-count primary-font-regular">
                      {formData?.gstin?.length}/15
                    </span>
                  }
                  startAdornment={<img src={SUPER_SVGS.GSTDoc} alt="" />}
                  error={!!errors.gstin}
                  helperText={errors.gstin}
                  helperTextProps={{ style: errorTextStyle }}
                />
                <ZoButton
                  label={formData.gstVerified ? 'Verified' : 'Verify'}
                  style={{ width: 'max-content' }}
                  onClick={verifyGst}
                  disabled={
                    formData?.gstin?.length !== 15 || formData.gstVerified
                  }
                  variant={'primary'}
                />
              </div>
              {formData.gstVerified && formData.validTill && (
                <div className="add-principal-user-modal-gstin-validtill primary-font-regular">
                  Valid Till: {formData.validTill}
                </div>
              )}
            </>
          ) : null}
        </AddPrincipalFormSection>
        <AddPrincipalFormSection
          heading="Company Details"
          subHeading="Provide customers registered company information."
        >
          <ZoInputText
            title="Company Name"
            placeholder="Enter Company Name"
            onBlur={() => {}}
            required={true}
            startAdornment={<img src={SUPER_SVGS.CompanyIcon} alt="" />}
            inputFieldProps={{
              name: 'companyName',
              placeholder: 'Enter Company Name',
              onChange: (e: { target: { value: string } }) => {
                handleInputChange('companyName', e.target.value);
              },
              value: formData.companyName,
              required: true,
            }}
            disabled={formData.gstVerified}
            showIcon
            error={!!errors.companyName}
            name="companyName"
            helperText={errors.companyName}
            helperTextProps={{ style: errorTextStyle }}
          />
          <ZoInputText
            title="Trade Name"
            name="tradeName"
            onBlur={() => {}}
            startAdornment={<img src={SUPER_SVGS.Store} alt="" />}
            inputFieldProps={{
              name: 'tradeName',
              placeholder: 'Enter Trade Name',
              onChange: (e: { target: { value: string } }) => {
                handleInputChange('tradeName', e.target.value);
              },
              value: formData.tradeName,
            }}
            showIcon
            error={!!errors.tradeName}
            helperText={
              errors.tradeName ||
              "Ex: Registered name is 'abc' but the brand name can be 'xyz'."
            }
            helperTextProps={{ style: errors.tradeName ? errorTextStyle : {} }}
          />
          <div className="principal-user-other-details-select-with-error">
            <ZoSelect
              title="Account Status"
              value={formData.accountStatus}
              placeholder="Account Status"
              onSelectValue={(val: string) => {
                handleInputChange('accountStatus', val);
              }}
              options={accountStatusOption.map((category) => ({
                label: category.title,
                value: category.title,
              }))}
            />
            {/* {!!errors.businessCategory && (
              <div className="other-details-error primary-font-regular">
                <img src={SHARED_SVGS.InputInfoError} alt="info" />{' '}
                {errors.businessCategory}
              </div>
            )} */}
          </div>

          {/* <ZoInputText
            title="Company Code"
            name="companyCode"
            required
            onBlur={() => {}}
            startAdornment={<img src={SHARED_SVGS.BusinessCard} alt="" />}
            inputFieldProps={{
              name: 'companyCode',
              placeholder: 'Enter Company Code',
              onChange: (e: { target: { value: string } }) => {
                handleInputChange('companyCode', e.target.value);
              },
              value: formData.companyCode,
              required: true,
            }}
            showIcon
            error={!!errors.companyCode}
            helperText={errors.companyCode}
            helperTextProps={{ style: errorTextStyle }}
          /> */}
          <div className="divider" />
          <div
            className="company-address-toggler primary-font-semibold"
            onClick={() => setShowAddressFields((prev) => !prev)}
          >
            Company Address
            <img
              src={SUPER_SVGS.ArrowDown}
              alt=""
              className={`company-address-toggler-icon ${
                showAddressFields ? 'rotate' : ''
              }`}
            />
          </div>
          {showAddressFields && (
            <>
              <ZoInputText
                title="Address"
                name="addressLine1"
                onBlur={() => {}}
                startAdornment={<img src={SUPER_SVGS.Location} alt="" />}
                inputFieldProps={{
                  name: 'addressLine1',
                  placeholder: 'Enter Address',
                  onChange: (e: { target: { value: string } }) => {
                    handleInputChange('addressLine1', e.target.value);
                  },
                  value: formData.addressLine1,
                }}
                error={!!errors.addressLine1}
                helperText={errors.addressLine1}
                helperTextProps={{ style: errorTextStyle }}
              />
              <div className="add-principal-user-city-state">
                <ZoInputText
                  name="city"
                  title="City"
                  placeholder="City"
                  value={formData.city}
                  onBlur={() => {}}
                  inputFieldProps={{
                    value: formData.city,
                    onChange: (e: { target: { value: string } }) => {
                      handleInputChange('city', e.target.value);
                    },
                  }}
                  error={!!errors.city}
                  helperText={errors.city}
                  helperTextProps={{ style: errorTextStyle }}
                />
                <ZoSelect
                  title="State"
                  value={formData.state}
                  placeholder="State"
                  onSelectValue={(val: string) => {
                    handleInputChange('state', val);
                  }}
                  options={states}
                  // helperText={errors.state}
                  // helperTextProps={{ style: errorTextStyle }}
                />
              </div>
              <ZoInputText
                title="Pin Code"
                placeholder="500081"
                value={formData.pinCode}
                onBlur={() => {}}
                inputFieldProps={{
                  value: formData.pinCode,
                  onChange: (e: { target: { value: string } }) => {
                    handleInputChange('pinCode', e.target.value);
                  },
                }}
                endAdornment={
                  <span className="pin-code primary-font-regular">
                    {formData?.pinCode?.length}/6
                  </span>
                }
                name="pinCode"
                error={!!errors.pinCode}
                showIcon
                helperText={errors.pinCode}
                helperTextProps={{ style: errorTextStyle }}
              />
            </>
          )}
        </AddPrincipalFormSection>
        <AddPrincipalFormSection
          heading="Contact Details"
          subHeading="Get started by entering the principal user details you want to create."
        >
          <ZoInputText
            name="contactName"
            title="Contact Name"
            placeholder="Enter Contact Name"
            value={formData.contactName}
            required={true}
            onBlur={() => {}}
            inputFieldProps={{
              required: true,
              name: 'contactName',
              value: formData.contactName,
              onChange: (e: { target: { value: string } }) => {
                handleInputChange('contactName', e.target.value);
              },
            }}
            error={!!errors.contactName}
            showIcon
            helperText={errors.contactName}
            helperTextProps={{ style: errorTextStyle }}
          />
          <ZoInputText
            name="mobileNumber"
            title="Mobile Number"
            inputVariant="phone"
            placeholder="Enter Mobile Number"
            value={formData.mobileNumber}
            onBlur={(val) => {
              handleInputChange('mobileNumber', val);
            }}
            required={true}
            inputFieldProps={{
              required: true,
              name: 'mobileNumber',
              type: 'number',
              onChange: (e: { target: { value: string } }) => {
                const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
                if (value.length <= 15) {
                  // Allow only up to 10 digits
                  handleInputChange('mobileNumber', value);
                }
              },
              maxLength: getPhoneMaxLength(), // Ensure no more than 10 digits
            }}
            endAdornment={
              <span className="phone-number primary-font-regular">
                {formData.mobileNumber.length}/{getPhoneMaxLength()}
              </span>
            }
            error={!!errors.mobileNumber}
            showIcon
            helperText={
              errors.mobileNumber ||
              'This mobile number will be set for seller account login.'
            }
            helperTextProps={{
              style: errors.mobileNumber ? errorTextStyle : {},
            }}
          />
          <ZoInputText
            name="email"
            title="Email"
            placeholder="Enter Email"
            value={formData.email}
            onBlur={() => {}}
            inputFieldProps={{
              required: true,
              name: 'email',
              value: formData.email,
              onChange: (e: { target: { value: string } }) => {
                handleInputChange('email', e.target.value);
              },
            }}
            error={!!errors.email}
            showIcon
            helperText={
              errors.email ||
              'This email id will be set for seller account login.'
            }
            helperTextProps={{ style: errors.email ? errorTextStyle : {} }}
          />
        </AddPrincipalFormSection>

        <AddPrincipalFormSection
          heading="Other Details"
          subHeading="Enable if the customer is having GSTIN"
        >
          <div className="principal-user-other-details-select-with-error">
            <ZoSelect
              title="Business Category"
              required
              value={formData.businessCategory}
              placeholder="Select Category"
              onSelectValue={(val: string) => {
                handleInputChange('businessCategory', val);
              }}
              options={categories.map((category) => ({
                label: category.title,
                value: category.title,
                subValue: category.description,
              }))}
            />
            {!!errors.businessCategory && (
              <div className="other-details-error primary-font-regular">
                <img src={SHARED_SVGS.InputInfoError} alt="info" />{' '}
                {errors.businessCategory}
              </div>
            )}
          </div>
          <div className="principal-user-other-details-select-with-error">
            <ZoSelect
              title="Industry"
              required
              value={formData.industry}
              placeholder="Select Industry"
              onSelectValue={(val: string) => {
                handleInputChange('industry', val);
              }}
              options={industries.map((industry) => ({
                label: industry.title,
                value: industry.title,
                subValue: industry.description,
              }))}
            />
            {!!errors.industry && (
              <div className="other-details-error primary-font-regular">
                <img src={SHARED_SVGS.InputInfoError} alt="info" />{' '}
                {errors.industry}
              </div>
            )}
          </div>
          {showOtherIndustryField && (
            <ZoInputText
              name="otherIndustry"
              placeholder="Enter Custom Industry Name"
              value={formData.otherIndustry}
              onBlur={() => {}}
              inputFieldProps={{
                required: true,
                name: 'otherIndustry',
                value: formData.otherIndustry,
                onChange: (e: { target: { value: string } }) => {
                  handleInputChange('otherIndustry', e.target.value);
                },
              }}
              error={!!errors.otherIndustry}
              showIcon
              helperText={errors.otherIndustry}
              helperTextProps={{ style: errorTextStyle }}
            />
          )}
          <div
            className="principal-user-other-details-trial"
            onClick={() => {
              setFormData((prev) => ({
                ...prev,
                isTrialDataNeeded: !prev.isTrialDataNeeded,
              }));
            }}
          >
            <img
              src={
                formData.isTrialDataNeeded
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.CheckBoxDefault
              }
              alt="info"
            />
            <div className="primary-font-regular">
              Add trail data &#40;Products, Customers, CFA, Division,
              Category&#41; to this customer.
            </div>
          </div>
        </AddPrincipalFormSection>
      </div>
      <div className="add-principal-modal-footer">
        <ZoButton
          className="font-semiBold"
          style={{ width: '48%' }}
          label="Cancel"
          variant="secondaryDanger"
          size="medium"
          shape="squared"
          startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
          onClick={onClose}
        />
        <ZoButton
          className="customer-details-add-customer-button font-semiBold"
          style={{ width: '48%' }}
          label={`${isOpen?.text === 'New' ? 'Add' : 'Edit'} Principal User`}
          variant="primary"
          size="medium"
          shape="squared"
          startIcon={<Check size={20} />}
          isLoading={createPrincipalUserAPIResponse?.isLoading}
          disabled={createPrincipalUserAPIResponse?.isLoading}
          onClick={submitForm}
        />
      </div>
      <ToastComponent />
    </Drawer>
  );
};
