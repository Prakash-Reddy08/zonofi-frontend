import React, { useEffect, useState } from 'react';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import './without-gstin.scss';
import { SVGS } from '../assets';
import Button from '@mui/material/Button';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import {
  SellerDetails,
  useLazyGetAllStatesQuery,
} from '@zonofi/seller-rtk-store';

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
  const [getStatesReq, getStatesRes] = useLazyGetAllStatesQuery();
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
            value: state?.stateCode,
          });
        }
      });
      setStates(list);
    }
  }, [getStatesRes]);
  return (
    <SignUpContainer customClass="custom">
      <div className="without_gstin">
        <h2 className="primary-font-semibold seller-font-size-heading">
          Company Details
        </h2>
        <p className="primary-font-regular">Any description here...</p>
        <div className="detailsSection">
          <div className="detailstop_sec">
            <h3 className="primary-font-semibold">Details</h3>
          </div>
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
              name={''}
            />
          </div>
          <div className="detailsTrade_sec">
            <ZoInputText
              title="Trade Name"
              placeholder="Enter Trade name"
              value={sellerDetails?.tradeName}
              onBlur={() => {}}
              startAdornment={
                <span>
                  <img
                    src={SVGS.TradeIcon}
                    width={20}
                    height={20}
                    className="TradeIcon"
                  />
                </span>
              }
              inputFieldProps={{
                value: sellerDetails?.tradeName,
                onChange: (e: { target: { value: string } }) =>
                  onUpdateValue('tradeName', e.target.value),
              }}
              name={''}
            />
          </div>
          <div className="detailAddress_sec">
            <div className="headingSec">
              <h3 className="primary-font-semibold">Company Address</h3>
            </div>
            <div className="editableAddressSection">
              <div className="editaddres_top">
                <ZoInputText
                  placeholder="5th floor, Cross Street 1, Whitefields, Hitech City"
                  value={sellerDetails?.address}
                  title="Address"
                  startAdornment={
                    <span className="icon">
                      <img
                        src={SVGS.Location}
                        width={20}
                        height={20}
                        className="Location"
                      />
                    </span>
                  }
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
                  title="city"
                  placeholder="City"
                  value={sellerDetails?.city}
                  onBlur={() => {}}
                  inputFieldProps={{
                    value: sellerDetails?.city,
                    onChange: (e: { target: { value: string } }) => {
                      const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                      onUpdateValue('city', value);
                    },
                  }}
                />
                <ZoSelect
                  title="State"
                  value={sellerDetails?.state}
                  placeholder="State"
                  onSelectValue={(val: string) => onUpdateValue('state', val)}
                  options={states}
                />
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
                      {sellerDetails?.pinCode?.length}/6{' '}
                    </span>
                  }
                  name=""
                />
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
            // onClick={() => console.log('Continue with company details')}
            onClick={() => setShowContactDetails()}
            className="sign-up-now-btn"
          />
        </div>
      </div>
    </SignUpContainer>
  );
};
