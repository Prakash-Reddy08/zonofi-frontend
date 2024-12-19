import { ChatMobileLayout } from '@zonofi/communication-chats-stack';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import React, { useContext } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import _ from 'lodash';
import { fileData } from '../hooks/useCreateCampaign';
import { SHARED_SVGS, Theme, ThemeContext, globalStyles } from '@zonofi/shared';
import './image-upload-modal-content.scss';

interface MobilePreviewProps {
  campaignData: CampaignDataProps;
  fileData: fileData;
  error: string;
  fileUploaded: boolean;
  openUploadModal: boolean;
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
  theme: Theme
) => {
  const messages = campaignData?.messages?.map((x) => x?.value) ?? [];
  const processedText = campaignData?.templateDescription
    ?.split('\n\n')
    .map((segment, index) => {
      const replacedSegment = segment
        .replace(/\*?\{\{(\d)\}\}\*?/g, (_, number) => {
          // Find the corresponding message or fallback to [number] if message is empty
          const message =
            messages[parseInt(number) - 1] ||
            `<span style="color: #32A7E8;">${`{[${number}]}`}</span>`;
          return message;
        })
        .replace(/\*/g, ''); // Remove any remaining asterisks

      // Use dangerouslySetInnerHTML to inject HTML (with proper color) into the div
      return (
        <div
          key={index}
          dangerouslySetInnerHTML={{ __html: replacedSegment }}
          style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}
        />
      );
    });
  return processedText;
};

export const processProductText = (
  productData: {
    messages: string[];
    productDescription: string;
  },
  theme: Theme
) => {
  const messages = productData?.messages;
  const processedText = productData?.productDescription
    ?.split('\n\n')
    .map((segment, index) => {
      const replacedSegment = segment
        .replace(/\*?\{\{(\d)\}\}\*?/g, (_, number) => {
          const message =
            messages[parseInt(number) - 1] ||
            `<span style="color: #32A7E8;">${`{[${number}]}`}</span>`;
          return message;
        })
        .replace(/\*/g, '');

      return (
        <div
          key={index}
          dangerouslySetInnerHTML={{ __html: replacedSegment }}
          style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}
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

  const renderCarouseEmptyItem = () => (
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
        <img src={SHARED_SVGS.ArrowLeftIcon} />
        <span style={{ ...globalStyles.mL3 }}>Know More</span>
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
        <img src={SHARED_SVGS.ArrowLeftIcon} />
        <span style={{ ...globalStyles.mL3 }}>May Be Later</span>
      </div>
    </div>
  );

  const renderCarousItem = (product: {
    imgUrl: string;
    productDescription: string;
    messages: {
      id: string;
      value: string;
    }[];
  }) => {
    return (
      <div
        className="campaign-mobile-preview-msg-template"
        style={{ ...globalStyles.mR8, minWidth: 210, marginLeft: 0 }}
      >
        <div
          className="campaign-mobile-preview-img"
          style={{
            padding: campaignData.uploadFile ? '0px' : '',
            marginTop: 6,
            backgroundColor: 'transparent',
            border: 'none',
          }}
        >
          <img
            src={product?.imgUrl}
            alt="Uploaded"
            style={{
              width: '80%',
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
          <div>
            {processProductText(
              {
                messages: product?.messages?.map((x) => x?.value),
                productDescription: product?.productDescription ?? '',
              },
              theme
            )}
          </div>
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
          <img src={SHARED_SVGS.ArrowLeftIcon} />
          <span style={{ ...globalStyles.mL3 }}>Order Now</span>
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
          <img src={SHARED_SVGS.View} />
          <span style={{ ...globalStyles.mL3 }}>View Catalogue</span>
        </div>
      </div>
    );
  };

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
              <div>
                {processText(
                  {
                    messages: campaignData?.messages,
                    templateDescription:
                      campaignData?.templateDescription ?? '',
                  },
                  theme
                )}
              </div>
              <GetString
                text="📦 Limited stock, so hurry!"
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
                text={`🏠 ${workspace.spaceName}`}
                fontStyle="semibold"
              />
              <GetString
                text={
                  campaignData.campaignName
                    ? campaignData.campaignName
                    : 'Campaign name appears here'
                }
                fontStyle="semibold"
                fontSize="14px"
                style={{ ...globalStyles.mT2, ...globalStyles.mB3 }}
              />
              <div>
                {processText(
                  {
                    messages: campaignData?.messages,
                    templateDescription:
                      campaignData?.templateDescription ?? '',
                  },
                  theme
                )}
              </div>
              <GetString
                text="📦 Limited stock, so hurry!"
                fontStyle="semibold"
                style={{ ...globalStyles.mT12 }}
              />
            </div>

            <div className="campaign-mobile-preview-carousel-container">
              {campaignData?.productList &&
              campaignData?.productList?.length > 0 ? (
                campaignData?.productList?.map((product) =>
                  renderCarousItem(product)
                )
              ) : (
                <>
                  {renderCarouseEmptyItem()}
                  {renderCarouseEmptyItem()}
                </>
              )}
            </div>
          </div>
        )}
      </ChatMobileLayout>
    </div>
  );
};
