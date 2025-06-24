import React, { useState, useEffect } from 'react';
import './home-screen-new.scss';
import { ChartSkeleton, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { LinearProgress } from '@mui/material';
import { ChecklistCards } from './components/checklist-cards';
import { useHomeScreenNew } from './hooks/use-home-screen-new';
import { TailSpin } from 'react-loader-spinner';
import { OnboardingPopup } from '../../Onboarding-Popup/onboarding-popup';

export interface HomeScreenNewProps {
  newSellerName: string;
  isLoading: boolean;
}

export const HomeScreenNew: React.FC<HomeScreenNewProps> = ({
  newSellerName,
  isLoading,
}) => {
  const { onResetTour, calculateCompletionPercentage } = useHomeScreenNew();
  // const [showPopup, setShowPopup] = useState(true);
  // const handleClosePopup = () => {
  //   setShowPopup(false);
  // };

  // const [showPopup, setShowPopup] = useState(() => {
  //   const hasSeenPopup = localStorage.getItem('hasSeenOnboardingPopup');
  //   return !hasSeenPopup;
  // });

  //  const handleClosePopup = () => {
  //   setShowPopup(false);
  //   localStorage.setItem('hasSeenOnboardingPopup', 'true');
  // };

  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasCompletedAllSteps = localStorage.getItem('hasCompletedAllSteps');
    const hasSeenPopup = localStorage.getItem('hasSeenOnboardingPopup');

    if (!hasCompletedAllSteps && !hasSeenPopup) {
      setShowPopup(true);
    }
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    localStorage.setItem('hasSeenOnboardingPopup', 'true');
  };

  return (
    <div className="home-screen-new-wrapper">
      {showPopup && (
        <OnboardingPopup
          onClose={handleClosePopup}
          newSellerName={newSellerName}
        />
      )}

      <div
        className={`home-screen-new primary-font-regular ${
          showPopup ? 'blurred-content' : ''
        }`}
      >
        <div className="home-screen-new-header">
          <span className="home-screen-new-header-heading primary-font-semibold">
            {`Hello, ${newSellerName}.`}
          </span>
          <span className="home-screen-new-header-subheading">
            Welcome to Zotok
          </span>
        </div>

        <div className="home-screen-new-container">
          <div className="home-screen-new-container-bar"></div>
          <div className="home-screen-new-container-body">
            <div className="home-screen-new-container-body-header">
              <span className="home-screen-new-container-body-header-text">
                Explore ZöTok
              </span>
              <span className="home-screen-new-container-body-header-heading primary-font-semibold">
                Grow revenue by WhatsApp campaigns!{' '}
                <span role="img" aria-label="rocket">
                  🚀
                </span>
              </span>
              <span className="home-screen-new-container-body-header-subheading primary-font-semibold">
                Follow the steps in sequence, clicking Create to complete each
                action, and track your progress with the indicator.
              </span>
            </div>
            {isLoading ? (
              <div className="home-screen-new-container-body-loader">
                <ChartSkeleton />
                <ChartSkeleton />
                <ChartSkeleton />
                <ChartSkeleton />
              </div>
            ) : (
              <>
                <div className="home-screen-new-container-body-progress-bar">
                  <LinearProgress
                    variant="determinate"
                    value={calculateCompletionPercentage()}
                    sx={{
                      width: '100%',
                      height: '10px',
                      zIndex: 5,
                      borderRadius: '50px',
                      backgroundColor: '#CCEFE0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#2ABB7F',
                        borderRadius: '50px',
                      },
                    }}
                  />
                  <div
                    style={{
                      display: 'flex',
                      gap: '2px',
                      zIndex: 6,
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                    }}
                  >
                    <CustomSvg
                      svg={SHARED_SVGS.CheckComp}
                      width={16}
                      height={16}
                      colors={{ fill: '#2ABB7F' }}
                    />
                    <span
                      className="primary-font-semibold"
                      style={{
                        fontSize: '14px',
                        lineHeight: '20px',
                        color: 'black',
                      }}
                    >
                      {calculateCompletionPercentage()}% complete
                    </span>
                  </div>
                </div>

                <ChecklistCards />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
