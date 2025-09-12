// SplashCarousel.tsx
import React from 'react';
import './splash-screen-new.scss';
import { GIFS, SVGS } from '../assets';
import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import { CustomSvg } from '@zonofi/shared/custom-svg/custom-svg';
import { ZoInputText } from '../zo-input-text-temp/zo-input-text-temp';
import { useSplashScreen } from './use-splash-screen';

const slides: {
  title: JSX.Element;
  media: {
    desktop: string;
    mobile: string;
  };
  description: JSX.Element;
}[] = [
  {
    title: (
      <span className="splash-screen-new-footer-text-heading primary-font-bold">
        Achieve a 5–15% increase in{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        attributable sales acceleration
      </span>
    ),
    media: {
      desktop: GIFS.DesktopSplashScreen1,
      mobile: GIFS.MobileSplashScreen1,
    },
    description: (
      <span className="splash-screen-new-footer-text-description primary-font-regular">
        Delivered directly through GenAI on WhatsApp{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        for instant, personalised engagement.
      </span>
    ),
  },
  {
    title: (
      <span className="splash-screen-new-footer-text-heading primary-font-bold">
        Increase reach to 1.5x - 2x{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        customers with same salesforce
      </span>
    ),
    media: {
      desktop: GIFS.DesktopSplashScreen2,
      mobile: GIFS.MobileSplashScreen2,
    },
    description: (
      <span className="splash-screen-new-footer-text-description primary-font-regular">
        Using differentiated channel communication
      </span>
    ),
  },
  {
    title: (
      <span className="splash-screen-new-footer-text-heading primary-font-bold">
        Enable two-way{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        conversation to collect 24X7 orders
      </span>
    ),
    media: {
      desktop: GIFS.DesktopSplashScreen3,
      mobile: GIFS.MobileSplashScreen3,
    },
    description: (
      <span className="splash-screen-new-footer-text-description primary-font-regular">
        Send bulk messages, use GenAI bot to{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        respond on price, availability, scheme etc.
      </span>
    ),
  },
  {
    title: (
      <span className="splash-screen-new-footer-text-heading primary-font-bold">
        Send automated info on{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        orders, invoices, payments, ledger
      </span>
    ),
    media: {
      desktop: GIFS.DesktopSplashScreen4,
      mobile: GIFS.MobileSplashScreen4,
    },
    description: (
      <span className="splash-screen-new-footer-text-description primary-font-regular">
        One Click sync with Tally/ ERPs to WhatsApp
      </span>
    ),
  },
  {
    title: (
      <span className="splash-screen-new-footer-text-heading primary-font-bold">
        Use Secondary{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        Sales Data on WhatsApp
      </span>
    ),
    media: {
      desktop: GIFS.DesktopSplashScreen5,
      mobile: GIFS.MobileSplashScreen5,
    },
    description: (
      <span className="splash-screen-new-footer-text-description primary-font-regular">
        For Zero Leakage schemes & targeted messaging
      </span>
    ),
  },
];

interface SplashScreenNewProps {
  onUpdateValue?: (key: string, value: string | boolean) => void;
}

export const SplashScreenNew: React.FC<SplashScreenNewProps> = ({
  onUpdateValue,
}) => {
  const {
    inputErrors,
    isSendingOtp,
    loginVal,
    navigateToLogin,
    onChange,
    onGenerateOtp,
    containerRef,
    currentSlide,
    isMobile,
    loaderRefs,
    mediaRefs,
    nextSlide,
    previousSlide,
    totalSlides,
    updateSlide,
  } = useSplashScreen({
    onUpdateValue,
    slides,
  });

  return (
    <div className="splash-container">
      <div className="carousel-wrapper" ref={containerRef}>
        <div className="splash-screen-new-phone-header">
          <img
            src={SVGS.ZotokLogo}
            alt=""
            className="splash-screen-new-phone-header-image"
          />
          <ZoButton
            onClick={navigateToLogin}
            label={'Login'}
            endIcon={
              <CustomSvg
                svg={SVGS.RightArrowComponent}
                colors={{
                  fill: '#000000',
                  stroke: '#000000',
                }}
                width={15}
                height={13}
                className="navigate-right-icon"
              />
            }
            className="splash-screen-new-phone-header-button primary-font-semibold"
          />
        </div>
        <div
          className="slides-container"
          style={{ transform: `translateX(-${currentSlide * 20}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
            >
              <div className="slide-content">
                <div className="media-container">
                  <div className="loader-container">
                    <div
                      className="loader"
                      ref={(el) => (loaderRefs.current[index] = el)}
                    />
                  </div>

                  <img
                    ref={(el) => {
                      if (el) {
                        mediaRefs.current[index] = el;
                        el.onload = () => {
                          loaderRefs.current[index]?.classList.add('hidden');
                          el.classList.add('loaded');
                        };
                        el.onerror = () => {
                          loaderRefs.current[index]?.classList.add('hidden');
                        };
                      }
                    }}
                    className="media-content"
                    src={isMobile ? slide.media.mobile : slide.media.desktop}
                    alt={`Slide ${index}`}
                  />
                </div>
                <div className="slide-body">
                  <span className="slide-body-heading primary-font-bold">
                    {slide.title}
                  </span>

                  <span className="slide-body-description primary-font-regular">
                    {slide.description}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="splash-screen-new-phone-footer-input">
          <div className="input-container">
            <ZoInputText
              name=""
              focusInput={true}
              inputFieldProps={{
                name: 'loginVal',
                value: loginVal,
                onChange: onChange,
                maxLength: 10,
              }}
              error={inputErrors?.isError}
              onBlur={() => {}}
              placeholder="Enter Mobile no"
              startAdornment={'+91'}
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
            <div className="splash-screen-new-phone-footer-error">
              <img
                src={SVGS.InputInfoError}
                alt=""
                className="splash-screen-new-phone-footer-error-icon"
              />
              <span className="splash-screen-new-phone-footer-error-text primary-font-regular">
                {inputErrors?.errorMsg}
              </span>
            </div>
          )}
        </div>

        <div className="navigation">
          <button
            className="nav-btn"
            onClick={previousSlide}
            style={{
              ...(currentSlide === 0 && { visibility: 'hidden' }),
            }}
            disabled={currentSlide === 0}
          >
            Previous
          </button>
          <div className="indicators">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`indicator ${i === currentSlide ? 'active' : ''}`}
                onClick={() => updateSlide(i)}
              />
            ))}
          </div>
          <button
            className="nav-btn"
            onClick={nextSlide}
            style={{
              ...(currentSlide === totalSlides - 1 && { visibility: 'hidden' }),
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
