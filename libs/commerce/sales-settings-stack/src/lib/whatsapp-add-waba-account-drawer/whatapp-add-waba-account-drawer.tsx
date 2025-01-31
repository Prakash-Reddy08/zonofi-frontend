import React from 'react';
import { Spinner } from '@zonofi/commerce-common';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { IncorrectCredsSnackbar } from './components/incorrect-credentials-error';
import {
  DrawerWrapperNew,
  option,
  ZoButton,
  ZoInputText,
  ZoSelect,
} from '@zonofi/zo-components';
import './whatsapp-add-waba-account-drawer.scss';
import { WabaConnectionStatus } from './components/waba-connection-status/waba-connection-status'; 
export interface WabaAccountDetails {
  projectId: string;
  mobileNumber: number;
  password: string;
  email: string;
}

interface WhatappAddWabaAccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  width: string;
  options: option[];
  handleConnect: () => void;
  handleCreate: () => void;
  handleShowError: () => void;
  isSuccess: boolean;
  value: string;
  showError: boolean;
  disabled: boolean;
  isLoading: boolean;
  onChange: (key: string, val: any) => void;
  wabaAccountDetails: WabaAccountDetails;
}

export const WhatsappAddWabaAccountDrawer: React.FC<
  WhatappAddWabaAccountDrawerProps
> = ({
  isOpen,
  onClose,
  options,
  handleConnect,
  handleCreate,
  handleShowError,
  showError,
  isSuccess,
  value,
  disabled,
  isLoading,
  onChange,
  wabaAccountDetails,
}) => {
  const [showPassword, setShowPassword] = React.useState<boolean>(false);

  const handlePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'56%'}>
      <div className="add-waba-account-drawer">
        <div className="add-waba-account-drawer-header">
          <span className="add-waba-account-drawer-header-name font-primary-semibold">
            Connect/Add WABA Account
          </span>
          <img
            src={Z_SVGS.DrawerClose}
            alt="close-drawer"
            width={16}
            height={16}
            onClick={onClose}
          />
        </div>
        {!isSuccess ? (
          <div className="add-waba-account-drawer-body">
            <span className="add-waba-account-drawer-body-heading font-primary-semibold">
              Connect To Existing WABA Account
            </span>
            <span className="add-waba-account-drawer-body-subHeading font-primary">
              Please provide your existing WABA credentials Below
            </span>
            <div className="add-waba-account-drawer-body-input">
              <div className="add-waba-account-drawer-body-select-container">
                <ZoSelect
                  title="Service Provider"
                  options={options}
                  required={true}
                  disabled={disabled}
                  placeholder="Redington"
                  onSelectValue={() => {}}
                  value={value}
                  customInputStyle={{
                    width: '100%',
                    backgroundColor: disabled ? '#F0F0F0' : '#FFFFFF',
                  }}
                />
              </div>
              <ZoInputText
                title="Project ID"
                name="projectID"
                onBlur={() => {}}
                required={true}
                placeholder="companyname@email.com"
                inputFieldProps={{
                  name: 'projectId',
                  value: wabaAccountDetails?.projectId || '',
                  onChange: (e) => onChange('projectId', e.target.value),
                  type: 'text',
                }}
              />
            </div>
            <span className="add-waba-account-drawer-body-subHeading font-primary">
              Provide Your Login Details
            </span>

            <div className="add-waba-account-drawer-body-input">
              <ZoInputText
                title="Mobile Number"
                name="mobileNumber"
                onBlur={() => {}}
                required={true}
                inputFieldProps={{
                  name: 'mobileNumber',
                  value: wabaAccountDetails?.mobileNumber || '',
                  onChange: (e) => onChange('mobileNumber', e.target.value),
                  type: 'number',
                  maxLength: 10,
                  minLength: 10,
                }}
                placeholder="mobile"
              />
              <ZoInputText
                title="Email ID"
                name="emailID"
                onBlur={() => {}}
                required={true}
                inputFieldProps={{
                  name: 'emailID',
                  value: wabaAccountDetails?.email || '',
                  onChange: (e) => onChange('email', e.target.value),
                  type: 'email',
                }}
                placeholder="companyname@email.com"
              />
            </div>
            <div className="add-waba-account-drawer-body-input" style={{width: '49%'}}>
              <ZoInputText
                title="Password"
                name="password"
                onBlur={() => {}}
                required={true}
                placeholder="Enter Your Password"
                inputFieldProps={{
                  type: showPassword ? 'text' : 'password',
                  onChange: (e) => onChange('password', e.target.value),
                  value: wabaAccountDetails?.password || '',
                }}
                showIcon={true}
                endAdornment={
                  <img
                    src={showPassword ? Z_SVGS.Eye : Z_SVGS.Hide}
                    alt="showPassword"
                    onClick={handlePasswordVisibility}
                  />
                }
              />
            </div>
            {isLoading && (
              <div className="add-waba-account-drawer-body-loading-container-main">
                <div className="add-waba-account-drawer-body-loading-container">
                  {/* <LoadingSpinner size="small" color="#32A7E8" /> */}
                  <Spinner color="#32A7E8" size="small" />
                  <span className="add-waba-account-drawer-body-loading-container-text font-primary">
                    Verifying Details
                  </span>
                </div>
                <div className="add-waba-account-drawer-body-loading-container">
                  <Spinner color="#32A7E8" size="small" />
                  {/* <LoadingSpinner size="small" color="#32A7E8" /> */}
                  <span className="add-waba-account-drawer-body-loading-container-text font-primary">
                    Genrating Auth Key
                  </span>
                </div>
              </div>
            )}
            {showError && (
              <IncorrectCredsSnackbar errorTxt="Provided user name or password is incorrect." />
            )}
            <div className="add-waba-account-drawer-body-button-container">
              <ZoButton
                className="font-primary-semibold"
                label="Connect Account"
                onClick={handleConnect}
                // isLoading={isLoading}
                style={{
                  width: '21%',
                  alignItems: 'center',
                  textAlign: 'center',
                  borderRadius: '4px',
                  backgroundColor: '#32A7E8',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
              />
              <span className="add-waba-account-drawer-body-button-text1 font-primary">
                Or
              </span>
              <div
                className="add-waba-account-drawer-body-button-text2 font-primary-semibold"
                onClick={handleCreate}
              >
                Create Project
              </div>
            </div>
          </div>
        ) : (
          <WabaConnectionStatus onClose={onClose} />
        )}
      </div>
    </DrawerWrapperNew>
  );
};
