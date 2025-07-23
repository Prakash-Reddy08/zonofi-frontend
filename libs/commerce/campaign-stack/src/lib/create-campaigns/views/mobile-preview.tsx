import {
  CampaignMessage,
  getWorkspace,
  useAppSelector,
  CampaignDataProps,
  Product,
} from '@zonofi/seller-rtk-store';
import { DualButton, GetString } from '@zonofi/zo-components';
import React, { useContext } from 'react';

import _ from 'lodash';
import { fileData } from '../hooks/useCreateCampaign';
import {
  SHARED_PNGS,
  SHARED_SVGS,
  TexWithTruncate,
  Theme,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import './image-upload-modal-content.scss';
import { getFileNameFromUrl, titleTruncate } from '@zonofi/common';
import { ChatMobileLayout } from '@zonofi/seller-design-system';

interface MobilePreviewProps {
  campaignData: CampaignDataProps;
  fileData?: fileData;
  error: string;
  fileUploaded: boolean;
  openUploadModal: boolean;
  uploadedFileDetails?: File;
  selectedTrialImage?: string;
  isTrialCampaign?: boolean;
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
        ?.replace(/\n/g, '<br>'); // Remove any remaining asterisks

      // Use dangerouslySetInnerHTML to inject HTML (with proper color) into the div
      return (
        <div
          key={index}
          dangerouslySetInnerHTML={{ __html: replacedSegment }}
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font14,
            lineHeight: '24px',
            wordBreak: 'break-word',
          }}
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
            `<span style="color: #1F1F1F;font-weight:600">${`${
              messages[parseInt(number) - 1]
            }`}</span><br/>` ||
            `<span style="color: #32A7E8;">${`{[${number}]}`}</span>`;
          return message;
        })
        .replace(/\*/g, '');

      return (
        <div
          key={index}
          dangerouslySetInnerHTML={{ __html: replacedSegment }}
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font14,
            lineHeight: '24px',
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
  uploadedFileDetails,
  selectedTrialImage,
  isTrialCampaign,
  trialCampaignAction,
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

  const renderCarousItem = (
    templateProduct: {
      imgUrl: string;
      productDescription: string;
      carouselButtons: string[];
      messages: {
        id: string;
        value: string;
      }[];
    },
    item?: Product
  ) => {
    const product = item?.productVariants?.[0];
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
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          {product?.assets?.[0]?.redirectUrl ? (
            <img
              src={product?.assets?.[0]?.redirectUrl}
              alt="Uploaded"
              style={{
                width: '100%',
                borderRadius: 16,
              }}
            />
          ) : (
            <img
              src={SHARED_SVGS.DefaultProduct}
              alt="Uploaded"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 16,
              }}
            />
          )}
        </div>

        <div
          style={{
            ...globalStyles.mL8,
            ...globalStyles.mR8,
            ...globalStyles.mT4,
          }}
        >
          {_.isUndefined(product) ? (
            <img src={SHARED_SVGS.Loader} style={{ width: '100%' }} />
          ) : (
            <div>
              {processProductText(
                {
                  messages: [
                    titleTruncate(product?.name, 28),
                    product?.price?.toString(),
                  ],
                  productDescription: templateProduct?.productDescription ?? '',
                },
                theme
              )}
            </div>
          )}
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
          <span style={{ ...globalStyles.mL3 }}>
            {templateProduct?.carouselButtons?.[0]
              ? templateProduct?.carouselButtons?.[0]
              : 'Order Now'}
          </span>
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
          <span style={{ ...globalStyles.mL3 }}>
            {templateProduct?.carouselButtons?.[1]
              ? templateProduct?.carouselButtons?.[1]
              : 'View Catalogue'}
          </span>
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
        <div>
          {campaignData.productView === 'LIST' ? (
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
                !_.isEmpty(selectedTrialImage) ||
                (campaignData.imageUri && !_.isEmpty(campaignData.imageUri)) ? (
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
                      templateDescription:
                        campaignData?.templateDescription ?? '',
                    },
                    theme,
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
                    className="campaign-mobile-preview-bottom-button"
                    style={{
                      ...theme.fontConfig.semiBold,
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
          ) : campaignData.productView === 'CUSTOM' ? (
            <div className="campaign-mobile-preview-msg-template">
              {campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE' ? (
                (fileData?.uri &&
                  fileUploaded &&
                  !openUploadModal &&
                  _.isEmpty(error)) ||
                (campaignData.imageUri && !_.isEmpty(campaignData.imageUri)) ? (
                  <div
                    className="campaign-mobile-preview-img"
                    style={{ padding: campaignData.uploadFile ? '0px' : '' }}
                  >
                    <img
                      src={
                        fileData?.uri ? fileData?.uri : campaignData.imageUri
                      }
                      alt="Uploaded"
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 8,
                      }}
                    />
                  </div>
                ) : (
                  <div
                    className="campaign-mobile-preview-img"
                    style={{
                      padding: campaignData.uploadFile ? '0px' : '',
                      height: 130,
                    }}
                  >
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
                  </div>
                )
              ) : null}

              {campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO' ? (
                (fileData?.uri &&
                  fileUploaded &&
                  !openUploadModal &&
                  _.isEmpty(error)) ||
                (campaignData.imageUri && !_.isEmpty(campaignData.imageUri)) ? (
                  <div
                    className="campaign-mobile-preview-img"
                    style={{
                      padding: campaignData.uploadFile ? '0px' : '',
                      height: 130,
                    }}
                  >
                    <video
                      controls
                      src={
                        fileData?.uri ? fileData?.uri : campaignData.imageUri
                      }
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 12,
                      }}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : (
                  <div
                    className="campaign-mobile-preview-img"
                    style={{
                      padding: campaignData.uploadFile ? '0px' : '',
                      height: 130,
                    }}
                  >
                    <img
                      src={SHARED_PNGS.CampaignDefaultTemplateVideoDefault}
                      alt="Uploaded"
                      style={{
                        width: 55,
                        height: 55,
                      }}
                    />
                  </div>
                )
              ) : null}

              {campaignData.headerDetails?.campaignHeaderFormat ===
              'DOCUMENT' ? (
                (fileData?.uri &&
                  fileUploaded &&
                  !openUploadModal &&
                  _.isEmpty(error)) ||
                (campaignData.imageUri && !_.isEmpty(campaignData.imageUri)) ? (
                  <div className="campaign-document-mobile-preview-box">
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                      }}
                    >
                      <img
                        src={SHARED_SVGS?.DocumentIcon}
                        alt=""
                        className="campaign-document-preview-box-icon"
                      />

                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexColumn,
                          marginLeft: 10,
                        }}
                      >
                        <TexWithTruncate
                          title={
                            uploadedFileDetails?.name ??
                            getFileNameFromUrl(campaignData?.imageUri ?? '')
                          }
                          truncateValue={26}
                          fontStyle="semibold"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="campaign-mobile-preview-img"
                    style={{
                      padding: campaignData.uploadFile ? '0px' : '',
                      height: 110,
                    }}
                  >
                    <img
                      src={SHARED_SVGS.FileUpload}
                      alt="Uploaded"
                      className="campaign-document-preview-box-icon"
                    />
                  </div>
                )
              ) : null}

              {campaignData.headerDetails?.campaignHeaderFormat === 'TEXT' ? (
                <GetString
                  text={
                    !_.isEmpty(campaignData.headerDetails?.headerText)
                      ? campaignData.headerDetails?.headerText
                      : '{[header]}'
                  }
                  fontSize="14px"
                  style={{ ...globalStyles.p12, ...globalStyles.pB0 }}
                  fontColor={
                    !_.isEmpty(campaignData.headerDetails?.headerText)
                      ? '#000'
                      : '#32A7E8'
                  }
                />
              ) : null}

              <div style={{ ...globalStyles.mL16, ...globalStyles.mR16 }}>
                <div>
                  {processText(
                    {
                      messages: campaignData?.messages,
                      templateDescription:
                        campaignData?.templateDescription ?? '',
                    },
                    theme,
                    true
                  )}
                </div>
              </div>
              {campaignData?.isfooterIncludes ? (
                <GetString
                  text={
                    !_.isUndefined(campaignData.footerText) &&
                    !_.isEmpty(campaignData.footerText)
                      ? campaignData.footerText
                      : '{[footer}'
                  }
                  fontSize="14px"
                  fontColor={
                    !_.isUndefined(campaignData.footerText) &&
                    !_.isEmpty(campaignData.footerText)
                      ? '#000'
                      : '#32A7E8'
                  }
                  style={{ ...globalStyles.p12, ...globalStyles.pT0 }}
                />
              ) : null}

              {campaignData.buttons?.map((buttonText, index) => (
                <>
                  <div
                    className="campaign-mobile-preview-hr-line"
                    style={globalStyles.mT6}
                  />
                  <div
                    className="campaign-mobile-preview-bottom-button"
                    style={{
                      ...theme.fontConfig.semiBold,
                      ...globalStyles.font14,
                      ...(campaignData.buttons?.length === index + 1
                        ? globalStyles.mB12
                        : {}),
                    }}
                  >
                    <img src={SHARED_SVGS.ArrowLeftIcon} />
                    <span style={{ ...globalStyles.mL3 }}>{buttonText}</span>
                  </div>
                </>
              ))}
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
                    theme,
                    true
                  )}
                </div>
              </div>

              <div className="campaign-mobile-preview-carousel-container">
                {campaignData?.productsData &&
                campaignData?.productsData?.length > 0
                  ? campaignData?.productsData
                      ?.slice(0, campaignData?.productList?.length)
                      ?.map((product, index) => {
                        return campaignData?.productList
                          ? renderCarousItem(
                              campaignData?.productList?.[index],
                              product
                            )
                          : null;
                      })
                  : campaignData?.productList &&
                    campaignData?.productList?.length > 0
                  ? campaignData?.productList?.map((product) =>
                      renderCarousItem(product)
                    )
                  : null}
              </div>
            </div>
          )}
        </div>
      </ChatMobileLayout>
      {isTrialCampaign && (
        <DualButton
          primary={{
            text: 'Publish Campaign to my Customers',
            onClick: () => {
              trialCampaignAction && trialCampaignAction();
            },
            showTick: true,
            disabled: _.isEmpty(selectedTrialImage),
            backgroundColor: _.isEmpty(selectedTrialImage) ? '#999' : '#32A7E8',
            borderRadius: '4px',
            font: 'semibold',
            width: '300px',
            styles: {
              marginTop: '12px',
            },
          }}
          customClassName="tour-campaign-save-button"
        />
      )}
    </div>
  );
};
