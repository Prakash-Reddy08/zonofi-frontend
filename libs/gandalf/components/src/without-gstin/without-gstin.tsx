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
  navigateToBusinessCategory: () => void;
  validateGST: () => void;
}

export const WithoutGstin: React.FC<WithoutGstinProps> = ({
  goBack,
  setShowContactDetails,
  sellerDetails,
  onUpdateValue,
  navigateToBusinessCategory,
  validateGST,
}) => {
  const [states, setStates] = useState<{ label: string; value: string }[]>([]);
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
  const { trackEvent } = useEventTracking();
  const [getStatesReq, getStatesRes] = useLazyGetAllStatesQuery();
  const [errors, setErrors] = useState<{
    companyName?: string;
    pinCode?: string;
  }>({});
  const validateFields = useCallback(() => {
    const newErrors: {
      companyName?: string;
      pinCode?: string;
      contactName?: string;
    } = {};

    if (!sellerDetails?.companyName?.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!sellerDetails?.contactName?.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    // if (sellerDetails?.pinCode && sellerDetails.pinCode.length !== 6) {
    //   newErrors.pinCode = 'Pin Code must be 6 digits';
    // }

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
          // setShowContactDetails();
          trackEvent(JTBDEventType.SIGNUP_COMPANY_DETAILS_NO_GSTIN, {
            ...sellerDetails,
          });
          navigateToBusinessCategory();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [validateFields]);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    // Set initial viewport width
    setViewportWidth(window.innerWidth);

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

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

  const horizontalLayout = viewportWidth > 600;

  console.log('sellerDetails', sellerDetails);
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
        <div
          style={{
            display: 'flex',
            flexDirection: horizontalLayout ? 'row' : 'column',
            gap: 16,
          }}
        >
          <div
            style={{
              flex: horizontalLayout ? 1 : 'auto',
            }}
            className="without-gst-form-wrapper"
          >
            <div className="detailsCompanyDetails">
              <div className="detailstop_sec">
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
                      focusInput={true}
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
                svg={SVGS.UserIconComponent}
                height={20}
                width={20}
                colors={{
                  fill: '#8C8C8C',
                }}
                className="GstinIcon"
              />
              <div className="detailsTrade_sec">
                <ZoInputText
                  title="Contact Name"
                  placeholder="Enter Contact Name"
                  value={sellerDetails?.contactName}
                  required={true}
                  onBlur={() => {}}
                  inputFieldProps={{
                    value: sellerDetails?.contactName,
                    onChange: (e: { target: { value: string } }) => {
                      const input = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                      const formatted = input
                        .split(' ')
                        .map(
                          (word) =>
                            word.charAt(0).toUpperCase() +
                            word.slice(1).toLowerCase(),
                        )
                        .join(' ');

                      onUpdateValue('contactName', formatted);
                    },
                  }}
                  name={'contactName'}
                  // extraTitle={{}
                  // <ZoTooltip
                  //   title={
                  //     'Example: Registered name is “abc” but the brand name can be “xyz”.'
                  //   }
                  //   arrowDirection="right"
                  // >
                  //   <img src={SVGS.InfoGreyFillIcon} />
                  // </ZoTooltip>
                  // }
                />
              </div>
            </div>
            {sellerDetails.isEmail ? (
              <div className="detailsTrade_sec_wrapper">
                <span className="PhoneIcon">
                  <CustomSvg
                    svg={SVGS.EmailIconComponent}
                    height={20}
                    width={20}
                    colors={{
                      fill: '#8C8C8C',
                    }}
                    className="GstinIcon"
                  />
                </span>
                <div className="contactInfo">
                  <label>Email</label>
                  <p className="primary-font-regular">
                    {sellerDetails?.emailId}{' '}
                    <span className="icon" style={{ marginLeft: '2px' }}>
                      <img
                        src={SVGS.SuccessTick}
                        width={20}
                        height={20}
                        className="SuccessTick"
                      />
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="detailsTrade_sec_wrapper">
                <span className="PhoneIcon">
                  <CustomSvg
                    svg={SVGS.PhoneIconComponent}
                    height={20}
                    width={20}
                    colors={{
                      fill: '#8C8C8C',
                    }}
                    className="GstinIcon"
                  />
                </span>
                <div className="contactInfo">
                  <label>Mobile Number</label>
                  <p className="primary-font-regular">
                    +91 {sellerDetails?.phoneNumber}{' '}
                    <span className="icon" style={{ marginLeft: '2px' }}>
                      <img
                        src={SVGS.SuccessTick}
                        width={20}
                        height={20}
                        className="SuccessTick"
                      />
                    </span>
                  </p>
                </div>
              </div>
            )}

            {!horizontalLayout && <img src={SVGS.VerticalDivider} />}

            {!horizontalLayout && (
              <div
                style={{
                  borderRadius: '8px',
                  background:
                    'linear-gradient(213deg, #CEEAF9 12.4%, #FFF 61.95%)',
                  display: 'flex',
                  padding: '16px',
                  marginTop: 16,
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  alignSelf: 'stretch',
                }}
              >
                <div
                  style={{
                    color: '#262626',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: '22px',
                  }}
                >
                  Quick Setup with GSTIN (Optional)
                </div>
                <div
                  style={{
                    color: '#595959',
                    textAlign: 'center',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '20px',
                  }}
                >
                  Have a GSTIN? Enter it below and we'll instantly fill your
                  company details - saving you time and ensuring accuracy.
                </div>
                <div style={{ width: '100%' }}>
                  <ZoInputText
                    title={'GST Number'}
                    name={'gstin'}
                    required={false}
                    value={sellerDetails?.gstin}
                    onBlur={() => {}}
                    focusInput={false}
                    inputFieldProps={{
                      name: 'gstin',
                      placeholder: 'Provide your GST Number',
                      value: sellerDetails?.gstin,
                      onChange: (e: { target: { value: string } }) => {
                        const regex = /^[0-9A-Za-z]{0,15}$/;
                        if (regex.test(e.target.value)) {
                          onUpdateValue('gstin', e.target.value?.toUpperCase());
                        }
                      },
                      maxLength: 15,
                    }}
                    // error={!!gstErrorMessage}
                    endAdornment={
                      <span
                        className="text-gray-500"
                        style={{
                          fontSize: '12px',
                          lineHeight: '16px',
                          color: '#8c8c8c',
                        }}
                      >
                        {sellerDetails?.gstin?.length}/15{' '}
                      </span>
                    }
                  />
                  {/* {gstErrorMessage && (
                <div className="gstErrorMsg">
                  <img
                    src={SVGS.ErrorIcon}
                    width={16}
                    height={16}
                    className="ErrorIcon"
                  />
                  {gstErrorMessage}
                </div>
              )} */}
                </div>
                <div
                  style={{
                    borderRadius: '4px',
                    border: '1px solid #32A7E8',
                    display: 'flex',
                    padding: '12px 16px',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '8px',
                    alignSelf: 'stretch',
                    color: '#32A7E8',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: '14px',
                    lineHeight: '20px',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    validateGST();
                  }}
                >
                  Fetch Details
                </div>
              </div>
            )}

            {/* <div className="detailAddress_sec">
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
          </div> */}
          </div>
          {horizontalLayout && <img src={SVGS.HorizontalDivider} />}
          {horizontalLayout && (
            <div
              style={{
                borderRadius: '8px',
                background:
                  'linear-gradient(213deg, #CEEAF9 12.4%, #FFF 61.95%)',
                display: 'flex',
                padding: '16px',
                marginTop: 16,
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                alignSelf: 'stretch',
                flex: horizontalLayout ? 1 : 'auto',
              }}
            >
              <div
                style={{
                  color: '#262626',
                  textAlign: 'center',
                  fontWeight: 600,
                  fontSize: '16px',
                  lineHeight: '22px',
                }}
              >
                Quick Setup with GSTIN (Optional)
              </div>
              <div
                style={{
                  color: '#595959',
                  textAlign: 'center',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '20px',
                }}
              >
                Have a GSTIN? Enter it below and we'll instantly fill your
                company details - saving you time and ensuring accuracy.
              </div>
              <div style={{ width: '100%' }}>
                <ZoInputText
                  title={'GST Number'}
                  name={'gstin'}
                  required={false}
                  value={sellerDetails?.gstin}
                  onBlur={() => {}}
                  focusInput={false}
                  inputFieldProps={{
                    name: 'gstin',
                    placeholder: 'Provide your GST Number',
                    value: sellerDetails?.gstin,
                    onChange: (e: { target: { value: string } }) => {
                      const regex = /^[0-9A-Za-z]{0,15}$/;
                      if (regex.test(e.target.value)) {
                        onUpdateValue('gstin', e.target.value?.toUpperCase());
                      }
                    },
                    maxLength: 15,
                  }}
                  // error={!!gstErrorMessage}
                  endAdornment={
                    <span
                      className="text-gray-500"
                      style={{
                        fontSize: '12px',
                        lineHeight: '16px',
                        color: '#8c8c8c',
                      }}
                    >
                      {sellerDetails?.gstin?.length}/15{' '}
                    </span>
                  }
                />
                {/* {gstErrorMessage && (
                <div className="gstErrorMsg">
                  <img
                    src={SVGS.ErrorIcon}
                    width={16}
                    height={16}
                    className="ErrorIcon"
                  />
                  {gstErrorMessage}
                </div>
              )} */}
              </div>
              <div
                style={{
                  borderRadius: '4px',
                  border: '1px solid #32A7E8',
                  display: 'flex',
                  padding: '12px 16px',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '8px',
                  alignSelf: 'stretch',
                  color: '#32A7E8',
                  textAlign: 'center',
                  fontWeight: 600,
                  fontSize: '14px',
                  lineHeight: '20px',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  validateGST();
                }}
              >
                Fetch Details
              </div>
            </div>
          )}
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
                <SVGS.RightArrowComponent
                  // height={20}
                  // width={20}
                  fill={
                    isEmpty(sellerDetails?.companyName) ||
                    isEmpty(sellerDetails?.contactName)
                      ? '#454545'
                      : '#FFFFFF'
                  }
                  stroke={
                    isEmpty(sellerDetails?.companyName) ||
                    isEmpty(sellerDetails?.contactName)
                      ? '#454545'
                      : '#FFFFFF'
                  }
                  // colors={{
                  //   stroke:
                  //     isEmpty(sellerDetails?.companyName) ||
                  //     isEmpty(sellerDetails?.contactName)
                  //       ? '#454545'
                  //       : '#FFFFFF',
                  //   fill:
                  //     isEmpty(sellerDetails?.companyName) ||
                  //     isEmpty(sellerDetails?.contactName)
                  //       ? '#454545'
                  //       : '#FFFFFF',
                  // }}
                  className="GstinIcon"
                />
                {/* <CustomSvg
                  svg={SVGS.RightArrowComponent}
                  height={20}
                  width={20}
                  colors={{
                    stroke: isEmpty(sellerDetails?.companyName)
                      ? '#8C8C8C'
                      : '#FFFFFF',
                    fill: isEmpty(sellerDetails?.companyName)
                      ? '#8C8C8C'
                      : '#FFFFFF',
                  }}
                  className="GstinIcon"
                /> */}
                {/* <img
                  src={SVGS.ArrowRight}
                  width={20}
                  height={20}
                  className="ArrowRight"
                /> */}
              </span>
            }
            disabled={
              isEmpty(sellerDetails?.companyName) ||
              isEmpty(sellerDetails?.contactName)
            }
            // onClick={() => console.log('Continue with company details')}
            onClick={() => {
              if (validateFields()) {
                trackEvent(JTBDEventType.SIGNUP_COMPANY_DETAILS_NO_GSTIN, {
                  ...sellerDetails,
                });
                navigateToBusinessCategory();
                // setShowContactDetails();
              }
            }}
            className="sign-up-now-btn"
          />
        </div>
      </div>
    </SignUpContainer>
  );
};
