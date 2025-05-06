import React, { useEffect, useState } from 'react';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import './companyDetailsScreen.scss';
import { SVGS } from '../assets';
import Button from '@mui/material/Button';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import {
  SellerDetails,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';
import { CustomSvg } from '@zonofi/shared';

interface CompanyDetailsScreenProps {
  goBack: () => void;
  setShowContactDetails: () => void;
  sellerDetails: SellerDetails;
  onUpdateValue: (key: string, value: string) => void;
}

export const CompanyDetailsScreen: React.FC<CompanyDetailsScreenProps> = ({
  goBack,
  setShowContactDetails,
  sellerDetails,
  onUpdateValue,
}) => {
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [states, setStates] = useState<{ label: string; value: string }[]>([]);
  const [getStatesReq, getStatesRes] = useLazyGetAllStatesQuery();
  const [errors, setErrors] = useState<{
    pinCode?: string;
  }>({});
  const validateFields = () => {
    const newErrors: { companyName?: string; pinCode?: string } = {};

    if (sellerDetails?.pinCode && sellerDetails.pinCode?.length !== 6) {
      newErrors.pinCode = 'Pin Code must be 6 digits';
    }

    setErrors(newErrors);

    return Object.keys(newErrors)?.length === 0;
  };
  useEffect(() => {
    getStatesReq();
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
  return (
    <SignUpContainer customClass="custom">
      <div className="company-details-screen">
        <div className="company-details-screen-header">
          <h2 className="primary-font-semibold seller-font-size-heading heading">
            Company Details
          </h2>
          <span className="primary-font-regular seller-font-size-medium sub-heading">
            Your registered company information as per GST records.
          </span>
        </div>
        <div className="detailsSection">
          <div className="detailstop_sec">
            <h3 className="primary-font-semibold">Details</h3>
            <div className="company-details-grid">
              <div className="company-detail-item">
                <span className="icon">
                  <CustomSvg
                    svg={SVGS.CompanyNameIconComponent}
                    height={20}
                    width={20}
                    colors={{
                      fill: '#8C8C8C',
                    }}
                    className="GstinIcon"
                  />
                </span>
                <div className="content">
                  <label>Company Name</label>
                  <span className="primary-font-regular seller-font-size-medium company-detail-item-text">
                    {sellerDetails?.companyName}
                  </span>
                </div>
              </div>
              {sellerDetails?.gstin && sellerDetails?.gstin?.length !== 0 && (
                <div className="company-detail-item">
                  <span className="icon">
                    <CustomSvg
                      svg={SVGS.GstinIconComponent}
                      height={20}
                      width={20}
                      colors={{
                        fill: '#8C8C8C',
                      }}
                      className="GstinIcon"
                    />
                  </span>
                  <div className="content">
                    <label>GSTIN</label>
                    <span className="primary-font-regular seller-font-size-medium company-detail-item-text">
                      {sellerDetails?.gstin}{' '}
                      <img
                        src={SVGS.SuccessTick}
                        width={20}
                        height={20}
                        className="SuccessTick"
                      />
                    </span>
                  </div>
                </div>
              )}
              {sellerDetails?.gstValidTill && (
                <div className="company-detail-item">
                  <span className="icon">
                    <CustomSvg
                      svg={SVGS.CalendarIconComponent}
                      height={20}
                      width={20}
                      colors={{
                        fill: '#8C8C8C',
                      }}
                      className="GstinIcon"
                    />
                  </span>
                  <div className="content">
                    <label>Valid Till</label>
                    <span className="primary-font-regular seller-font-size-medium company-detail-item-text">
                      {sellerDetails?.gstValidTill}
                    </span>
                  </div>
                </div>
              )}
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
                placeholder="Enter Trade name"
                value={sellerDetails?.tradeName}
                onBlur={() => {}}
                inputFieldProps={{
                  value: sellerDetails?.tradeName,
                  onChange: (e: { target: { value: string } }) =>
                    onUpdateValue('tradeName', e.target.value),
                }}
                name={''}
              />
              <span className="tradeContent">
                <span>
                  <img
                    src={SVGS.Info}
                    width={20}
                    height={20}
                    className="Info"
                  />
                </span>
                Example: Registered name is “abc” but the brand name can be
                “xyz”.
              </span>
            </div>
          </div>
          <div className="detailAddress_sec">
            <div className="headingSec">
              <h3 className="primary-font-semibold">Company Address</h3>
              {!isEditingAddress && (
                <Button
                  className="editbutton"
                  variant="text"
                  onClick={() => setIsEditingAddress(true)}
                >
                  Edit
                </Button>
              )}
            </div>

            {!isEditingAddress ? (
              <div className="addressSection">
                <span className="icon">
                  <img
                    src={SVGS.Location}
                    width={20}
                    height={20}
                    className="Location"
                  />
                </span>
                <div className="content">
                  <label>Address</label>
                  <p className="primary-font-regular">
                    {sellerDetails?.address
                      ? `${sellerDetails?.address}, `
                      : ''}{' '}
                    {sellerDetails?.city ? `${sellerDetails?.city}, ` : ''}
                    {sellerDetails?.state ? `${sellerDetails?.state}, ` : ''}
                    {sellerDetails?.pinCode
                      ? `- ${sellerDetails?.pinCode}`
                      : ''}
                  </p>
                </div>
              </div>
            ) : (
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
                      placeholder="5th floor, Cross Street 1, Whitefields, Hitech City"
                      value={sellerDetails?.address}
                      title="Address"
                      onBlur={() => {}}
                      inputFieldProps={{
                        value: sellerDetails?.address,
                        onChange: (e: { target: { value: string } }) =>
                          onUpdateValue('address', e.target.value),
                      }}
                      name=""
                    />
                  </div>
                  <div className="editaddress_bottom">
                    <ZoInputText
                      name="city"
                      title="City"
                      placeholder="City"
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
                      placeholder="State"
                      onSelectValue={(val: string) =>
                        onUpdateValue('state', val)
                      }
                      options={states}
                    />
                    <div className="pincode_sec">
                      <ZoInputText
                        title="Pin Code"
                        placeholder="500081"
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
                          <span className="text-gray-500">
                            {' '}
                            {sellerDetails?.pinCode?.length}/6{' '}
                          </span>
                        }
                        name=""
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
            )}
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
            // onClick={() => console.log('Continue with company details')}
            onClick={() => {
              if (validateFields()) {
                setShowContactDetails();
              }
            }}
            className="sign-up-now-btn"
            disabled={sellerDetails?.companyName?.length === 0}
          />
        </div>
      </div>
    </SignUpContainer>
  );
};
