import React, { useState } from 'react';
import {
  Modal,
  SHARED_SVGS,
  globalStyles,
  colors,
  SHARED_PNGS,
  SHARED_LOTTIES,
  CustomSvg,
} from '@zonofi/shared';
import { Player } from '@lottiefiles/react-lottie-player';
import _ from 'lodash';
import './welcome-splash-screen.scss';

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

  const gradientColor = `linear-gradient(90deg, #32A7E8, #8C3CFF)`;

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      //@ts-ignore
      customModalStyle={{
        width: '76%',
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
              src="https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/campaign-steps.gif"
              style={{ width: '100%', borderRadius: '16px' }}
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
              {/* <div style={{ width: '80px' }} /> */}

              <div
                style={{
                  // ...globalStyles.displayFlex,
                  // ...globalStyles.flexColAlCenterJcCenter,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'start',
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
                <div
                  className="primary-font-semibold"
                  style={{
                    fontSize: '24px',
                    color: '#262626',
                    lineHeight: '32px',
                  }}
                >
                  Enable GenAI on your business WhatsApp number
                </div>
                <div
                  className="primary-font-semibold"
                  style={{
                    fontSize: '20px',
                    color: '#8C8C8C',
                    lineHeight: '28px',
                  }}
                >
                  The AI bot will reply to any customer query.
                </div>
              </div>

              <div
                style={{
                  padding: '14px 12px',
                  ...globalStyles.borderRd6,
                  background: gradientColor,
                  cursor: 'pointer',
                }}
                onClick={secondaryButton?.onPress}
              >
                <div
                  style={{
                    fontSize: 14,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                  className="primary-font-semibold"
                >
                  <span>Get Started</span>
                  <CustomSvg
                    colors={{ fill: '#ffffff' }}
                    svg={SHARED_SVGS.RightArrowComp}
                    width={20}
                    height={20}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      }
    />
  );
};
