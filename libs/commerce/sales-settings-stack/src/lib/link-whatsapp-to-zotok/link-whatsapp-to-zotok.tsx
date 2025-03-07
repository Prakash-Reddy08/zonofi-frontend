import React from 'react';
import { Spinner } from '@zonofi/seller-design-system';
import { MultiToast, Z_SVGS } from '@zonofi/seller-design-system';
import {
  DrawerWrapperNew,
  GetString,
  ZoButton,
  ZoInputText,
} from '@zonofi/zo-components';
import './link-whatsapp-to-zotok.scss';
import { LinkWhatsappSuccessfulContent } from './components/link-whatsapp-successful-drawer';
import { globalStyles } from '@zonofi/shared';
import {
  ActionToastDataType,
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
export interface qrConnectedData {
  fetched: boolean;
  success: boolean;
  name: string;
  profilePic: string;
  phone: string;
}
interface LinkToWhatsAppAccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  mobileNumber: string;
  setMobileNumber: React.Dispatch<React.SetStateAction<string>>;
  onFetchQR: () => void;
  isLoading: boolean;
  isEdit: boolean;
  inputDisabled: boolean;
  setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
  setInputDisabled: React.Dispatch<React.SetStateAction<boolean>>;
  wahaLinkQRCode: string;
  setWahaLinkQRCode: React.Dispatch<React.SetStateAction<string>>;
  updateWahaQrCodeApi: (id?: string) => void;
  isQrConnectfetched: qrConnectedData;
  seIsQrConnectfetched: React.Dispatch<React.SetStateAction<qrConnectedData>>;
  actionToastData: ActionToastDataType;
}

export interface ConnectStatus {
  success?: boolean;
  response?: string | null;
}

export const LinkToWhatsAppAccountDrawer: React.FC<
  LinkToWhatsAppAccountDrawerProps
> = ({
  isOpen,
  onClose,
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
}) => {
  const handleEdit = () => {
    setInputDisabled(false);
    setIsEdit(false);
  };

  const handleRefresh = () => {
    updateWahaQrCodeApi();
  };

  const steps = [
    {
      title: 'Enter WhatsApp Active Mobile Number',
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
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'56%'}>
      <div className="link-whatsapp-account-drawer">
        <div className="link-whatsapp-account-drawer-header">
          <span className="link-whatsapp-account-drawer-header-name font-primary-semibold">
            Link Your WhatsApp to Zotok
          </span>
          <img
            src={Z_SVGS.DrawerClose}
            alt="close-drawer"
            width={16}
            height={16}
            onClick={onClose}
          />
        </div>
        {!isQrConnectfetched?.fetched ? (
          <div className="link-whatsapp-account-drawer-body font-primary">
            <div className="whatsapp-connect__container">
              {steps.map((step, index) => (
                <div key={index} className="whatsapp-connect__step">
                  {index < steps.length - 1 && (
                    <div className="whatsapp-connect__connector" />
                  )}

                  <div className="whatsapp-connect__content">
                    <div className="whatsapp-connect__number">
                      <span>{step.number}</span>
                    </div>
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
                              startAdornment={
                                <span className="font-primary-regular">
                                  {'+91 '}
                                </span>
                              }
                              endAdornment={
                                <span
                                  className="whatsapp-connect__input-mobile-field font-primary-regular"
                                  style={{
                                    fontWeight: '400',
                                    fontSize: '12px',
                                    lineHeight: '16px',
                                    color: '#8c8c8c',
                                  }}
                                >
                                  {mobileNumber.length}/10
                                </span>
                              }
                              // error={error.state}
                              disabled={inputDisabled}
                              inputFieldProps={{
                                maxLength: 10,
                                value: mobileNumber,
                                type: 'string',
                                onChange: (e: {
                                  target: { value: string };
                                }) => {
                                  const value = e.target.value.replace(
                                    /\D/g,
                                    ''
                                  ); // Remove non-numeric characters
                                  value.length <= 10 && setMobileNumber(value);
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
                                className="whatsapp-connect__input-mobile-button font-primary-semibold"
                              />
                            ) : (
                              <button
                                className="whatsapp-connect__input-mobile-edit-button font-primary-semibold"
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
                          <span className="whatsapp-connect__input-mobile-field-error font-primary">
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
                              className="whatsapp-connect__substep"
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
            {wahaLinkQRCode && (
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
                  size="medium"
                  label="Click To Refresh QR"
                  className="whatsapp-connect__QR-container-button font-primary-semibold"
                />
              </div>
            )}
          </div>
        ) : (
          <LinkWhatsappSuccessfulContent
            isSuccess={isQrConnectfetched?.success}
            phoneNumber={isQrConnectfetched?.phone}
            name={isQrConnectfetched?.name}
            profilePic={isQrConnectfetched?.profilePic}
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
    </DrawerWrapperNew>
  );
};
