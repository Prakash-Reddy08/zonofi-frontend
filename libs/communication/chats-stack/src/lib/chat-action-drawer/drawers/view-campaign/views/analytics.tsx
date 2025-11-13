import {
  CampaignDetails,
  CampaignMessage,
  Product,
  WhatsappTemplateData,
} from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import React, { useContext, useEffect, useState } from 'react';

import dayjs from 'dayjs';
import { CampaignDataProps } from '../create-campaigns-drawer/CreateCampaignsDrawer';
import _ from 'lodash';
import {
  CustomSvg,
  globalStyles,
  SHARED_PNGS,
  SHARED_SVGS,
  TexWithTruncate,
  ThemeContext,
} from '@zonofi/shared';
import {
  processProductText,
  processText,
} from '../../create-campaigns/mobile-preview';
import '../chat-action-view-campaign-drawer.scss';
import { getFileNameFromUrl, toMajorCurrency } from '@zonofi/common';

interface AnalyticsProps {
  data: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  productsData: Product[];
}

const campaignInitialState: CampaignDataProps = {
  customersIds: [],
  selectedCampaignId: '',
  draftCustomerIds: [],
  productsIds: [],
  assignedCustomerIds: [],
  assignedProductIds: [],
  assignedParsedCustomerIds: [],
  campaignName: '',
  campaignDescription: '',
  templateDescription: '',
  campaignType: 'ORDER',
  productView: 'LIST',
  uri: '',
  imageUri: '',
  uploadFile: undefined,
  fileError: false,
  isfooterIncludes: false,
  publishNow: false,
  whatsAddEnabled: false,
  scheduleEnable: false,
  messages: [],
  AddId: '',
  postId: '',
  buttons: [],
  headerDetails: {
    campaignHeaderFormat: '',
    headerText: '',
    dataUrl: '',
  },
  footerText: '',
  headerText: '',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  totalCustomers: 0,
  productList: [],
  dateError: '',
};

export const Analytics: React.FC<AnalyticsProps> = ({ data, productsData }) => {
  const [campaignData, setCampaignData] =
    useState<CampaignDataProps>(campaignInitialState);

  const funnel = data?.data?.campaignFunnel;
  console.log(funnel, 'funnel funnel funnel');
  useEffect(() => {
    if (data?.data) {
      const data_ = data.data;
      const campaign = data_?.template;
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY'
      );

      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL'
      );

      const headerBody = campaign?.components?.find(
        (x) => x?.type === 'HEADER'
      );

      const headerDetails = {
        campaignHeaderFormat: headerBody?.format ?? '',
        headerText: headerBody?.text ?? '',
        dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
      };
      const footerText =
        campaign?.components?.find((x) => x?.type === 'FOOTER')?.text ?? '';

      const isfooterIncludes =
        !_.isUndefined(footerText) && !_.isEmpty(footerText);

      const buttons =
        campaign?.components
          ?.find((x) => x?.type === 'BUTTONS')
          ?.buttons?.map((x) => x?.text) ?? [];

      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];
      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1]
        ) ?? '';

      const productList =
        carouselBody?.cards?.map((x) => {
          const imgUrl =
            x?.components?.find((y) => y?.type === 'HEADER')?.example
              ?.header_handle?.[0] ?? '';
          const carouselBody_ = x?.components?.find((y) => y?.type === 'BODY');
          const bodyTextValues = carouselBody_?.example?.body_text?.[0] ?? [];
          const productDescription =
            x?.components?.find((y) => y?.type === 'BODY')?.text ?? '';
          const carouselButtons =
            x?.components
              ?.find((y) => y?.type === 'BUTTONS')
              ?.buttons?.map((x) => x?.text) ?? [];

          return {
            imgUrl,
            productDescription: productDescription,
            carouselButtons,
            messages: bodyTextValues?.map((x, index) => ({
              id: `message${index}`,
              value: x,
            })),
          };
        }) ?? [];

      const messages = campaignBody?.example?.body_text?.[0]
        ? campaignBody?.example?.body_text?.[0]?.map((value, index) => ({
            id: Object.values(CampaignMessage)?.includes(
              value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
            )
              ? value?.replace('{{', '')?.replace('}}', '')
              : CampaignMessage.CUSTOM_MESSAGE,
            value: Object.values(CampaignMessage)?.includes(
              value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
            )
              ? value?.replace('{{', '')?.replace('}}', '')
              : value?.replace('{{', '')?.replace('}}', ''),
            msgId: Object.values(CampaignMessage)?.includes(
              value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
            )
              ? value?.replace('{{', '')?.replace('}}', '')
              : `customTemplate${index}`,
            isActive: false,
          }))
        : [];

      let dateError = '';
      const start = !_.isEmpty(data_?.startDate)
        ? dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss')
        : '';
      const end = !_.isEmpty(data_.endDate)
        ? dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss')
        : '';
      const now = dayjs(); // Current date and time
      if (
        (typeof start !== 'string' && start.isBefore(now)) ||
        (typeof end !== 'string' && end.isBefore(now))
      ) {
        dateError =
          'Both Start Date and End Date must be future than the current date and time';
      } else if (
        typeof start !== 'string' &&
        typeof end !== 'string' &&
        start.isAfter(end)
      ) {
        dateError = 'Start Date cannot be later than End Date';
      }
      const productView = campaign?.isCustomized
        ? 'CUSTOM'
        : campaign?.components?.some((x) => x?.type === 'CAROUSEL') ||
            campaign?.name?.includes('carousel')
          ? 'GALLERY'
          : 'LIST';

      const imgUrl =
        campaign?.components?.find((y) => y?.type === 'HEADER')?.example
          ?.header_handle?.[0] ?? '';

      setCampaignData({
        campaignName: data_?.campaignName ?? '',
        campaignDescription: campaignDescription ?? '',
        messages,
        campaignType: data_.type,
        productView: productView,
        templateDescription: campaignBody?.text ?? '',
        productsIds: [],
        customersIds: [],
        headerDetails,
        buttons,
        footerText,
        imageUri: data_.source,
        status: data_?.status,
        fileError: false,
        publishNow: false,
        AddId: data_?.adId,
        postId: data_?.postId,
        isfooterIncludes,
        whatsAddEnabled: !_.isEmpty(data_?.adId) && !_.isEmpty(data_?.postId),
        scheduleEnable:
          !_.isEmpty(data_.startDate) && !_.isEmpty(data_.endDate),
        productList,
        ...(!_.isEmpty(data_.startDate)
          ? { startDate: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
          : { startDate: '' }),
        ...(!_.isEmpty(data_.endDate)
          ? { endDate: dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss') }
          : { endDate: '' }),
        ...(!_.isEmpty(data_.startDate)
          ? { startTime: dayjs(data_.startDate, 'DD-MM-YYYY HH:mm:ss') }
          : { startTime: '' }),
        ...(!_.isEmpty(data_.endDate)
          ? { endTime: dayjs(data_.endDate, 'DD-MM-YYYY HH:mm:ss') }
          : { endTime: '' }),
        template: campaign,
        dateError,
      });
    }
  }, [data]);

  return (
    <div className="view-campaign-analytics-card-wrapper">
      <div className="view-campaign-analytics-container">
        {data?.data?.campaignFunnel?.orderedCount?.number &&
        data?.data?.campaignFunnel?.orderedCount?.number > 0 ? (
          <div className="view-campaign-analytics-strip">
            <img
              src={SHARED_SVGS.BulbIcon}
              alt=""
              style={{ ...globalStyles.mL4, ...globalStyles.mR4 }}
            />
            <GetString
              text={`${data?.data?.campaignFunnel?.orderedCount?.number} products ordered by this customer since the campaign started`}
              fontSize="12px"
            />
          </div>
        ) : null}

        <table className="view-campaign-analytics-table">
          <thead>
            <tr>
              <th className="primary-font-regular">Sent</th>
              <th className="primary-font-regular">Impressions</th>
              <th className="primary-font-regular">Engaged</th>
              <th className="primary-font-regular">Ordered</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                {!_.isUndefined(data?.data?.campaignFunnel?.MESSAGE_SENT) ||
                !_.isUndefined(
                  data?.data?.campaignFunnel?.MESSAGE_DELIVERED
                ) ? (
                  <CustomSvg
                    svg={SHARED_SVGS.RightIcon}
                    colors={{
                      fill: '#000',
                    }}
                    height={20}
                    width={20}
                  />
                ) : (
                  '-'
                )}
              </td>
              <td>
                {!_.isUndefined(data?.data?.campaignFunnel?.MESSAGE_SEEN) ? (
                  <CustomSvg
                    svg={SHARED_SVGS.RightIcon}
                    colors={{
                      fill: '#000',
                    }}
                    height={20}
                    width={20}
                  />
                ) : (
                  '-'
                )}
              </td>
              <td>
                {!_.isUndefined(data?.data?.campaignFunnel?.engagedCount) ||
                !_.isUndefined(data?.data?.campaignFunnel?.engaged) ? (
                  <CustomSvg
                    svg={SHARED_SVGS.RightIcon}
                    colors={{
                      fill: '#000',
                    }}
                    height={20}
                    width={20}
                  />
                ) : (
                  '-'
                )}
              </td>
              <td>
                {!_.isUndefined(data?.data?.campaignFunnel?.orderedCount) ? (
                  <CustomSvg
                    svg={SHARED_SVGS.RightIcon}
                    colors={{
                      fill: '#000',
                    }}
                    height={20}
                    width={20}
                  />
                ) : (
                  '-'
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        className="view-campaign-analytics-mobile-preview"
        style={{ backgroundImage: `url(${SHARED_PNGS.WhatsAppGrid})` }}
      >
        <div className="view-campaign-analytics-mobile-preview-header">
          <div className="view-campaign-analytics-mobile-preview-header-title primary-font-semibold">
            Template Preview
          </div>
          <div
            className="view-campaign-analytics-mobile-preview-header-chip primary-font-regular"
            style={{
              backgroundColor: data?.data?.productView
                ? data?.data?.productView === 'LIST'
                  ? '#8C3CFF'
                  : data?.data?.productView === 'CUSTOM'
                    ? '#d9d9d9'
                    : '#D99100'
                : '-',
              color: data?.data?.productView
                ? data?.data?.productView === 'LIST'
                  ? '#fff'
                  : data?.data?.productView === 'CUSTOM'
                    ? '#000'
                    : '#fff'
                : '#fff',
            }}
          >
            {data?.data?.productView
              ? data?.data?.productView === 'LIST'
                ? 'One Frame'
                : data?.data?.productView === 'CUSTOM'
                  ? 'Custom'
                  : 'Carousel'
              : '-'}
          </div>
        </div>
        <MobilePreview
          campaignData={campaignData}
          productsData={productsData}
        />
      </div>
    </div>
  );
};

const MobilePreview = ({
  campaignData,
  productsData,
}: {
  campaignData: CampaignDataProps;
  productsData: Product[];
}) => {
  const { theme } = useContext(ThemeContext);
  const renderCarousItem = (
    item: Product,
    templateProduct: {
      imgUrl: string;
      productDescription: string;
      carouselButtons: string[];
      messages: {
        id: string;
        value: string;
      }[];
    }
  ) => {
    const product = item.productVariants?.[0];
    return (
      <div
        className="view-campaign-mobile-preview-msg-template"
        style={{
          ...globalStyles.mR8,
          minWidth: 210,
          marginLeft: 0,
          width: '100%',
        }}
      >
        <div
          className="campaign-analytics-mobile-preview-img"
          style={{
            padding: '0px',
            marginTop: 6,
            backgroundColor: 'transparent',
            border: 'none',
            ...(product?.assets?.[0]?.redirectUrl ? { height: '140px' } : {}),
          }}
        >
          {product?.assets?.[0]?.redirectUrl ? (
            <img
              src={product?.assets?.[0]?.redirectUrl}
              alt="Uploaded"
              style={{
                width: '100%',
                height: '100%',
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
          {/* <img src={SHARED_SVGS.Loader} style={{ width: '100%' }} /> */}
          <div>
            {processProductText(
              {
                messages: [
                  product?.name,
                  toMajorCurrency(product?.price)?.toString(),
                ],
                productDescription: templateProduct?.productDescription ?? '',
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
          <span style={{ ...globalStyles.mL3 }}>
            {' '}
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
            {' '}
            {templateProduct?.carouselButtons?.[1]
              ? templateProduct?.carouselButtons?.[1]
              : 'View Catalogue'}
          </span>
        </div>
      </div>
    );
  };

  return campaignData.productView === 'LIST' ? (
    <div className="view-campaign-mobile-preview-msg-template">
      <div
        className="campaign-mobile-preview-img"
        style={{ padding: campaignData.uploadFile ? '0px' : '' }}
      >
        {campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
          <img
            src={campaignData.imageUri}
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

      <div style={{ ...globalStyles.mL12, ...globalStyles.mR12 }}>
        <div>
          {processText(
            {
              messages: campaignData?.messages,
              templateDescription: campaignData?.templateDescription ?? '',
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
  ) : campaignData.productView === 'CUSTOM' ? (
    <div className="view-campaign-mobile-preview-msg-template">
      {campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE' ? (
        campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            <img
              src={campaignData.imageUri}
              alt="Uploaded"
              style={{
                width: '100%',
                borderRadius: 16,
              }}
            />
          </div>
        ) : (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            <img
              src={SHARED_SVGS.Image}
              alt="Uploaded"
              style={{
                width: '100%',
                borderRadius: 16,
              }}
            />
          </div>
        )
      ) : null}

      {campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO' ? (
        campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
          >
            <video
              controls
              src={campaignData.imageUri}
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        ) : (
          <div
            className="campaign-mobile-preview-img"
            style={{ padding: campaignData.uploadFile ? '0px' : '' }}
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

      {campaignData.headerDetails?.campaignHeaderFormat === 'DOCUMENT' ? (
        campaignData.imageUri && !_.isEmpty(campaignData.imageUri) ? (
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
                  title={getFileNameFromUrl(campaignData?.imageUri ?? '')}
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
              templateDescription: campaignData?.templateDescription ?? '',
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
    <div
      className="view-campaign-mobile-preview-msg-template"
      style={{ backgroundColor: 'transparent', width: '100%' }}
    >
      <div
        className="campaign-mobile-preview-carousel-name"
        style={{ width: '56%', alignSelf: 'center', ...globalStyles.mR0 }}
      >
        <div>
          {processText(
            {
              messages: campaignData?.messages,
              templateDescription: campaignData?.templateDescription ?? '',
            },
            theme,
            true
          )}
        </div>
      </div>

      <div
        className="campaign-mobile-preview-carousel-container"
        style={{ marginLeft: '20%', width: '80%' }}
      >
        {productsData
          ?.slice(0, campaignData?.productList?.length)
          ?.map((product, index) => {
            return campaignData?.productList
              ? renderCarousItem(product, campaignData?.productList?.[index])
              : null;
          })}
      </div>
    </div>
  );
};
