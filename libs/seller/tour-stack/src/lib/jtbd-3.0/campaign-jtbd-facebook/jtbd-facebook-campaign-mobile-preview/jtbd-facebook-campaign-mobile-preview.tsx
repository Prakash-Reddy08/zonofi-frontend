import React from 'react';
import './jtbd-facebook-campaign-mobile-preview.scss';
import { SimulatorMobileLayout } from '../../../campaign-simulator';
import { ALL_ROUTES, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import {
  getCampaignData,
  getUser,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

interface FacebookCampaignMobilePreviewProps {
  profileName: string;
  description: string;
  imageUrl: string;
  domain: string;
  headline: string;
}

export const FaceBookCampaignMobilePreview: React.FC<
  FacebookCampaignMobilePreviewProps
> = ({ profileName, description, imageUrl, domain, headline }) => {
  const campaignData = useAppSelector(getCampaignData);
  const workspace = useAppSelector(getWorkspace);
  const user = useAppSelector(getUser);
  const navigate = useNavigate();
  return (
    <SimulatorMobileLayout>
      <div className="facebook-campaign-mobile-preview-container">
        <img
          src="https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/facebook-header.svg"
          alt=""
          width={'100%'}
        />

        <div className="facebook-campaign-mobile-preview-container-middle">
          <div className="facebook-campaign-mobile-preview-header">
            <div className="profile-section">
              <img
                className="profile-pic"
                src={SHARED_PNGS.EmptyProfile}
                alt=""
              />
              <div className="profile-details">
                <div className="profile-name">{workspace?.spaceName}</div>
                <div className="profile-meta">Sponsored</div>
              </div>
            </div>
            <div className="options-icon">⋯</div>
          </div>

          <div className="facebook-campaign-mobile-preview-content">
            <div className="text-section">
              <p>
                <strong>{campaignData?.campaignName}</strong>
                <br />
                {campaignData?.campaignDescription}
              </p>
            </div>

            <img
              className="image-section"
              src={campaignData?.imageUri}
              alt=""
              onError={(e) => {
                e.currentTarget.src = SHARED_PNGS.GenerationFailedImage;
              }}
            />

            <div className="link-box">
              <div className="link-texts">
                <div className="link-domain">
                  {user?.mobile ? `+91${user?.mobile.slice(-10)}` : '-'}
                </div>
                <div className="link-headline">{headline}</div>
              </div>
              <button
                className="cta-button"
                onClick={() => {
                  navigate(ALL_ROUTES.WHATSAPP_CAMPAIGN_SIMULATOR_PAGE.path);
                }}
              >
                <img src={SHARED_SVGS.WhatsAppIcon} alt="" width={20} />
                Whatsapp
              </button>
            </div>

            <div className="stats">
              <div className="stats-left primary-font-regular">
                <img src={SHARED_PNGS.FacebookLikes} alt="" width={20} />
                541
              </div>
              <div className="stats-right primary-font-regular">
                26 Comments 87 Shares
              </div>
            </div>
            <div className="action-btns">
              <div className="action-btn primary-font-regular">
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    backgroundPosition: '0px -941px',
                    backgroundRepeat: 'no-repeat',
                    display: 'inline-block',
                    backgroundSize: 'auto',
                    backgroundImage: `url(${SHARED_PNGS.FacebookIcons})`,
                  }}
                />
                Like
              </div>
              <div className="action-btn primary-font-regular">
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    backgroundPosition: '0px -1065px',
                    backgroundRepeat: 'no-repeat',
                    display: 'inline-block',
                    backgroundSize: 'auto',
                    backgroundImage: `url(${SHARED_PNGS.FacebookIcons})`,
                  }}
                />
                Comment
              </div>
              <div className="action-btn primary-font-regular">
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    backgroundPosition: '0px -1286px',
                    backgroundRepeat: 'no-repeat',
                    display: 'inline-block',
                    backgroundSize: 'auto',
                    backgroundImage: `url(${SHARED_PNGS.FacebookIcons})`,
                  }}
                />
                Share
              </div>
            </div>
          </div>
        </div>

        <img
          src="https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/facebook-footer.svg"
          alt=""
          width={'100%'}
        />
      </div>
    </SimulatorMobileLayout>
  );
};
