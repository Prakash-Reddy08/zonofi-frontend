import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import { SVGS } from '../assets';
import './splash-screen-phone.scss';
import { ZoInputText } from '../zo-input-text-temp/zo-input-text-temp';
import { SellerDetails } from '@zonofi/zo-types';
import { useSplashScreenPhone } from './hooks/use-splash-screen-phone';

interface SplashScreenProps {
  description: string;
  goBack: () => void;
  goToNextScreen: () => void;
  heading: string;
  imageUrl: string;
  onUpdateValue?: (key: string, value: string | boolean) => void;
  primaryBtnText: string;
  screenNumber: number;
  secondaryBtnText: string;
  sellerDetails?: SellerDetails;
}

export const SplashScreenPhone: React.FC<SplashScreenProps> = ({
  description,
  goBack,
  goToNextScreen,
  heading,
  imageUrl,
  onUpdateValue,
  primaryBtnText,
  screenNumber,
  secondaryBtnText,
  sellerDetails,
}) => {
  const {
    inputErrors,
    imageHandlers,
    isSendingOtp,
    loginVal,
    onChange,
    onGenerateOtp,
    textHandlers,
  } = useSplashScreenPhone({
    goBack,
    goToNextScreen,
    onUpdateValue,
    sellerDetails,
  });

  return (
    <div className="splash-screen-phone">
      <div className="splash-screen-phone-header">
        <img
          src={SVGS.ZotokLogo}
          alt=""
          className="splash-screen-phone-header-image"
        />
      </div>
      <div
        className="splash-screen-phone-body"
        style={screenNumber === 0 ? { paddingTop: '70px' } : {}}
        {...imageHandlers}
      >
        <img src={imageUrl} alt="" className="splash-screen-phone-body-image" />
      </div>
      <div className="splash-screen-phone-footer">
        <div className="splash-screen-phone-footer-text" {...textHandlers}>
          {heading.split('<br />').map((item) => (
            <span className="splash-screen-phone-footer-text-heading primary-font-bold">
              {item}
            </span>
          ))}
          {description.split('<br />').map((item) => (
            <span className="splash-screen-phone-footer-text-description primary-font-regular">
              {item}
            </span>
          ))}
        </div>
        <div className="splash-screen-phone-footer-buttons">
          <div className="splash-screen-phone-footer-identifier">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="identifier-circle"
                style={screenNumber === i ? { backgroundColor: '#32A7E8' } : {}}
              ></span>
            ))}
          </div>
          <div className="splash-screen-phone-footer-input">
            <ZoInputText
              name=""
              focusInput={true}
              inputFieldProps={{
                name: 'loginVal',
                value: loginVal,
                onChange: onChange,
                maxLength: !sellerDetails?.isEmail ? 10 : undefined,
              }}
              onBlur={() => {}}
              placeholder="Enter Mobile no / Email"
              startAdornment={sellerDetails?.isEmail ? '' : '+91'}
              containerStyles={{
                backgroundColor: '#ffffff',
                borderRadius: '6px',
              }}
              error={inputErrors?.isError}
              helperText={inputErrors?.errorMsg}
              helperTextProps={{
                style: {
                  color: '#DD360C',
                },
              }}
              showIcon={inputErrors?.isError}
            />
            <ZoButton
              className="input-button"
              label={''}
              isLoading={isSendingOtp}
              onClick={onGenerateOtp}
              startIcon={<img src={SVGS.RightArrowIcon} alt="" />}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
