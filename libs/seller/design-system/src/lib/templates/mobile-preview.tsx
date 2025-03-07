import { ChatMobileLayout } from '../chat-mobile-layout/chat-mobile-layout';
import {
  CampaignMessage,
  getWorkspace,
  PublishStatus,
  useAppSelector,
  WhatsappTemplateData,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import _ from 'lodash';
import { fileData } from './hooks/useCreateCampaign';
import { SHARED_SVGS, Theme, ThemeContext, globalStyles } from '@zonofi/shared';
import './image-upload-modal-content.scss';

export interface CampaignDataProps {
  campaignName: string;
  campaignDescription: string;
  campaignType: string;
  productView: string;
  productsIds?: string[];
  assignedProductIds?: string[];
  assignedCustomerIds?: string[];
  assignedParsedCustomerIds?: string[];
  selectedCampaignId?: string;
  customersIds?: string[];
  draftCustomerIds?: string[];
  uri?: string;
  imageUri?: string;
  fileError?: boolean;
  uploadFile?: File | undefined;
  publishNow: boolean;
  status?: PublishStatus;
  messages?: { id: string; value: string; msgId: string; isActive: boolean }[];
  template?: WhatsappTemplateData;
  whatsAddEnabled?: boolean;
  AddId?: string;
  postId?: string;
  templateDescription?: string;
  scheduleEnable?: boolean;
  startDate?: any;
  endDate?: any;
  startTime?: any;
  endTime?: any;
  totalCustomers?: number;
  productList?: {
    imgUrl: string;
    messages: { id: string; value: string }[];
    productDescription: string;
  }[];
  dateError: string;
}

interface MobilePreviewProps {
  campaignData: CampaignDataProps;
  fileData?: fileData;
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
  theme: Theme,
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
              ? `<span style="color: #32A7E8;">${`{[${
                  messages[parseInt(number) - 1]
                }]}`}</span>`
              : heighlightText
              ? `<span style="color: #32A7E8; text-decoration:underline;">${
                  messages[parseInt(number) - 1]
                }</span>`
              : messages[parseInt(number) - 1]
            : `<span style="color: #32A7E8;">${`{[${number}]}`}</span>`;
          return message.replace(/\n/g, '<br>');
        })
        .replace(/\*/g, '')
        ?.replace(/\n/g, '<br>'); // Remove any remaining asterisks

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
  // const messages = productData?.messages;
  const messages = ['Product Name', '0'];
  const processedText = productData?.productDescription
    ?.split('\n\n')
    .map((segment, index) => {
      const replacedSegment = segment
        .replace(/\*?\{\{(\d)\}\}\*?/g, (_, number) => {
          const message =
            `<span style="color: #1F1F1F;font-weight:600">${`${
              messages[parseInt(number) - 1]
            }`}</span>` ||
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
          {/* <img
            src={product?.imgUrl}
            alt="Uploaded"
            style={{
              width: '80%',
              height: '100%',
              borderRadius: 16,
            }}
          /> */}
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
          {/* <div>
            {processProductText(
              {
                messages: product?.messages?.map((x) => x?.value),
                productDescription: product?.productDescription ?? '',
              },
              theme
            )}
          </div> */}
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
        ) : (
          <div>
            <div className="campaign-mobile-preview-carousel-name">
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
            </div>

            <div className="campaign-mobile-preview-carousel-container">
              {campaignData?.productList &&
              campaignData?.productList?.length > 0
                ? campaignData?.productList?.map((product) =>
                    renderCarousItem(product)
                  )
                : null}
            </div>
          </div>
        )}
      </ChatMobileLayout>
    </div>
  );
};
