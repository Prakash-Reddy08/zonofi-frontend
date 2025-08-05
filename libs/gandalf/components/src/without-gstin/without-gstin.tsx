import React, { useCallback, useEffect, useState } from 'react';
import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import { ZoInputText } from '../zo-input-text-temp/zo-input-text-temp';
import { ZoSelect } from '../zo-select-temp/zo-select-temp';
import { ZoTooltip } from '../zo-tooltip-temp/zo-tooltip-temp';
import './without-gstin.scss';
import { SVGS } from '../assets';
import Button from '@mui/material/Button';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import { SellerDetails } from '@zonofi/zo-types';
import { useLazyGetAllStatesQuery } from '@zonofi/seller-rtk-store/cfa/api';
import { CustomSvg } from '@zonofi/shared/custom-svg/custom-svg';
import { isEmpty } from 'lodash';
import { JTBDEventType } from '@zonofi/seller-rtk-store';
import { useEventTracking } from '@zonofi/gandalf-utilities';

interface WithoutGstinProps {
  goBack: () => void;
  setShowContactDetails: () => void;
  sellerDetails: SellerDetails;
  onUpdateValue: (key: string, value: string) => void;
}

export const WithoutGstin: React.FC<WithoutGstinProps> = ({
  goBack,
  setShowContactDetails,
  sellerDetails,
  onUpdateValue,
}) => {
  const [states, setStates] = useState<{ label: string; value: string }[]>([]);
  const { trackEvent } = useEventTracking();
  const [getStatesReq, getStatesRes] = useLazyGetAllStatesQuery();
  const [errors, setErrors] = useState<{
    companyName?: string;
    pinCode?: string;
  }>({});
  const validateFields = useCallback(() => {
    const newErrors: { companyName?: string; pinCode?: string } = {};

    if (!sellerDetails?.companyName?.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (sellerDetails?.pinCode && sellerDetails.pinCode.length !== 6) {
      newErrors.pinCode = 'Pin Code must be 6 digits';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }, [sellerDetails]);
  useEffect(() => {
    getStatesReq();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        if (validateFields()) {
          setShowContactDetails();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [validateFields]);
  useEffect(() => {
    if (getStatesRes?.isSuccess) {
      const list: {
        value: string;
        label: string;
      }[] = [];
      getStatesRes?.data?.forEach((state) => {
        if (state?.name && state?.stateCode) {
          list.push({
            label: state?.name,
            value: state?.name,
          });
        }
      });
      setStates(list);
    }
  }, [getStatesRes]);
  return (
    <SignUpContainer customClass="company-details-screen-wrapper custom">
      <div className="without_gstin">
        <div className="without_gstin_header">
          <h2 className="primary-font-semibold seller-font-size-heading">
            Company Details
          </h2>
          <span className="primary-font-regular seller-font-size-medium sub-heading sub-heading">
            Provide your registered company information.
          </span>
        </div>
        <div className="without-gst-form-wrapper">
          <div className="detailsCompanyDetails">
            <div className="detailstop_sec">
              <h3 className="primary-font-semibold">Details</h3>
              <div className="detailsTrade_sec_wrapper">
                <CustomSvg
                  svg={SVGS.CompanyNameIconComponent}
                  height={20}
                  width={20}
                  colors={{
                    fill: '#8C8C8C',
                  }}
                  className="GstinIcon"
                />
                <div className="detailsTrade_sec">
                  <ZoInputText
                    title="Company Name"
                    placeholder="Enter Company Name"
                    required={true}
                    value={sellerDetails?.companyName}
                    onBlur={() => {}}
                    inputFieldProps={{
                      value: sellerDetails?.companyName,
                      onChange: (e: { target: { value: string } }) =>
                        onUpdateValue('companyName', e.target.value),
                    }}
                    name={'companyName'}
                    error={(errors?.companyName?.length || 0) > 0}
                  />
                  {(errors?.companyName?.length || 0) > 0 && (
                    <div className="gst-err-msg primary-font-regular">
                      <img
                        src={SVGS.ErrorIcon}
                        width={16}
                        height={16}
                        className="ErrorIcon"
                      />
                      {errors?.companyName}{' '}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="detailsTrade_sec_wrapper">
            <CustomSvg
              svg={SVGS.TradeIconComponent}
              height={20}
              width={20}
              colors={{
                fill: '#8C8C8C',
              }}
              className="GstinIcon"
            />
            <div className="detailsTrade_sec">
              <ZoInputText
                title="Trade Name"
                placeholder="Enter Trade Name"
                value={sellerDetails?.tradeName}
                onBlur={() => {}}
                inputFieldProps={{
                  value: sellerDetails?.tradeName,
                  onChange: (e: { target: { value: string } }) =>
                    onUpdateValue('tradeName', e.target.value),
                }}
                name={'tradeName'}
                extraTitle={
                  <ZoTooltip
                    title={
                      'Example: Registered name is “abc” but the brand name can be “xyz”.'
                    }
                    arrowDirection="right"
                  >
                    <img src={SVGS.InfoGreyFillIcon} />
                  </ZoTooltip>
                }
              />
            </div>
          </div>
          <div className="detailAddress_sec">
            <div className="headingSec">
              <h3 className="primary-font-semibold">Company Address</h3>
            </div>
            <div className="editableAddressSectionWrapper">
              <CustomSvg
                svg={SVGS.LocationIconComponent}
                height={20}
                width={20}
                colors={{
                  fill: '#8C8C8C',
                }}
                className="GstinIcon"
              />
              <div className="editableAddressSection">
                <div className="editaddres_top">
                  <ZoInputText
                    placeholder="Enter Address"
                    value={sellerDetails?.address}
                    title="Address"
                    onBlur={() => {}}
                    inputFieldProps={{
                      value: sellerDetails?.address,
                      onChange: (e: { target: { value: string } }) =>
                        onUpdateValue('address', e.target.value),
                    }}
                    name="address"
                  />
                </div>
                <div className="editaddress_bottom">
                  <ZoInputText
                    name="city"
                    title="City"
                    placeholder="Enter City"
                    value={sellerDetails?.city}
                    onBlur={() => {}}
                    inputFieldProps={{
                      value: sellerDetails?.city,
                      onChange: (e: { target: { value: string } }) => {
                        const value = e.target.value.replace(
                          /[^a-zA-Z\s]/g,
                          ''
                        );
                        onUpdateValue('city', value);
                      },
                    }}
                  />
                  <ZoSelect
                    title="State"
                    value={sellerDetails?.state}
                    placeholder="Select State"
                    onSelectValue={(val: string) => onUpdateValue('state', val)}
                    options={states}
                  />
                  <div className="pincode_sec">
                    <ZoInputText
                      title="Pin Code"
                      placeholder="000000"
                      value={sellerDetails?.pinCode}
                      onBlur={() => {}}
                      inputFieldProps={{
                        value: sellerDetails?.pinCode,
                        onChange: (e: { target: { value: string } }) => {
                          const newValue = e.target.value;
                          if (/^\d{0,6}$/.test(newValue)) {
                            onUpdateValue('pinCode', newValue);
                          }
                        },
                      }}
                      endAdornment={
                        <span
                          className="text-gray-500"
                          style={{
                            fontSize: '12px',
                            lineHeight: '16px',
                            color: '#8c8c8c',
                          }}
                        >
                          {sellerDetails?.pinCode?.length}/6
                        </span>
                      }
                      name="pincode"
                      error={(errors?.pinCode?.length || 0) > 0}
                    />
                    {(errors?.pinCode?.length || 0) > 0 && (
                      <div className="gst-err-msg primary-font-regular">
                        <img
                          src={SVGS.ErrorIcon}
                          width={16}
                          height={16}
                          className="ErrorIcon"
                        />
                        {errors?.pinCode}{' '}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="details_bottomSec">
          <Button className="backbutton" variant="text" onClick={goBack}>
            <span>
              <img
                src={SVGS.ArrowLeft}
                width={20}
                height={20}
                className="ArrowLeft"
              />
            </span>{' '}
            Back
          </Button>
          <ZoButton
            label="Continue"
            endIcon={
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <img
                  src={SVGS.ArrowRight}
                  width={20}
                  height={20}
                  className="ArrowRight"
                />
              </span>
            }
            disabled={isEmpty(sellerDetails?.companyName)}
            // onClick={() => console.log('Continue with company details')}
            onClick={() => {
              if (validateFields()) {
                trackEvent(JTBDEventType.SIGNUP_COMPANY_DETAILS_PROVIDED, {
                  ...sellerDetails,
                });
                setShowContactDetails();
              }
            }}
            className="sign-up-now-btn"
          />
        </div>
      </div>
    </SignUpContainer>
  );
};
