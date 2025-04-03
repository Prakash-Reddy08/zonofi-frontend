import {
  CampaignDetails,
  CampaignMessage,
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
  ThemeContext,
} from '@zonofi/shared';
import { processText } from '../../create-campaigns/mobile-preview';
import '../chat-action-view-campaign-drawer.scss';

interface AnalyticsProps {
  data: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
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
  publishNow: false,
  whatsAddEnabled: false,
  scheduleEnable: false,
  messages: [],
  AddId: '',
  postId: '',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  totalCustomers: 0,
  productList: [],
  dateError: '',
};

export const Analytics: React.FC<AnalyticsProps> = ({ data }) => {
  const [campaignData, setCampaignData] =
    useState<CampaignDataProps>(campaignInitialState);

  const funnel = data?.data?.campaignFunnel;
  console.log(funnel, 'funnel funnel funnel');
  useEffect(() => {
    if (data?.data) {
      const data_ = data.data;
      const campaign = JSON.parse(data_?.template) as WhatsappTemplateData;
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY'
      );

      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL'
      );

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

          return {
            imgUrl,
            productDescription: productDescription,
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
                : '',
              msgId: Object.values(CampaignMessage)?.includes(
                value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
              )
                ? value?.replace('{{', '')?.replace('}}', '')
                :`customTemplate${index}`,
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

      setCampaignData({
        campaignName: data_?.campaignName ?? '',
        campaignDescription: campaignDescription ?? '',
        messages,
        campaignType: data_.type,
        productView: data_.productView,
        templateDescription: campaignBody?.text ?? '',
        productsIds: [],
        customersIds: [],
        imageUri: data_?.source,
        status: data_?.status,
        fileError: false,
        publishNow: false,
        AddId: data_?.adId,
        postId: data_?.postId,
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
          <div className="view-campaign-analytics-mobile-preview-header-chip primary-font-regular">
            One Frame
          </div>
        </div>
        <MobilePreview campaignData={campaignData} />
      </div>
    </div>
  );
};

const MobilePreview = ({
  campaignData,
}: {
  campaignData: CampaignDataProps;
}) => {
  const { theme } = useContext(ThemeContext);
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
        className="view-campaign-mobile-preview-msg-template"
        style={{ ...globalStyles.mR8, minWidth: 210, marginLeft: 0 }}
      >
        <div
          className="campaign-analytics-mobile-preview-img"
          style={{
            padding: '0px',
            marginTop: 6,
            backgroundColor: 'transparent',
            border: 'none',
          }}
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
    <div className="campaign-mobile-preview-msg-carousel-template">
      <div className="campaign-mobile-preview-carousel-name">
        <div>
          {processText(
            {
              messages: campaignData?.messages,
              templateDescription: campaignData?.templateDescription ?? '',
            },
            theme
          )}
        </div>
      </div>

      <div className="campaign-mobile-preview-carousel-container">
        {campaignData?.productList && campaignData?.productList?.length > 0
          ? campaignData?.productList?.map((product) =>
              renderCarousItem(product)
            )
          : null}
      </div>
    </div>
  );
};
