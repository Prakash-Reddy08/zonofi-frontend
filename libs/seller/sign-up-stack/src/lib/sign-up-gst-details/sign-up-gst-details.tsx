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
          <span className="primary-font-semibold seller-font-size-medium heading">
            We noticed you’re not registered with us yet!
          </span>
          <span className="primary-font-regular seller-font-size-medium sub-heading">
            Let's complete your seller registration. Please enter your GSTIN to
            verify your business details.
          </span>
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
      <span className="primary-font-regular seller-font-size-regular gst-text">
        We use your GSTIN to retrieve business details and <br />
        set up your seller profile.
      </span>
    </SignUpContainer>
  );
};
