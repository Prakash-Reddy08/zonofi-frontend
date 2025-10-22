import React from 'react';
import { Spinner } from '@zonofi/commerce-common';
import { MultiToast, Z_SVGS } from '@zonofi/seller-design-system';
import { GetString, ZoButton, ZoInputText } from '@zonofi/zo-components';
import './sync-from-whatsapp.scss';
import { SyncWhatsappSuccessfulContent } from '../components/sync-whatsapp-successful';
import { SHARED_SVGS, Toast, globalStyles } from '@zonofi/shared';
import {
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import { useSyncWhatsapp } from '../hooks/use-sync-whatsapp';
import { CustomerGroup } from '../customer-group/customer-group';
export interface qrConnectedData {
  fetched: boolean;
  success: boolean;
  name: string;
  profilePic: string;
  phone: string;
}
interface SyncFromWhatsappProps {}

export interface ConnectStatus {
  success?: boolean;
  response?: string | null;
}

export const SyncFromWhatsapp: React.FC<SyncFromWhatsappProps> = () => {
  const {
    mobileNumber,
    setMobileNumber,
    onFetchQR,
    isLoading,
    isEdit,
    setIsEdit,
    inputDisabled,
    setInputDisabled,
    wahaLinkQRCode,
    setWahaLinkQRCode,
    updateWahaQrCodeApi,
    isQrConnectfetched,
    seIsQrConnectfetched,
    actionToastData,
    onClickBack,
    isGroupsLoading,
    searchKey,
    setSearchKey,
    isGroupSuccess,
    selectedIds,
    setSelectedIds,
    selectedGroup,
    setSelectedGroup,
    wahaGroupMembers,
    groups,
    selectedWahaId,
    onCreateBulkCustomers,
    popup,
    setPopup,
    nameMatch,
    setNameMatch,
    isWahaGroupMembersLoading,
    isRefreshDisabled,
  } = useSyncWhatsapp();
  const handleEdit = () => {
    setInputDisabled(false);
    setIsEdit(false);
  };

  const handleRefresh = () => {
    updateWahaQrCodeApi(selectedWahaId);
  };

  const steps = [
    {
      title: 'Enter WhatsApp active mobile number',
      input: true,
      inputType: 'mobile-number',
      number: 1,
    },
    {
      title: 'Open the WhatsApp app with the number you want to connect',
      subtitle:
        'This can be a WhatsApp personal or business number (NOT an API number)',
      number: 2,
    },
    {
      title: 'Scan the QR code to connect your phone',
      subtitle: '',
      subSteps: [
        'Click on Menu (three dots) in Android or Settings in iOS',
        'Tap on Linked Devices > Link a Device',
        'Scan the QR code. Your phone may take a few seconds to connect.',
      ],
      number: 3,
    },
  ];

  return (
    <>
      <div className="sync-whatsapp-account">
        <div className="sync-whatsapp-account-header">
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <img
              alt="back-btn"
              src={SHARED_SVGS.LeftArrowIcon}
              height={'20px'}
              width={'20px'}
              onClick={() => {
                onClickBack();
              }}
              style={{
                cursor: 'pointer',
              }}
            />
            <span className="sync-whatsapp-account-header-name primary-font-semibold">
              Sync Customers from WhatsApp
            </span>
          </div>
        </div>
        {isGroupSuccess ? (
          <CustomerGroup
            onSelectedGroup={setSelectedGroup}
            selectedGroup={selectedGroup}
            setSelectedIds={setSelectedIds}
            selectedIds={selectedIds}
            setSearchKey={setSearchKey}
            searchKey={searchKey}
            groups={groups}
            wahaGroupMembers={wahaGroupMembers}
            phoneNumber={isQrConnectfetched?.phone ?? ''}
            name={isQrConnectfetched?.name}
            profilePic={isQrConnectfetched?.profilePic}
            onCreateBulkCustomers={onCreateBulkCustomers}
            popup={popup}
            setPopup={setPopup}
            nameMatch={nameMatch}
            setNameMatch={setNameMatch}
            isWahaGroupMembersLoading={isWahaGroupMembersLoading}
          />
        ) : !isQrConnectfetched?.fetched ? (
          <div className="sync-whatsapp-account-body primary-font-regular">
            <div className="whatsapp-connect__container">
              {steps.map((step, index) => (
                <div key={index} className="whatsapp-connect__step">
                  {index < steps.length - 1 && (
                    <div className="whatsapp-connect__connector" />
                  )}

                  <div className="whatsapp-connect__content">
                    <div className="whatsapp-connect__number"></div>
                    <div className="whatsapp-connect__details">
                      <GetString
                        text={step.title}
                        fontStyle={'semibold'}
                        fontSize="14px"
                      />

                      {step.input && (
                        <>
                          <div
                            className="whatsapp-connect__input-mobile"
                            style={{ ...globalStyles.mT10 }}
                          >
                            <ZoInputText
                              placeholder="Enter Number"
                              name="whatsapp-mobile-number"
                              onBlur={() => {}}
                              inputVariant="phone"
                              endAdornment={
                                <span
                                  className="whatsapp-connect__input-mobile-field primary-font-regular"
                                  style={{
                                    fontWeight: '400',
                                    fontSize: '12px',
                                    lineHeight: '16px',
                                    color: '#8c8c8c',
                                  }}
                                >
                                  {mobileNumber.length}/15
                                </span>
                              }
                              // error={error.state}
                              disabled={inputDisabled}
                              inputFieldProps={{
                                maxLength: 15,
                                value: mobileNumber,
                                type: 'string',
                                onChange: (e: {
                                  target: { value: string };
                                }) => {
                                  console.log(
                                    'e.target.value',
                                    e.target.value.length
                                  );
                                  const value = e.target.value.replace(
                                    /\D/g,
                                    ''
                                  ); // Remove non-numeric characters
                                  if (value.length <= 15) {
                                    // Allow only up to 10 digits
                                    setMobileNumber(value);
                                  }
                                },
                              }}
                            />
                            {!isEdit ? (
                              <ZoButton
                                size="medium"
                                onClick={onFetchQR}
                                disabled={mobileNumber.length !== 10}
                                isLoading={isLoading}
                                label={'Fetch QR'}
                                className="whatsapp-connect__input-mobile-button primary-font-semibold"
                              />
                            ) : (
                              <button
                                className="whatsapp-connect__input-mobile-edit-button primary-font-semibold"
                                onClick={handleEdit}
                              >
                                {!isLoading ? (
                                  'Edit'
                                ) : (
                                  <Spinner color="#32a7e8" size="small" />
                                )}
                              </button>
                            )}
                          </div>
                          {/* {error?.state && (
                              <span className="whatsapp-connect__input-mobile-field-error primary-font-regular">
                                *{error.message}
                              </span>
                            )} */}
                        </>
                      )}
                      {step.subtitle && (
                        <p className="whatsapp-connect__subtitle">
                          {step.subtitle}
                        </p>
                      )}
                      {step.subSteps && (
                        <ol className="whatsapp-connect__substeps">
                          {step.subSteps.map((subStep, subIndex) => (
                            <li
                              key={subIndex}
                              className={`whatsapp-connect__substep ${
                                subIndex === 1 ? 'primary-font-semibold' : ''
                              }`}
                            >
                              {subStep}
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {wahaLinkQRCode ? (
              <div className="whatsapp-connect__QR-container">
                {/* <div className="whatsapp-connect__QR-container"> */}
                <div className="whatsapp-connect__QR-container-img">
                  <img
                    src={Z_SVGS.Union}
                    alt="QR_Holder"
                    className="whatsapp-connect__QR-container-img-outer"
                  />
                  <img
                    src={wahaLinkQRCode}
                    alt="QR-placeholder"
                    className="whatsapp-connect__QR-container-img-inner"
                  />
                </div>
                {/* </div> */}
                <ZoButton
                  onClick={() => {
                    handleRefresh();
                  }}
                  disabled={isRefreshDisabled}
                  size="medium"
                  label="Click To Refresh QR"
                  className="whatsapp-connect__QR-container-button primary-font-semibold"
                />
              </div>
            ) : (
              <div className="sync-whatsapp-qr-placeholder">
                <div className="sync-whatsapp-qr-placeholder__corner sync-whatsapp-qr-placeholder__corner--top-left"></div>
                <div className="sync-whatsapp-qr-placeholder__corner sync-whatsapp-qr-placeholder__corner--top-right"></div>
                <div className="sync-whatsapp-qr-placeholder__corner sync-whatsapp-qr-placeholder__corner--bottom-left"></div>
                <div className="sync-whatsapp-qr-placeholder__corner sync-whatsapp-qr-placeholder__corner--bottom-right"></div>
                <div className="sync-whatsapp-qr-placeholder__text primary-font-regular">
                  QR not generated
                </div>
              </div>
            )}
          </div>
        ) : (
          <SyncWhatsappSuccessfulContent
            isSuccess={isQrConnectfetched?.success}
            phoneNumber={isQrConnectfetched?.phone}
            name={isQrConnectfetched?.name}
            profilePic={isQrConnectfetched?.profilePic}
            isLoading={isGroupsLoading}
            setConnectStatus={() => {
              seIsQrConnectfetched({
                fetched: false,
                success: false,
                name: '',
                profilePic: '',
                phone: '',
              });
            }}
          />
        )}
      </div>

      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </>
  );
};
