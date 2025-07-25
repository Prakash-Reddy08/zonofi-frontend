import { CampaignMessage, CampaignDataProps } from '@zonofi/seller-rtk-store';
import { DualButton } from '@zonofi/zo-components';
import React from 'react';

import _ from 'lodash';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import '../image-upload-modal-content/image-upload-modal-content.scss';
import { ChatMobileLayout } from '@zonofi/seller-design-system';
import { fileData } from '../hooks/use-campaign-jtbd-creation';

interface MobilePreviewProps {
  campaignData: CampaignDataProps;
  fileData?: fileData;
  error: string;
  fileUploaded: boolean;
  openUploadModal: boolean;
  selectedTrialImage?: string;
  trialCampaignAction?: () => void;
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
  heighlightText?: boolean
) => {
  const messages = campaignData?.messages?.map((x) => x?.value) ?? [];

  const processedText = campaignData?.templateDescription
    ?.split('\n\n')
    .map((segment, index) => {
      const replacedSegment = segment
        .replace(/\*?\{\{(\d)\}\}\*?/g, (_, number) => {
          // Find the corresponding message or fallback to [number] if message is empty
          const message = messages[parseInt(number) - 1]
            ? Object.values(CampaignMessage)?.includes(
                messages[parseInt(number) - 1] as CampaignMessage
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
          className="primary-font-regular"
          style={{
            ...globalStyles.font14,
            lineHeight: '24px',
            wordBreak: 'break-word',
          }}
        />
      );
    });
  return processedText;
};

export const CampaignMobilePreview: React.FC<MobilePreviewProps> = ({
  campaignData,
  fileData,
  error,
  fileUploaded,
  openUploadModal,
  selectedTrialImage,
  trialCampaignAction,
}) => {
  const isButtonDisabled =
    _.isEmpty(error) &&
    ((_.isEmpty(selectedTrialImage) && _.isEmpty(fileData?.uri)) ||
      (campaignData.productView === 'CUSTOM' &&
        campaignData.headerDetails?.campaignHeaderFormat === 'TEXT' &&
        !_.isEmpty(campaignData.headerDetails?.headerText)) ||
      _.isEmpty(campaignData.headerDetails?.campaignHeaderFormat)) &&
    ((campaignData?.whatsAddEnabled && !_.isEmpty(campaignData?.AddId)) ||
      campaignData?.whatsAddEnabled === false) &&
    !_.isEmpty(campaignData?.campaignName) &&
    (campaignData?.productView === 'CUSTOM' ||
      campaignData?.messages?.every((x) => !_.isEmpty(x?.value)));
  return (
    <div className="campaign-mobile-preview">
      <ChatMobileLayout
        chatMobileStyle={{
          alignItems: 'normal',
          flexDirection: 'column-reverse',
        }}
        mobileLayoutStyles={{ width: '100%' }}
      >
        <div className="campaign-mobile-preview-msg-template">
          <div
            className="campaign-mobile-preview-img"
            style={{
              padding: campaignData.uploadFile ? '0px' : '',
              minHeight: 130,
            }}
          >
            {(fileData?.uri &&
              fileUploaded &&
              !openUploadModal &&
              _.isEmpty(error)) ||
            !_.isEmpty(selectedTrialImage) ? (
              <img
                src={
                  !_.isEmpty(selectedTrialImage)
                    ? selectedTrialImage
                    : fileData?.uri
                    ? fileData?.uri
                    : campaignData.imageUri
                }
                alt="Uploaded"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 16,
                }}
              />
            ) : (
              <img
                src={SHARED_SVGS.PhotoIcon}
                alt="Uploaded"
                style={{
                  width: 50,
                  height: 50,
                  maxHeight: 50,
                  maxWidth: 50,
                }}
              />
            )}
          </div>

          <div style={{ ...globalStyles.mL16, ...globalStyles.mR16 }}>
            <div>
              {processText(
                {
                  messages: campaignData?.messages,
                  templateDescription: campaignData?.templateDescription ?? '',
                },
                true
              )}
            </div>
          </div>
          <div
            className="campaign-mobile-preview-hr-line"
            style={globalStyles.mT12}
          />

          {campaignData?.buttons?.map((text, index) => (
            <>
              <div
                className="campaign-mobile-preview-bottom-button primary-font-semibold"
                style={{
                  ...globalStyles.font14,
                  ...(campaignData?.buttons?.length === index + 1
                    ? { ...globalStyles.mB12 }
                    : {}),
                }}
              >
                <img src={SHARED_SVGS.ArrowLeftIcon} />
                <span style={{ ...globalStyles.mL3 }}>{text}</span>
              </div>
              {campaignData?.buttons?.length === index + 1 ? null : (
                <div className="campaign-mobile-preview-hr-line" />
              )}
            </>
          ))}
        </div>
      </ChatMobileLayout>
      <DualButton
        primary={{
          text: 'Publish Campaign to my Customers',
          onClick: () => {
            trialCampaignAction && trialCampaignAction();
          },
          showTick: true,
          disabled: isButtonDisabled,
          backgroundColor: _.isEmpty(selectedTrialImage) ? '#999' : '#32A7E8',
          borderRadius: '4px',
          font: 'semibold',
          width: '100%',
          styles: {
            marginTop: '14px',
          },
        }}
      />
    </div>
  );
};
