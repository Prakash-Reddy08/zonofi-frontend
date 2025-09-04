import React, { useEffect, useState } from 'react';
import { AddressErrorMsg, FirmDetails_ } from '../FirmAddress';
import { Modal } from './modal';
import { ZoDatePicker, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import {
  getUserData,
  useAppSelector,
  useLazyGetAllStatesQuery,
  useLazyValidateGSTDetailsQuery,
} from '@zonofi/seller-rtk-store';
import './company-edit-modal.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ErrorMessage } from '../ErrroMessage';
import { SVGS } from '@zonofi/commerce-design-system';
import { CircularProgress } from '@mui/material';
interface CompanyEditModalProps {
  firmDetails: FirmDetails_;
  setFirmDetails: React.Dispatch<React.SetStateAction<FirmDetails_>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  addressErrorMsg: AddressErrorMsg;
  setAddressErrorMsg: React.Dispatch<React.SetStateAction<AddressErrorMsg>>;
  screenWidth: number;
  isGstinDisabled?: boolean;
  onClose: () => void;
  isOpen: boolean;
  onSave: () => void;
  isSaving?: boolean;
}
export const CompanyEditModal: React.FC<CompanyEditModalProps> = ({
  addressErrorMsg,
  firmDetails,
  screenWidth,
  setAddressErrorMsg,
  setFirmDetails,
  setIsSaveActive,
  isGstinDisabled,
  onClose,
  isOpen,
  onSave,
  isSaving,
}) => {
  const user = useAppSelector(getUserData);
  const [getStatesAPI, getStatesAPIResponse] = useLazyGetAllStatesQuery();
  const [stateOptions, setStateOptions] = useState<
    {
      value: string;
      label: string;
    }[]
  >([]);
  const [validateGSTAPI, validateGSTAPIResponse] =
    useLazyValidateGSTDetailsQuery();
  useEffect(() => {
    getStatesAPI();
  }, []);
  const [isValidGst, setIsValidGst] = useState(isGstinDisabled);
  console.log(isValidGst, 'return the validGst');
  useEffect(() => {
    if (getStatesAPIResponse?.isSuccess) {
      const list: {
        value: string;
        label: string;
      }[] = [];
      getStatesAPIResponse?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.name,
          });
        }
      });
      setStateOptions(list);
    }
  }, [getStatesAPIResponse]);
  const isDisabled = !user?.workspaceRoles?.includes('adm');

  useEffect(() => {
    if (validateGSTAPIResponse?.isSuccess) {
      setIsValidGst(true);
      setIsSaveActive(true);
    }
  }, [validateGSTAPIResponse]);

  return (
    <Modal
      header="Edit Company Details"
      isOpen={isOpen}
      onClose={onClose}
      primaryBtnText="Save"
      secondBtnDisable={!isValidGst && firmDetails?.gstin?.length > 0}
      secondaryBtnText="Cancel"
      onPrimaryClick={onSave}
      onSecondaryClick={onClose}
      isLoading={isSaving}
    >
      <div className="company-edit-wrapper">
        <div className="company-edit-inputs-2-cols">
          <div className="input-with-error">
            <ZoInputText
              name="firmName"
              title="Company Name"
              value={firmDetails?.firmName}
              disabled={true}
              required={true}
              onBlur={() => {}}
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;

                  const namePattern = /^[a-zA-Z\s]+$/; // Allows only letters and spaces

                  const isValidName = namePattern.test(newValue);

                  if (!isValidName) {
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      firmName: {
                        isShow: true,
                        msg: 'Firm name can only contain letters and spaces',
                      },
                    });
                  } else {
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      firmName: { isShow: false, msg: '' },
                    });
                  }

                  // Update firm name
                  setFirmDetails({
                    ...firmDetails,
                    firmName: newValue,
                  });
                  setIsSaveActive(false);
                },
              }}
            />
            {addressErrorMsg?.firmName.isShow && (
              <ErrorMessage
                message={addressErrorMsg?.firmName.msg}
                isShow={addressErrorMsg?.firmName.isShow}
              />
            )}
          </div>
          <div className="input-with-error">
            <ZoInputText
              name="spaceName"
              title="Trade Name"
              value={firmDetails?.spaceName}
              disabled={isDisabled}
              onBlur={() => {}}
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;
                  setFirmDetails({
                    ...firmDetails,
                    spaceName: newValue,
                  });
                  setIsSaveActive(true);
                },
              }}
            />
          </div>
          <div className="input-with-error">
            <ZoInputText
              name="GSTNumber"
              title="GSTIN"
              value={firmDetails?.gstin}
              disabled={isGstinDisabled}
              onBlur={() => {}}
              // Remove highlight on blur
              inputFieldProps={{
                onChange: (e) => {
                  // Update GST number without special characters, ensuring only alphanumeric input
                  const newValue = e.target.value.replace(/[^a-zA-Z0-9]/g, '');

                  setAddressErrorMsg({
                    ...addressErrorMsg,
                    gstNumber: { isShow: false, msg: '' },
                  });
                  if (newValue?.length <= 15) {
                    setFirmDetails({
                      ...firmDetails,
                      gstin: newValue,
                    });
                  }

                  setIsSaveActive(true);
                },
                maxLength: 15,
              }}
              {...(!isGstinDisabled
                ? {
                    endAdornment: (
                      <div className="gst-container">
                        {!isValidGst ? (
                          <div
                            className="gst-container-verify"
                            onClick={() => {
                              validateGSTAPI(firmDetails?.gstin);
                            }}
                          >
                            <span
                              className={`${
                                firmDetails?.gstin?.length > 14
                                  ? 'gst-container-verify-active'
                                  : 'gst-container-verify-Inactive'
                              }`}
                            >
                              {validateGSTAPIResponse?.isLoading ? (
                                <CircularProgress size={16} />
                              ) : (
                                'Verify'
                              )}
                            </span>
                          </div>
                        ) : (
                          <div>
                            <img src={SVGS.Approval} alt="" />
                          </div>
                        )}
                      </div>
                    ),
                  }
                : {})}
            />

            <ErrorMessage
              message={'Please enter a valid GST number'}
              isShow={!isValidGst && firmDetails?.gstin?.length > 0}
            />
          </div>

          <div className="input-with-error">
            <ZoInputText
              name="companyRefCode"
              title="Company Reference Code"
              value={firmDetails?.companyRefCode}
              disabled={isDisabled}
              onBlur={() => {}}
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;
                  setFirmDetails({
                    ...firmDetails,
                    companyRefCode: newValue,
                  });
                  setIsSaveActive(true);
                },
              }}
            />
          </div>
          <ZoInputText
            name="companyEmail"
            title="Email"
            value={firmDetails?.firmEmail}
            disabled={isDisabled}
            onBlur={() => {}}
            inputFieldProps={{
              onChange: (e) => {
                const newValue = e.target.value;
                setFirmDetails({
                  ...firmDetails,
                  firmEmail: newValue,
                });
                setIsSaveActive(true);
              },
            }}
          />
          <ZoInputText
            name="companyMobile"
            title="Mobile"
            value={firmDetails?.mobile}
            disabled={isDisabled}
            onBlur={() => {}}
            startAdornment={<div className="primary-font-regular">+91</div>}
            inputFieldProps={{
              maxLength: 10,
              onChange: (e) => {
                const newValue = e.target.value;
                setFirmDetails({
                  ...firmDetails,
                  mobile: newValue,
                });
                setIsSaveActive(true);
              },
            }}
          />

          <ZoDatePicker
            label={''}
            title="Valid Till"
            placeholder="DD-MM-YYYY"
            value={null}
            disabled={isGstinDisabled}
            onChange={(e) => {
              return;
              //   const formattedDate = e ? e.format('YYYY-MM-DD') : '';
              //   setFirmDetails({
              //     ...firmDetails,
              //     validTill: formattedDate,
              //   });
            }}
            disablePast
            dateFeildStyleProps={{ paddingRight: 28 }}
            startAdornment={<img alt="icon" src={SHARED_SVGS.CalendarIcon} />}
            inputFieldProps={{ padding: '6px 8px' }}
            inputSx={{
              '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
                borderColor: '#d9d9d9',
              },
            }}
          />
        </div>
        <div className="info-section primary-font-regular">
          <img src={SHARED_SVGS.InfoIconBlack} alt="" />
          The Company Name, GSTIN, and Valid Till date are verified credentials
          from the GST portal and cannot be edited. For any further assistance,
          please contact ZöTok Support.
        </div>
        <div className="company-address">
          <div className="company-address-title primary-font-semibold">
            Company Address
          </div>
          <div className="input-with-error">
            <ZoInputText
              name="address"
              title="Address"
              value={firmDetails?.physicalAddress?.formatted}
              disabled={isDisabled}
              required={true}
              onBlur={() => {}} // Remove highlight on blur
              startAdornment={<img alt="icon" src={SHARED_SVGS.MapIconNew} />}
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;
                  setIsSaveActive(true);
                  setAddressErrorMsg({
                    ...addressErrorMsg,
                    address: { isShow: false, msg: '' },
                  });
                  setFirmDetails({
                    ...firmDetails,
                    physicalAddress: {
                      ...firmDetails.physicalAddress,
                      formatted: newValue,
                    },
                  });
                },
              }}
            />
            <ErrorMessage
              message={addressErrorMsg?.address.msg}
              isShow={addressErrorMsg?.address.isShow}
            />
          </div>
          <div className="company-edit-inputs-3-cols">
            <div className="input-with-error">
              <ZoInputText
                name="pincode"
                title="Pincode"
                value={firmDetails?.physicalAddress?.pinCode}
                disabled={isDisabled}
                required={true}
                onBlur={() => {}} // Remove highlight on blur
                inputFieldProps={{
                  onChange: (e) => {
                    let newValue = e.target.value.replace(/\D/g, ''); // Removes non-numeric characters
                    if (newValue.length > 6) {
                      newValue = newValue.slice(0, 6); // Limits to 6 digits
                    }
                    setIsSaveActive(true);
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      pincode: { isShow: false, msg: '' },
                    });
                    setFirmDetails({
                      ...firmDetails,
                      physicalAddress: {
                        ...firmDetails.physicalAddress,
                        pinCode: newValue,
                      },
                    });
                  },
                  maxLength: 6,
                }}
                endAdornment={
                  <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                    {firmDetails?.physicalAddress?.pinCode?.length || 0}/6
                  </span>
                }
              />
              <ErrorMessage
                message={addressErrorMsg?.pincode.msg}
                isShow={addressErrorMsg?.pincode.isShow}
              />
            </div>
            <div className="input-with-error">
              <ZoInputText
                name="city"
                title="City"
                value={firmDetails?.physicalAddress?.city}
                disabled={isDisabled}
                required={true}
                onBlur={() => {}} // Remove highlight on blur
                inputFieldProps={{
                  onChange: (e) => {
                    let newValue = e.target.value.replace(/[^a-zA-Z\s]/g, ''); // Allows only letters and spaces
                    setIsSaveActive(true);
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      city: { isShow: false, msg: '' },
                    });
                    setFirmDetails({
                      ...firmDetails,
                      physicalAddress: {
                        ...firmDetails.physicalAddress,
                        city: newValue,
                      },
                    });
                  },
                }}
              />
              <ErrorMessage
                message={addressErrorMsg?.city.msg}
                isShow={addressErrorMsg?.city.isShow}
              />
            </div>
            <div className="input-with-error">
              <ZoSelect
                title="State"
                value={firmDetails?.physicalAddress?.state || ''}
                onSelectValue={(selected) => {
                  setIsSaveActive(true);
                  setAddressErrorMsg({
                    ...addressErrorMsg,
                    state: { isShow: false, msg: '' },
                  });
                  setFirmDetails({
                    ...firmDetails,
                    physicalAddress: {
                      ...firmDetails.physicalAddress,
                      state: selected,
                    },
                  });
                }}
                disabled={isDisabled}
                placeholder="Select State"
                required={true}
                options={stateOptions as any} // Assuming stateOptions is an array of options
                singleSelect={true} // Enabling single select mode
                showAvatar={false}
              />
              <ErrorMessage
                message={addressErrorMsg?.state.msg}
                isShow={addressErrorMsg?.state.isShow}
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
