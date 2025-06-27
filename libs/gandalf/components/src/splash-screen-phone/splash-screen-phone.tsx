import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import { SVGS } from '../assets';
import './splash-screen-phone.scss';
import { ZoInputText } from '../zo-input-text-temp/zo-input-text-temp';
import { SellerDetails } from '@zonofi/zo-types';
import { useSplashScreenPhone } from './hooks/use-splash-screen-phone';
import { CustomSvg } from '@zonofi/shared/custom-svg/custom-svg';

interface SplashScreenProps {
  description: JSX.Element;
  goBack: () => void;
  goToNextScreen: () => void;
  heading: JSX.Element;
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
    navigateToLogin,
    onChange,
    onGenerateOtp,
    textHandlers,
  } = useSplashScreenPhone({
    goBack,
    goToNextScreen,
    onUpdateValue,
    screenNumber,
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
        <ZoButton
          onClick={navigateToLogin}
          label={'Login'}
          endIcon={
            <CustomSvg
              svg={SVGS.RightArrowComponent}
              colors={{
                fill: '#32A7E8',
                stroke: '#32A7E8',
              }}
              width={15}
              height={13}
              className="navigate-right-icon"
            />
          }
          className="splash-screen-phone-header-button primary-font-semibold"
        />
      </div>
      <div
        className="splash-screen-phone-body"
        style={screenNumber === 0 ? { paddingTop: '70px' } : {}}
        {...imageHandlers}
      >
        <div
          className="navigate-left"
          onClick={goBack}
          style={screenNumber === 0 ? { visibility: 'hidden' } : {}}
        >
          <CustomSvg
            svg={SVGS.RightArrowComponent}
            colors={{
              fill: '#000000',
              stroke: '#000000',
            }}
            className="navigate-left-icon"
          />
        </div>
        <img src={imageUrl} alt="" className="splash-screen-phone-body-image" />
        <div
          className="navigate-right"
          onClick={goToNextScreen}
          style={screenNumber === 4 ? { visibility: 'hidden' } : {}}
        >
          <CustomSvg
            svg={SVGS.RightArrowComponent}
            colors={{
              fill: '#000000',
              stroke: '#000000',
            }}
            className="navigate-right-icon"
          />
        </div>
      </div>
      <div className="splash-screen-phone-footer">
        <div className="splash-screen-phone-footer-text" {...textHandlers}>
          <div className="splash-screen-footer-text">
            {heading}
            {description}
          </div>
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
            <div className="input-container">
              <ZoInputText
                name=""
                focusInput={true}
                inputFieldProps={{
                  name: 'loginVal',
                  value: loginVal,
                  onChange: onChange,
                  maxLength: !sellerDetails?.isEmail ? 10 : undefined,
                }}
                error={inputErrors?.isError}
                onBlur={() => {}}
                placeholder="Enter Mobile no / Email"
                startAdornment={sellerDetails?.isEmail ? '' : '+91'}
                containerStyles={{
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                }}
              />
              <ZoButton
                className="input-button"
                label={''}
                isLoading={isSendingOtp}
                onClick={onGenerateOtp}
                startIcon={<img src={SVGS.RightArrowIcon} alt="" />}
              />
            </div>
            {inputErrors?.isError && (
              <div className="splash-screen-phone-footer-error">
                <img
                  src={SVGS.InputInfoError}
                  alt=""
                  className="splash-screen-phone-footer-error-icon"
                />
                <span className="splash-screen-phone-footer-error-text primary-font-regular">
                  {inputErrors?.errorMsg}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
