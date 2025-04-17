import { ZoButton } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './home-screen-new.scss';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';

export const HomeScreenNew: React.FC = () => {
  const [isStep1Completed, setIsStep1Completed] = useState<boolean>(true);
  const [isStep2Completed, setIsStep2Completed] = useState<boolean>(false);
  const [isStep3Completed, setIsStep3Completed] = useState<boolean>(false);
  const [isStep4Completed, setIsStep4Completed] = useState<boolean>(false);
  const [isStep1Selected, setIsStep1Selected] = useState<boolean>(false);
  const [isStep2Selected, setIsStep2Selected] = useState<boolean>(true);
  const [isStep3Selected, setIsStep3Selected] = useState<boolean>(false);
  const [isStep4Selected, setIsStep4Selected] = useState<boolean>(false);
  return (
    <div className="home-screen-new primary-font-regular">
      <div className="home-screen-new-header">
        <span className="home-screen-new-header-heading primary-font-semibold">
          {`Hello, Agro Tech Pvt Ltd.`}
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
            <span className="home-screen-new-container-body-header-heading">
              Grow revenue by WhatsApp campaigns! 🚀
            </span>
            <span className="home-screen-new-container-body-header-subheading">
              Follow the steps in sequence, clicking Create to complete each
              action, and track your progress with the indicator.
            </span>
          </div>
          <div className="home-screen-new-container-body-completion">
            <div className="home-screen-new-container-body-completion-bar"></div>
            <div className="home-screen-new-container-body-completion-percent">
              <span className="home-screen-new-container-body-completion-percent-icon"></span>
              <span className="home-screen-new-container-body-completion-percent-text">
                {'0% complete'}
              </span>
            </div>
          </div>

          <div className="home-screen-new-container-body-steps">
            <div
              className={`home-screen-new-container-body-steps-item ${
                isStep1Selected ? 'item-selected' : ''
              } ${isStep1Completed ? 'item-completed' : ''}`}
            >
              <span className="home-screen-new-container-body-steps-item-label">
                Step 1
              </span>
              <div className="home-screen-new-container-body-steps-item-container">
                <img
                  src={SHARED_PNGS.BuildCustomerList}
                  alt=""
                  className="home-screen-new-container-body-steps-item-container-image"
                />
                <div className="home-screen-new-container-body-steps-item-container-text">
                  <span className="home-screen-new-container-body-steps-item-container-text-heading primary-font-semibold">
                    Build Customer List
                  </span>
                  <span className="home-screen-new-container-body-steps-item-container-text-subheading">
                    Quickly add new customer details to manage and streamline
                    your.
                  </span>
                </div>
              </div>
              <ZoButton
                label={'Completed'}
                onClick={() => {}}
                className={`home-screen-new-container-body-steps-item-button ${
                  isStep1Selected ? 'button-selected' : ''
                } ${isStep1Completed ? 'button-completed' : ''}`}
                startIcon={
                  <img src={SHARED_PNGS.CheckoutPng} width={20} height={20} />
                }
              />
            </div>
            <div
              className={`home-screen-new-container-body-steps-item ${
                isStep2Selected ? 'item-selected' : ''
              } ${isStep2Completed ? 'item-completed' : ''}`}
            >
              <span className="home-screen-new-container-body-steps-item-label">
                Step 2
              </span>
              <div className="home-screen-new-container-body-steps-item-container">
                <img
                  src={SHARED_PNGS.ManageCatalogue}
                  alt=""
                  className="home-screen-new-container-body-steps-item-container-image"
                />
                <div className="home-screen-new-container-body-steps-item-container-text">
                  <span className="home-screen-new-container-body-steps-item-container-text-heading primary-font-semibold">
                    Manage Catalogue Listing
                  </span>
                  <span className="home-screen-new-container-body-steps-item-container-text-subheading">
                    Quickly add new customer details to manage and streamline
                    your.
                  </span>
                </div>
              </div>
              <ZoButton
                label={'Build Catalogue'}
                onClick={() => {}}
                className={`home-screen-new-container-body-steps-item-button ${
                  isStep2Selected ? 'button-selected' : ''
                } ${isStep2Completed ? 'button-completed' : ''}`}
              />
            </div>
            <div
              className={`home-screen-new-container-body-steps-item ${
                isStep3Selected ? 'item-selected' : ''
              } ${isStep3Completed ? 'item-completed' : ''}`}
            >
              <span className="home-screen-new-container-body-steps-item-label">
                Step 3
              </span>
              <div className="home-screen-new-container-body-steps-item-container">
                <img
                  src={SHARED_PNGS.Whatsapp}
                  alt=""
                  className="home-screen-new-container-body-steps-item-container-image"
                />
                <div className="home-screen-new-container-body-steps-item-container-text">
                  <span className="home-screen-new-container-body-steps-item-container-text-heading primary-font-semibold">
                    Setup WABA
                  </span>
                  <span className="home-screen-new-container-body-steps-item-container-text-subheading">
                    Easily connect your WhatsApp Business Account to start
                    engaging with customers.
                  </span>
                </div>
              </div>
              <ZoButton
                onClick={() => {}}
                className={`home-screen-new-container-body-steps-item-button ${
                  isStep3Selected ? 'button-selected' : ''
                } ${isStep3Completed ? 'button-completed' : ''}`}
                endIcon={<img src={SHARED_SVGS.StartIcon} />}
                label={'Start'}
              />
            </div>
            <div
              className={`home-screen-new-container-body-steps-item ${
                isStep4Selected ? 'item-selected' : ''
              } ${isStep4Completed ? 'item-completed' : ''}`}
            >
              <span className="home-screen-new-container-body-steps-item-label">
                Step 4
              </span>
              <div className="home-screen-new-container-body-steps-item-container">
                <img
                  src={SHARED_PNGS.PublishCampaign}
                  alt=""
                  className="home-screen-new-container-body-steps-item-container-image"
                />
                <div className="home-screen-new-container-body-steps-item-container-text">
                  <span className="home-screen-new-container-body-steps-item-container-text-heading primary-font-semibold">
                    Publish Campaign
                  </span>
                  <span className="home-screen-new-container-body-steps-item-container-text-subheading">
                    Quickly add new customer details to manage and streamline
                    your.
                  </span>
                </div>
              </div>
              <ZoButton
                onClick={() => {}}
                className={`home-screen-new-container-body-steps-item-button ${
                  isStep4Selected ? 'button-selected' : ''
                } ${isStep4Completed ? 'button-completed' : ''}`}
                label={'Publish'}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
