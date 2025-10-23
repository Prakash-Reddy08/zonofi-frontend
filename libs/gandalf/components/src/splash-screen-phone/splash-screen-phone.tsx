import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import { SVGS } from '../assets';
import './splash-screen-phone.scss';
import { ZoInputText } from '../zo-input-text-temp/zo-input-text-temp';
import { SellerDetails } from '@zonofi/zo-types';
import { useSplashScreenPhone } from './hooks/use-splash-screen-phone';
import { SwipeableDrawer } from '../swipeable-drawer/swipeable-drawer';
import { CountriesList } from '../countries-list/countries-list';
import { CountryObject, digitCounts } from '@zonofi/i18n';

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
    closeCountriesDrawer,
    countryDrawerOpen,
    countryObjectToLocal,
    inputErrors,
    imageHandlers,
    isSendingOtp,
    loginVal,
    mobileInputRef,
    navigateToLogin,
    onChange,
    onGenerateOtp,
    openCountriesDrawer,
    selectedCountry,
    setSelectedCountry,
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
            <img
              src={SVGS.RightArrowBlue}
              alt=""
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
          <SVGS.RightArrowComponent
            fill="#000000"
            stroke="#000000"
            className="navigate-left-icon"
          />
        </div>
        <img src={imageUrl} alt="" className="splash-screen-phone-body-image" />
        <div
          className="navigate-right"
          onClick={goToNextScreen}
          style={screenNumber === 4 ? { visibility: 'hidden' } : {}}
        >
          <SVGS.RightArrowComponent
            fill="#000000"
            stroke="#000000"
            className="navigate-right-icon"
          />
        </div>
      </div>
      <div className="splash-screen-phone-footer">
        <div className="splash-screen-phone-footer-text" {...textHandlers}>
          {heading}
          {description}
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
            <div className="input-container" ref={mobileInputRef}>
              <ZoInputText
                name=""
                focusInput={true}
                inputFieldProps={{
                  name: 'loginVal',
                  value: loginVal,
                  onChange: onChange,
                  maxLength: digitCounts[selectedCountry?.code],
                }}
                error={inputErrors?.isError}
                onBlur={() => {}}
                placeholder="Enter Mobile no"
                startAdornment={
                  <span
                    onClick={() =>
                      countryDrawerOpen
                        ? closeCountriesDrawer()
                        : openCountriesDrawer()
                    }
                    className="input-dial-code"
                  >
                    {`${selectedCountry?.dial_code} (${selectedCountry?.code})`}{' '}
                    <img
                      src={SVGS.SelectArrowDown}
                      alt=""
                      width={15}
                      height={15}
                    />
                  </span>
                }
                containerStyles={{
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                }}
              />
              <SwipeableDrawer
                open={countryDrawerOpen}
                anchorRef={mobileInputRef}
                openDrawer={openCountriesDrawer}
                closeDrawer={closeCountriesDrawer}
              >
                <CountriesList
                  closeCountriesDrawer={closeCountriesDrawer}
                  selectedCountry={selectedCountry}
                  setSelectedCountry={(country: CountryObject) => {
                    onUpdateValue('dial_code', selectedCountry?.dial_code);
                    setSelectedCountry(country);
                    countryObjectToLocal(country);
                  }}
                  showCountryCode={true}
                />
              </SwipeableDrawer>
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
                  className="splash-screen-phone-footer-error-icon"
                  alt="Error icon"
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
