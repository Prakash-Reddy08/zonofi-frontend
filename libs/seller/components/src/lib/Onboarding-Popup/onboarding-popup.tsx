import React from 'react';
import './onboarding-popup.scss';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { getS3AssetUrl } from '@zonofi/common';

interface OnboardingPopupProps {
  newSellerName: string;
  onClose: () => void;
}

export const OnboardingPopup: React.FC<OnboardingPopupProps> = ({
  newSellerName,
  onClose,
}) => {
  return (
    <div className="onBoardingpopup primary-font-regular">
      <div className="onBoardingSec">
        <div className="head_sec">
          <div className="topIcon">
            <CustomSvg
              svg={SHARED_SVGS.OnBoardingpopuptopIcon}
              width={218}
              height={144}
              colors={{}}
            />
          </div>
          <h1>{`Welcome! ${newSellerName}.`}</h1>
          <p>Go through the step-by-step process to unlock the steps.</p>
        </div>
        <div className="popupbody_Sec">
          <ul>
            <li
              className="growRevenue"
              style={{
                backgroundImage: `url(${getS3AssetUrl('GrowRevenueBg.svg')})`,
              }}
            >
              <span className="icon">
                <CustomSvg
                  svg={SHARED_SVGS.GrowRevenuWhatsAppIcon}
                  width={54}
                  height={54}
                  colors={{}}
                />
              </span>
              <div className="middleSec">
                <h3>Grow revenue by WhatsApp campaigns! 🚀</h3>
                <p>
                  Quickly add new customer details to manage and streamline your
                  client interactions.
                </p>
              </div>
              <button onClick={onClose}>Get Started Now!</button>
            </li>
            <li
              className="increaseGrowth"
              style={{
                backgroundImage: `url(${getS3AssetUrl(
                  'increaseGrowth_bg.svg'
                )})`,
              }}
            >
              <span className="icon">
                <CustomSvg
                  svg={SHARED_SVGS.IncreaseGrowthIcon}
                  width={54}
                  height={54}
                  colors={{}}
                />
              </span>
              <div className="middleSec">
                <h3>Increase growth by WhatsApp Orders 📦</h3>
                <p>
                  Quickly add new customer details to manage and streamline your
                  client interactions.
                </p>
              </div>
              <button>Get Started Now!</button>
            </li>
            <li
              className="increaseGrowth improveCollection"
              style={{
                backgroundImage: `url(${getS3AssetUrl(
                  'ImproveCollectionBg.svg'
                )})`,
              }}
            >
              <span className="icon">
                <CustomSvg
                  svg={SHARED_SVGS.ImproveCollectionPaymentIcon}
                  width={54}
                  height={54}
                  colors={{}}
                />
              </span>
              <div className="middleSec">
                <h3>
                  Improve Collections by automated Whatsapp Payment links 🔗
                </h3>
                <p>
                  Quickly add new customer details to manage and streamline your
                  client interactions.
                </p>
              </div>
              <button>Get Started Now!</button>
            </li>
            <li
              className="increaseGrowth automateCustomerResponses"
              style={{
                backgroundImage: `url(${getS3AssetUrl(
                  'ImproveCollectionBg.svg'
                )})`,
              }}
            >
              <span className="icon">
                <CustomSvg
                  svg={SHARED_SVGS.AutomateCustomerResponseIcon}
                  width={58}
                  height={58}
                  colors={{}}
                />
              </span>
              <div className="middleSec">
                <h3>Automate Customer Responses by GenAI on WhatsApp.</h3>
                <p>
                  Quickly add new customer details to manage and streamline your
                  client interactions.
                </p>
              </div>
              <button>Get Started Now!</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
