import { ALL_ROUTES, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './campaign-type-selection-screen.scss';
import { useNavigate } from 'react-router-dom';
import { PaymentModal } from '@zonofi/seller-tour-stack';

interface CampaignTypeSelectionScreenProps {
  dummy?: never;
}

export const CampaignTypeSelectionScreen: React.FC<
  CampaignTypeSelectionScreenProps
> = ({ dummy }) => {
  const navigate = useNavigate();
  const [open, setIsOpen] = useState(true);
  return (
    <>
      <div className="campaign-type-selection-screen">
        <div className="campaign-type-selection-screen-header">
          <div className="campaign-type-selection-screen-header-line1">
            <span className="line1-text primary-font-bold">
              Seems no plan is active.{' '}
            </span>
            <span className="line1-text-btn primary-font-semibold">
              Select your plan
            </span>
          </div>
          <div className="campaign-type-selection-screen-header-line2">
            <span className="line2-text primary-font-bold">
              Let us still publish the test campaign and review the customer
              experience here{' '}
              <span role="img" aria-label="rocket">
                🚀
              </span>
            </span>
          </div>
        </div>
        <div className="campaign-type-selection-screen-body">
          <span className="campaign-type-selection-screen-body-header primary-font-bold">
            How would you want to publish the campaign?
          </span>
          <div className="campaign-type-selection-screen-body-cards">
            <div className="campaign-type-selection-screen-body-cards-card">
              <img
                src={SHARED_PNGS.PublishOnWhatsapp}
                alt=""
                className="card-image"
              />
              <div className="card-text">
                <span className="card-text-heading primary-font-semibold">
                  WhatsApp
                </span>
                <span className="card-text-description primary-font-regular">
                  Send your campaign directly to your customers on WhatsApp. Get
                  faster engagement with images, offers, and order links
                  delivered straight to their chats.
                </span>
              </div>

              <ZoButton
                label={'Publish on WhatsApp'}
                onClick={() => {
                  navigate(ALL_ROUTES.WHATSAPP_CAMPAIGN_SIMULATOR_PAGE.path);
                }}
                className="card-button whatsapp-btn"
                startIcon={<img src={SHARED_SVGS.WhatsappBlackIcon} alt="" />}
              />
            </div>
            <div className="campaign-type-selection-screen-body-cards-card">
              <img
                src={SHARED_PNGS.PublishOnCtwa}
                alt=""
                className="card-image"
              />
              <div className="card-text">
                <span className="card-text-heading primary-font-semibold">
                  CTWA
                </span>
                <span className="card-text-description primary-font-regular">
                  SPublish your campaign to Facebook and reach a broader
                  audience. Boost visibility with engaging visuals and drive
                  interest through likes, shares, and comments.
                </span>
              </div>
              <ZoButton
                label={'Post Ad for CTWA'}
                onClick={() => {
                  navigate(ALL_ROUTES.FACEBOOK_CAMPAIGN_SIMULATOR_PAGE.path);
                }}
                className="card-button ctwa-btn"
                startIcon={<img src={SHARED_SVGS.FacebookWhiteIcon} alt="" />}
              />
            </div>
          </div>
        </div>
      </div>
      {open && <PaymentModal setIsOpen={setIsOpen} />}
    </>
  );
};
