import { ChatMobileLayout } from '@zonofi/communication-chats-stack';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import React from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import _ from 'lodash';

interface MobilePreviewProps {
  campaignData: CampaignDataProps;
}

export const CampaignMobilePreview: React.FC<MobilePreviewProps> = ({
  campaignData,
}) => {
  const workspace = useAppSelector(getWorkspace);
  const dummyBtnCss: React.CSSProperties = {
    width: '100%',
    padding: '8px 0px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E6F0FF',
  };
  return (
    <div className="campaign-mobile-preview">
      <ChatMobileLayout
        chatMobileStyle={{
          alignItems: 'normal',
          flexDirection: 'column-reverse',
        }}
      >
        <div className="campaign-mobile-preview-msg-template">
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            {campaignData.uploadFile ||
            (campaignData.imageUri && !_.isEmpty(campaignData.imageUri)) ? (
              <img
                src={
                  campaignData.uploadFile
                    ? URL.createObjectURL(campaignData.uploadFile)
                    : campaignData.imageUri
                }
                alt="Uploaded"
                style={{
                  width: '100%',
                  height: 'auto',
                }}
              />
            ) : (
              <GetString
                text="Image appears here"
                fontSize="12px"
                fontColor="#8C8C8C"
                style={{ whiteSpace: 'nowrap' }}
              />
            )}
          </div>
          <GetString text={workspace.spaceName} fontStyle="semibold" />
          <div style={{ border: '1px dashed', width: '100%' }} />
          <GetString
            text={
              campaignData.campaignName
                ? campaignData.campaignName
                : 'Campaign name appears here'
            }
            fontColor={campaignData.campaignName ? '#1d1d22' : '#8C8C8C'}
          />
          <span>
            <GetString text="Amazing offer on" />
            <GetString
              text={
                campaignData.campaignDescription
                  ? campaignData.campaignDescription
                  : 'your description goes here'
              }
              fontColor={
                campaignData.campaignDescription ? '#1d1d22' : '#8C8C8C'
              }
            />
          </span>
          <GetString
            text="Hurry up!!! Get your exclusive quote today"
            fontStyle="semibold"
          />
          <GetString text="Know More" style={dummyBtnCss} />
          <GetString text="May be Later" style={dummyBtnCss} />
        </div>
      </ChatMobileLayout>
    </div>
  );
};
