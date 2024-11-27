import { ChatMobileLayout } from '@zonofi/communication-chats-stack';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import React, { useContext } from 'react';
import './mobile-preview.scss'
import _ from 'lodash';
import { fileData } from './chat-drawer-create-campaigns';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import './mobile-preview.scss'

interface MobilePreviewProps {
  selectedProductView: string;
  campaignName: string;
  campaignDescription: string;
  fileData: fileData;
  error: string;
  fileUploaded: boolean;
  openUploadModal: boolean;
}

export const CampaignMobilePreview: React.FC<MobilePreviewProps> = ({
  selectedProductView,
  campaignName,
  campaignDescription,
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
        style={{ padding: '0px', marginTop: 6 }}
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
        mobileLayoutStyles={{height: '97.8%'}}
      >
        {selectedProductView === 'LIST' ? (
          <div className="campaign-mobile-preview-msg-template">
            <div
              className="campaign-mobile-preview-img"
              style={{ padding: fileData?.uri ? '0px' : '' }}
            >
              {fileData?.uri &&
              fileUploaded &&
              !openUploadModal &&
              _.isEmpty(error) ? (
                <img
                  src={fileData?.uri}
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
                  !_.isEmpty(campaignName)
                    ? campaignName
                    : 'Campaign name appears here'
                }
                style={{ ...globalStyles.mT8 }}
                fontColor={!_.isEmpty(campaignName) ? '#1d1d22' : '#8C8C8C'}
              />
              <span>
                <GetString
                  text="Amazing offer on"
                  style={{ ...globalStyles.mT12 }}
                />
                <GetString
                  text={
                    !_.isEmpty(campaignDescription)
                      ? campaignDescription
                      : 'your description goes here'
                  }
                  fontColor={
                    !_.isEmpty(campaignDescription) ? '#1d1d22' : '#8C8C8C'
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
                  !_.isEmpty(campaignName)
                    ? campaignName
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
