import { ChatMobileLayout } from '@zonofi/communication-chats-stack';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import React, { useContext } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import _ from 'lodash';
import { fileData } from '../hooks/useCreateCampaign';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import './image-upload-modal-content.scss';

interface MobilePreviewProps {
  campaignData: CampaignDataProps;
  fileData: fileData;
  error: string;
  fileUploaded: boolean;
  openUploadModal: boolean;
}

export const CampaignMobilePreview: React.FC<MobilePreviewProps> = ({
  campaignData,
  fileData,
  error,
  fileUploaded,
  openUploadModal,
}) => {
  const workspace = useAppSelector(getWorkspace);
  const { theme } = useContext(ThemeContext);
  const dummyBtnCss: React.CSSProperties = {
    width: '100%',
    padding: '8px 0px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E6F0FF',
  };

  const renderCarouselItem = () => (
    <div
      className="campaign-mobile-preview-msg-template"
      style={{ ...globalStyles.mR8, minWidth: 210, marginLeft: 0 }}
    >
      <div
        className="campaign-mobile-preview-img"
        style={{ padding: campaignData.uploadFile ? '0px' : '', marginTop: 6 }}
      >
        <img
          src={SHARED_SVGS.Image}
          alt="Uploaded"
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 16,
          }}
        />
      </div>

      <div
        style={{
          ...globalStyles.mL8,
          ...globalStyles.mR8,
          ...globalStyles.mT4,
        }}
      >
        <img src={SHARED_SVGS.Loader} style={{ width: '100%' }} />
      </div>
      <div
        className="campaign-mobile-preview-hr-line"
        style={globalStyles.mT12}
      />
      <div
        className="campaign-mobile-preview-bottom-button"
        style={{
          ...theme.fontConfig.semiBold,
          ...globalStyles.font14,
        }}
      >
        Know More
      </div>
      <div className="campaign-mobile-preview-hr-line" />
      <div
        className="campaign-mobile-preview-bottom-button"
        style={{
          ...theme.fontConfig.semiBold,
          ...globalStyles.font14,
          ...globalStyles.mB10,
        }}
      >
        May Be Later
      </div>
    </div>
  );

  return (
    <div className="campaign-mobile-preview">
      <ChatMobileLayout
        chatMobileStyle={{
          alignItems: 'normal',
          flexDirection: 'column-reverse',
        }}
      >
        {campaignData.productView === 'LIST' ? (
          <div className="campaign-mobile-preview-msg-template">
            <div
              className="campaign-mobile-preview-img"
              style={{ padding: campaignData.uploadFile ? '0px' : '' }}
            >
              {(fileData?.uri &&
                fileUploaded &&
                !openUploadModal &&
                _.isEmpty(error)) ||
              (campaignData.imageUri && !_.isEmpty(campaignData.imageUri)) ? (
                <img
                  src={fileData?.uri ? fileData?.uri : campaignData.imageUri}
                  alt="Uploaded"
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 16,
                  }}
                />
              ) : (
                <img
                  src={SHARED_SVGS.Image}
                  alt="Uploaded"
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 16,
                  }}
                />
              )}
            </div>

            <div style={{ ...globalStyles.mL16, ...globalStyles.mR16 }}>
              <GetString
                text={`🏠 ${workspace.spaceName}`}
                fontStyle="semibold"
              />
              <div
                style={{
                  border: '1px dashed',
                  width: '100%',
                  ...globalStyles.mT10,
                  ...globalStyles.mB10,
                }}
              />
              <GetString
                text={
                  campaignData.campaignName
                    ? campaignData.campaignName
                    : 'Campaign name appears here'
                }
                style={{ ...globalStyles.mT8 }}
                fontColor={campaignData.campaignName ? '#1d1d22' : '#8C8C8C'}
              />
              <span>
                <GetString
                  text="Amazing offer on"
                  style={{ ...globalStyles.mT12 }}
                />
                <GetString
                  text={
                    campaignData.campaignDescription
                      ? campaignData.campaignDescription
                      : 'your description goes here'
                  }
                  fontColor={
                    campaignData.campaignDescription ? '#1d1d22' : '#8C8C8C'
                  }
                  style={{ ...globalStyles.mT12 }}
                />
              </span>
              <GetString
                text="🔥Hurry up!!! Get your exclusive quote today"
                fontStyle="semibold"
                style={{ ...globalStyles.mT12 }}
              />
            </div>
            <div
              className="campaign-mobile-preview-hr-line"
              style={globalStyles.mT12}
            />
            <div
              className="campaign-mobile-preview-bottom-button"
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.font14,
              }}
            >
              Know More
            </div>
            <div className="campaign-mobile-preview-hr-line" />
            <div
              className="campaign-mobile-preview-bottom-button"
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.font14,
                ...globalStyles.mB10,
              }}
            >
              May Be Later
            </div>
          </div>
        ) : (
          <div>
            <div className="campaign-mobile-preview-carousel-name">
              <GetString
                text="You"
                fontStyle="semibold"
                fontColor="#32A7E8"
                fontSize="12px"
              />
              <GetString
                text={
                  campaignData.campaignName
                    ? campaignData.campaignName
                    : 'Campaign name appears here'
                }
                fontStyle="regular"
                fontSize="12px"
              />
            </div>
            <div className="campaign-mobile-preview-carousel-container">
              {renderCarouselItem()}
              {renderCarouselItem()}
            </div>
          </div>
        )}
      </ChatMobileLayout>
    </div>
  );
};
