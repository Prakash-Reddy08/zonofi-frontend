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
  wabaId: string;
  wabaType: string;
}

interface WhatappAddWabaAccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  width: string;
  options: option[];
  wabaTypeOptions: option[];
  handleConnect: () => void;
  handleCreate: () => void;
  isSuccess: boolean;
  value: string;
  disabled: boolean;
  isLoading: boolean;
  onChange: (key: string, val: any) => void;
  wabaAccountDetails: WabaAccountDetails;
  wabaResponse: string;
  errorHandler: {
    text: string;
    message: string;
  };
}

export const WhatsappAddWabaAccountDrawer: React.FC<
  WhatappAddWabaAccountDrawerProps
> = ({
  isOpen,
  onClose,
  options,
  handleConnect,
  handleCreate,
  isSuccess,
  value,
  disabled,
  isLoading,
  onChange,
  wabaAccountDetails,
  wabaResponse,
  errorHandler,
  wabaTypeOptions,
}) => {
  const [showPassword, setShowPassword] = React.useState<boolean>(false);

  const handlePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  console.log(errorHandler, 'errorHandler');

  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'56%'}>
      <div className="add-waba-account-drawer">
        <div className="add-waba-account-drawer-header">
          <span className="add-waba-account-drawer-header-name primary-font-semibold">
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
            <div className="add-waba-account-drawer-heading-container">
              <span className="add-waba-account-drawer-body-heading primary-font-semibold">
                Connect to existing WABA
              </span>
              <span className="add-waba-account-drawer-body-subHeading primary-font-regular">
                Please provide your existing WABA credentials below
              </span>
            </div>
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
                    fontSize: 14,
                  }}
                />
              </div>
              <ZoInputText
                title="Project ID"
                name="projectID"
                onBlur={() => {}}
                error={errorHandler?.text === 'projectId'}
                required={true}
                placeholder="Enter Project ID"
                inputFieldProps={{
                  name: 'projectId',
                  value: wabaAccountDetails?.projectId || '',
                  onChange: (e) => onChange('projectId', e.target.value),
                  type: 'text',
                  style: { fontSize: 14 },
                }}
                customZoInputContainerStyle={{
                  gap: 4,
                }}
              />
            </div>
            <span className="add-waba-account-drawer-body-subHeading primary-font-regular">
              Provide Your Login Details
            </span>

            <div className="add-waba-account-drawer-body-input">
              <ZoInputText
                title="Email"
                name="email"
                onBlur={() => {}}
                required={true}
                error={errorHandler?.text === 'email'}
                inputFieldProps={{
                  name: 'email',
                  value: wabaAccountDetails?.email || '',
                  onChange: (e) => onChange('email', e.target.value),
                  type: 'email',
                  style: { fontSize: 14 },
                }}
                customZoInputContainerStyle={{
                  gap: 4,
                }}
                placeholder="example@gmail.com"
              />
              <ZoInputText
                title="Password"
                name="password"
                onBlur={() => {}}
                required={true}
                error={errorHandler?.text === 'password'}
                placeholder="Enter Your Password"
                inputFieldProps={{
                  type: showPassword ? 'text' : 'password',
                  onChange: (e) => onChange('password', e.target.value),
                  value: wabaAccountDetails?.password || '',
                  style: { fontSize: 14 },
                }}
                showIcon={true}
                endAdornment={
                  <img
                    src={showPassword ? Z_SVGS.Eye : Z_SVGS.Hide}
                    alt="showPassword"
                    onClick={handlePasswordVisibility}
                  />
                }
                customZoInputContainerStyle={{
                  gap: 4,
                }}
              />
            </div>

            <div
              className="add-waba-account-drawer-body-input"
              //   style={{ width: '49%' }}
            >
              <ZoInputText
                title="WABA ID"
                name="WABAID"
                onBlur={() => {}}
                required={true}
                error={errorHandler?.text === 'WABAID'}
                inputFieldProps={{
                  name: 'WABAID',
                  value: wabaAccountDetails?.wabaId || '',
                  onChange: (e) => onChange('wabaId', e.target.value),
                  type: 'wabaId',
                  style: { fontSize: 14 },
                }}
                customZoInputContainerStyle={{
                  gap: 4,
                }}
                placeholder="WABAID"
              />
              <ZoSelect
                title="WABA Type"
                options={wabaTypeOptions}
                required={true}
                placeholder="Select WABA Type"
                onSelectValue={(value) => {
                  onChange('wabaType', value);
                }}
                error={errorHandler?.text === 'wabaType'}
                value={wabaAccountDetails?.wabaType || ''}
              />
            </div>

            {isLoading && (
              <div className="add-waba-account-drawer-body-loading-container-main">
                <div className="add-waba-account-drawer-body-loading-container">
                  {/* <LoadingSpinner size="small" color="#32A7E8" /> */}
                  <Spinner color="#32A7E8" size="small" />
                  <span className="add-waba-account-drawer-body-loading-container-text primary-font-regular">
                    Verifying Details
                  </span>
                </div>
                <div className="add-waba-account-drawer-body-loading-container">
                  <Spinner color="#32A7E8" size="small" />
                  {/* <LoadingSpinner size="small" color="#32A7E8" /> */}
                  <span className="add-waba-account-drawer-body-loading-container-text primary-font-regular">
                    Genrating Auth Key
                  </span>
                </div>
              </div>
            )}
            {errorHandler?.text && (
              <IncorrectCredsSnackbar errorTxt={errorHandler?.message} />
            )}
            <div className="add-waba-account-drawer-body-button-container">
              <ZoButton
                className="primary-font-semibold"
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
              {/* <span className="add-waba-account-drawer-body-button-text1 primary-font-regular">
                Or
              </span>
              <div
                className="add-waba-account-drawer-body-button-text2 primary-font-semibold"
                onClick={handleCreate}
              >
                Add New Account
              </div> */}
            </div>
          </div>
        ) : (
          <WabaConnectionStatus onClose={onClose} companyName={wabaResponse} />
        )}
      </div>
    </DrawerWrapperNew>
  );
};
