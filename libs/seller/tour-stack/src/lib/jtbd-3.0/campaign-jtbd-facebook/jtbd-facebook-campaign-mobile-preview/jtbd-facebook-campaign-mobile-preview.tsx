import React from 'react';
import './jtbd-facebook-campaign-mobile-preview.scss';
import { SimulatorMobileLayout } from '../../../campaign-simulator';
import { ALL_ROUTES, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import {
  CampaignMessage,
  dispatch,
  getCampaignData,
  getUserData,
  getWorkspace,
  updateActiveTourTooltipIndex,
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

export const processText = (
  campaignData: {
    messages?: {
      id: string;
      value: string;
      msgId: string;
    }[];
    templateDescription: string;
  },
  heighlightText?: boolean,
) => {
  const messages = campaignData?.messages?.map((x) => x?.value) ?? [];

  const processedText = campaignData?.templateDescription
    ?.split('\n\n')
    ?.slice(1, 3)
    .map((segment, index) => {
      const replacedSegment = segment
        .replace(/\*?\{\{(\d)\}\}\*?/g, (_, number) => {
          // Find the corresponding message or fallback to [number] if message is empty
          const message = messages[parseInt(number) - 1]
            ? Object.values(CampaignMessage)?.includes(
                messages[parseInt(number) - 1] as CampaignMessage,
              )
              ? `<span style="color: #1E855A; font-size: 12px; font-family: Segoe-UI-SemiBold; background-color: #EAF8F2; padding: 2px 6px; border-radius: 4px;">${`${
                  messages[parseInt(number) - 1]
                }`}</span>`
              : heighlightText
                ? `<span style="color: #0049B5; background-color: #E6F0FF; font-family: Segoe-UI-VF; font-size: 14px; padding: 2px 6px; border-radius: 4px;">${
                    messages[parseInt(number) - 1]
                  }</span>`
                : messages[parseInt(number) - 1]
            : `<span style="color: #0049B5; font-size: 12px; font-family: Segoe-UI-SemiBold; background-color: #E6F0FF; padding: 2px 6px; border-radius: 4px;">${`{{${number}}}_custom_message`}</span> `;
          return message.replace(/\n/g, '<br>');
        })
        .replace(/\*/g, '')
        ?.replace(/\n/g, '<br>');

      return (
        <div
          key={index}
          dangerouslySetInnerHTML={{ __html: replacedSegment }}
          className="tertiary-font-regular"
          style={{
            fontSize: '14px',
            lineHeight: '24px',
            wordBreak: 'break-word',
          }}
        />
      );
    });
  return processedText;
};
export const FaceBookCampaignMobilePreview: React.FC<
  FacebookCampaignMobilePreviewProps
> = ({ profileName, description, imageUrl, domain, headline }) => {
  const campaignData = useAppSelector(getCampaignData);
  const workspace = useAppSelector(getWorkspace);
  const user = useAppSelector(getUserData);
  const navigate = useNavigate();
  return (
    <SimulatorMobileLayout>
      <div className="facebook-campaign-mobile-preview-container tertiary-font-regular">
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
                <div className="profile-name tertiary-font-semibold">
                  {workspace?.spaceName}
                </div>
                <div className="profile-meta">Sponsored</div>
              </div>
            </div>
            <div className="options-icon">⋯</div>
          </div>

          <div className="facebook-campaign-mobile-preview-content">
            <div className="text-section">
              <p>
                {processText(
                  {
                    messages: campaignData?.messages,
                    templateDescription:
                      campaignData?.templateDescription ?? '',
                  },
                  true,
                )}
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
                <div className="link-domain tertiary-font-regular">
                  {user?.mobile ? `+91 ${user?.mobile.slice(-10)}` : '-'}
                </div>
                <div className="link-headline tertiary-font-semibold">
                  {headline}
                </div>
              </div>
              <button
                className="cta-button"
                onClick={() => {
                  dispatch(updateActiveTourTooltipIndex(11));
                  navigate(ALL_ROUTES.WHATSAPP_CAMPAIGN_SIMULATOR_PAGE.path);
                }}
              >
                <img src={SHARED_SVGS.WhatsAppIcon} alt="" width={20} />
                Whatsapp
              </button>
            </div>

            <div className="stats">
              <div className="stats-left tertiary-font-regular">
                <img src={SHARED_PNGS.FacebookLikes} alt="" width={20} />
                541
              </div>
              <div className="stats-right tertiary-font-regular">
                26 Comments 87 Shares
              </div>
            </div>
            <div className="action-btns">
              <div className="action-btn tertiary-font-regular">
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
              <div className="action-btn tertiary-font-regular">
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
              <div className="action-btn tertiary-font-regular">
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
