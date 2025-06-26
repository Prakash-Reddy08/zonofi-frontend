import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import { SVGS } from '../assets';
import './splash-screen.scss';

interface SplashScreenProps {
  description: JSX.Element;
  goBack: () => void;
  goToNextScreen: () => void;
  heading: JSX.Element;
  imageUrl: string;
  primaryBtnText: string;
  screenNumber: number;
  secondaryBtnText: string;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  description,
  goBack,
  goToNextScreen,
  heading,
  imageUrl,
  primaryBtnText,
  screenNumber,
  secondaryBtnText,
}) => {
  return (
    <div className="splash-screen">
      <div className="splash-screen-header">
        <img
          src={SVGS.ZotokLogo}
          alt=""
          className="splash-screen-header-image"
        />
      </div>
      <div
        className="splash-screen-body"
        style={screenNumber === 0 ? { paddingTop: '70px' } : {}}
      >
        <img src={imageUrl} alt="" className="splash-screen-body-image" />
      </div>
      <div className="splash-screen-footer">
        <div className="splash-screen-footer-text">
          {heading}
          {description}
        </div>
        <div className="splash-screen-footer-buttons">
          <ZoButton
            className="splash-screen-footer-buttons-back"
            label={secondaryBtnText}
            onClick={goBack}
          />
          <div className="splash-screen-footer-identifier">
            <span
              className="identifier-circle"
              style={screenNumber === 0 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 1 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 2 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 3 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 4 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
          </div>
          <ZoButton
            className="splash-screen-footer-buttons-continue"
            endIcon={<img src={SVGS.RightArrow} />}
            label={primaryBtnText}
            onClick={goToNextScreen}
          />
        </div>
      </div>
    </div>
  );
};
