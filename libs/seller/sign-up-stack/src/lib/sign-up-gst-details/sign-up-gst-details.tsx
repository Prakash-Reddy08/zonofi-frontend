import React, { useEffect } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { SVGS } from '../assets';
import Button from '@mui/material/Button';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import './sign-up-gst-details.scss';
import { SellerDetails } from '@zonofi/seller-rtk-store';

interface SignUpGSTDetailsProps {
  setShowWithoutGstin: () => void;
  sellerDetails: SellerDetails;
  onUpdateValue: (key: string, value: string) => void;
  validateGST: () => void;
  isValidatingGST: boolean;
}

export const SignUpGSTDetails: React.FC<SignUpGSTDetailsProps> = ({
  setShowWithoutGstin,
  sellerDetails,
  onUpdateValue,
  validateGST,
  isValidatingGST,
}) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        validateGST();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [validateGST]);
  return (
    <SignUpContainer>
      <div className="gstin_screen">
        <div className="gstintop_sec">
          <h2 className="primary-font-bold">Let's get you registered!</h2>
          <p className="primary-font-regular">
            We noticed you aren't registered as a seller yet. Please enter your
            GSTIN so we can verify your details.
          </p>
        </div>
        <div className="gstin_screen_sec">
          <ZoInputText
            title={'GSTIN'}
            name={'gstin'}
            required={true}
            value={sellerDetails?.gstin}
            onBlur={() => {}}
            focusInput={true}
            inputFieldProps={{
              name: 'gstin',
              value: sellerDetails?.gstin,
              onChange: (e: { target: { value: string } }) => {
                const regex = /^[0-9A-Za-z]{0,15}$/;
                if (regex.test(e.target.value)) {
                  onUpdateValue('gstin', e.target.value?.toUpperCase());
                }
              },
              maxLength: 15,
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
                {sellerDetails?.gstin?.length}/15{' '}
              </span>
            }
          />
          <p className="sellerProfile">
            <img
              src={SVGS.InfoIcon}
              width={16}
              height={16}
              className="InfoIcon"
            />
            We use your GSTIN to fetch your business information and set up your
            seller profile.
          </p>
          <ZoButton
            onClick={validateGST}
            isLoading={isValidatingGST}
            label={'Validate GSTIN'}
            className="sign-up-now-btn"
            disabled={sellerDetails?.gstin?.length !== 15}
          />
          <span className="dontGstin primary-font-semibold">
            I don't have GSTIN{' '}
            <Button
              className="fillform"
              variant="text"
              onClick={() => {
                onUpdateValue('gstin', '');
                setShowWithoutGstin();
              }}
            >
              Fill Form
              <img
                src={SVGS.RightArrow}
                width={16}
                height={16}
                className="rightarrow"
              />
            </Button>
          </span>
        </div>
      </div>
    </SignUpContainer>
  );
};
