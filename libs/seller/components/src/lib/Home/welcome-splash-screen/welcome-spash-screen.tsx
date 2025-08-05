import React, { useState } from 'react';
import {
  Modal,
  SHARED_SVGS,
  globalStyles,
  colors,
  SHARED_PNGS,
  SHARED_LOTTIES,
} from '@zonofi/shared';
import { Player } from '@lottiefiles/react-lottie-player';
import _ from 'lodash';
import './welcome-splash-screen.scss';
import { getHomeTourModal, useAppSelector } from '@zonofi/seller-rtk-store';

interface WelcomeSplashScreenModalProps {
  open: boolean;
  onClose: () => void;
  primaryButton?: {
    onPress?: () => void;
  };
  secondaryButton?: {
    onPress: () => void;
  };
}

export const WelcomeSplashScreenModal: React.FC<
  WelcomeSplashScreenModalProps
> = ({ open, onClose, primaryButton, secondaryButton }) => {
  const [isWelcomeSplashCompleted, setIsWelcomeSplashCompleted] =
    useState(true);
  const tourDataFromFirebase = useAppSelector(getHomeTourModal);

  const gradientColor = `linear-gradient(90deg, #32A7E8, #8C3CFF)`;

  return (
    <Modal
      open={open && tourDataFromFirebase}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      //@ts-ignore
      customModalStyle={{
        width: '50%',
        padding: 32,
      }}
      modalContent={
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
          }}
        >
          {!isWelcomeSplashCompleted && (
            <div>
              <Player
                src={SHARED_LOTTIES.WelcomeSplashLottie}
                autoplay
                keepLastFrame
                onEvent={(event) => {
                  if (event === 'complete') {
                    setIsWelcomeSplashCompleted(true);
                    //   handleLottieComplete();
                  }
                }}
              />
            </div>
          )}

          <div
            style={{
              fontSize: isWelcomeSplashCompleted ? 24 : 40,
              margin: 12,
            }}
            className="primary-font-semibold"
          >
            Start to Grow revenue by WhatsApp campaigns! 🚀
          </div>

          {isWelcomeSplashCompleted && (
            <img
              src="https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/welcome-splash-2.gif"
              style={{ width: '100%', height: '80%' }}
              alt="Welcome Splash"
            />
          )}

          {isWelcomeSplashCompleted && (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcSpaceBetn,
                ...globalStyles.flex1,
                ...globalStyles.mT40,
                cursor: 'pointer',
              }}
            >
              {/* <div
                  style={{
                    width: '100%',
                    padding: '12px 6px',
                    ...globalStyles.borderRd6,
                    cursor: 'pointer',
                    ...globalStyles.mT10,
                    border: '1px solid #32A7E8',
                    backgroundColor: 'transparent',
                  }}
                  onClick={primaryButton.onPress}
                >
                  <div
                    style={{
                      fontSize: 14,
                      color: '#32A7E8',
                    }}
                    className="primary-font-semibold"
                  >
                    Back
                  </div>
                </div> */}
              <div style={{ width: '80px' }} />

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexColAlCenterJcCenter,
                }}
              >
                {/* <div
                  style={{
                    fontSize: 20,
                    color: '#DD360C',
                  }}
                  className="primary-font-semibold"
                >
                  Customers
                </div>

                <div
                  style={{
                    fontSize: 16,
                    color: '#DD360C',
                    paddingTop: 4,
                  }}
                  className="primary-font-regular"
                >
                  Add and manage your customers here
                </div> */}
              </div>

              <div
                style={{
                  padding: '14px 12px',
                  ...globalStyles.borderRd6,
                  background: gradientColor,
                }}
                onClick={secondaryButton?.onPress}
              >
                <div
                  style={{
                    fontSize: 14,
                    color: '#fff',
                  }}
                  className="primary-font-semibold"
                >
                  Get Started
                </div>
              </div>
            </div>
          )}
        </div>
      }
    />
  );
};
