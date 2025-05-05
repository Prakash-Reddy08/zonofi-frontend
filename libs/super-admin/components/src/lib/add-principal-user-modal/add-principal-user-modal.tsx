import { Drawer } from '@mui/material';
import React from 'react';
import './add-principal-user-modal.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { AddPrincipalFormSection } from './components/add-principal-form-section';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { SUPER_SVGS } from '../assets';
import { useAddPrincipalUser } from './useAddPrincipalUser';
import { Check } from 'lucide-react';
interface AddPrincipalUserModalProps {
  onClose: () => void;
  isOpen: boolean;
}
export const AddPrincipalUserModal: React.FC<AddPrincipalUserModalProps> = ({
  onClose,
  isOpen,
}) => {
  const {
    showAddressFields,
    setShowAddressFields,
    states,
    gstToggle,
    setGstToggle,
    categories,
    industries,
  } = useAddPrincipalUser();
  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: 'none',
        },
      }}
      className="add-principal-modal"
    >
      <div className="add-principal-modal-header">
        <div className="add-principal-modal-header-left primary-font-semibold">
          Add Principal User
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
            <div className="add-principal-user-modal-gstin">
              <ZoInputText
                title={'GSTIN'}
                name={'gstin'}
                required={true}
                value={''}
                onBlur={() => {}}
                focusInput={true}
                customZoInputContainerStyle={{
                  flex: 1,
                }}
                inputFieldProps={{
                  name: 'gstin',
                  value: '',
                  onChange: (e: { target: { value: string } }) => {
                    const regex = /^[0-9A-Za-z]{0,15}$/;
                    //   if (regex.test(e.target.value)) {
                    //     onUpdateValue('gstin', e.target.value?.toUpperCase());
                    //   }
                  },
                  maxLength: 15,
                }}
                endAdornment={
                  <span className="add-principal-user-modal-gstin-count primary-font-regular">
                    {0}/15
                  </span>
                }
              />
              <ZoButton
                label={'Verify'}
                style={{ width: 'max-content' }}
                onClick={() => {}}
              />
            </div>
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
              onChange: () => {},
              required: true,
            }}
            name=""
          />
          <ZoInputText
            title="Trade Name"
            name=""
            onBlur={() => {}}
            startAdornment={<img src={SUPER_SVGS.Store} alt="" />}
            inputFieldProps={{
              name: 'tradeName',
              placeholder: 'Enter Trade Name',
              onChange: () => {},
            }}
            helperText="Ex: Registered name is “abc” but the brand name can be “xyz”."
          />
          <ZoInputText
            title="Company Code"
            name=""
            required
            onBlur={() => {}}
            startAdornment={<img src={SHARED_SVGS.BusinessCard} alt="" />}
            inputFieldProps={{
              name: 'companyCode',
              placeholder: 'Enter Company Code',
              onChange: () => {},
              required: true,
            }}
          />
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
                name=""
                onBlur={() => {}}
                startAdornment={<img src={SUPER_SVGS.Location} alt="" />}
                inputFieldProps={{
                  name: 'addressLine1',
                  placeholder: 'Enter Address Line 1',
                  onChange: () => {},
                }}
              />
              <div className="add-principal-user-city-state">
                <ZoInputText
                  name="city"
                  title="City"
                  placeholder="City"
                  value={''}
                  onBlur={() => {}}
                  inputFieldProps={{
                    value: '',
                    onChange: (e: { target: { value: string } }) => {},
                  }}
                />
                <ZoSelect
                  title="State"
                  value={''}
                  placeholder="State"
                  onSelectValue={(val: string) => {}}
                  options={states}
                />
              </div>
              <ZoInputText
                title="Pin Code"
                placeholder="500081"
                value={''}
                onBlur={() => {}}
                inputFieldProps={{
                  value: '',
                  onChange: (e: { target: { value: string } }) => {
                    const newValue = e.target.value;
                    //   if (/^\d{0,6}$/.test(newValue)) {

                    //   }
                  },
                }}
                endAdornment={
                  <span className="pin-code primary-font-regular">{0}/6</span>
                }
                name=""
              />
            </>
          )}
        </AddPrincipalFormSection>
        <AddPrincipalFormSection
          heading="Contact Details"
          subHeading="Get started by entering the principal user details you want to create."
        >
          <ZoInputText
            name=""
            title="Contact Name"
            placeholder="Enter Contact Name"
            value={''}
            required={true}
            onBlur={() => {}}
            inputFieldProps={{
              required: true,
              name: 'contactName',
              value: '',
              onChange: (e: { target: { value: string } }) => {},
            }}
          />
          <ZoInputText
            name=""
            title="Mobile Number"
            placeholder="Enter Mobile Number"
            value={''}
            required={true}
            onBlur={() => {}}
            startAdornment={'+91'}
            inputFieldProps={{
              required: true,
              name: 'mobileNumber',
              type: 'number',
              value: '',
              onChange: (e: { target: { value: string } }) => {},
            }}
            endAdornment={
              <span className="phone-number primary-font-regular">{0}/10</span>
            }
            helperText="This mobile number will be set for seller account login."
          />
          <ZoInputText
            name=""
            title="Email"
            placeholder="Enter Email"
            value={''}
            required={true}
            onBlur={() => {}}
            inputFieldProps={{
              required: true,
              name: 'email',
              value: '',
              onChange: (e: { target: { value: string } }) => {},
            }}
            helperText="This email id will be set for seller account login."
          />
        </AddPrincipalFormSection>

        <AddPrincipalFormSection
          heading="Other Details"
          subHeading="Enable if the customer is having GSTIN"
        >
          <ZoSelect
            title="Business Category"
            required
            value={''}
            placeholder="Select Category"
            onSelectValue={(val: string) => {}}
            options={categories.map((category) => ({
              label: category.title,
              value: category.title,
              subValue: category.description,
            }))}
          />
          <ZoSelect
            title="Industry"
            required
            value={''}
            placeholder="Select Industry"
            onSelectValue={(val: string) => {}}
            options={industries.map((industry) => ({
              label: industry.title,
              value: industry.title,
              subValue: industry.description,
            }))}
          />
          <ZoInputText
            name=""
            placeholder="Enter Custom Industry Name"
            value={''}
            onBlur={() => {}}
            inputFieldProps={{
              required: true,
              name: 'otherIndustry',
              value: '',
              onChange: (e: { target: { value: string } }) => {},
            }}
          />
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
          // endIcon={<ArrowForwardIcon />}
          onClick={onClose}
        />
        <ZoButton
          className="customer-details-add-customer-button font-semiBold"
          style={{ width: '48%' }}
          label={'Add Principal User'}
          variant="primary"
          size="medium"
          shape="squared"
          startIcon={<Check size={20} />}
          // isLoading={isLoading}
          // disabled={isLoading || isLoadingProduct}
          onClick={() => {
            //   submitForm(formData);
          }}
        />
      </div>
    </Drawer>
  );
};
