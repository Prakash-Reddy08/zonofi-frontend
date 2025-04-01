import {
  CampaignDetails,
  CampaignMessage,
  WhatsappTemplateData,
} from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import React, { useContext, useEffect, useState } from 'react';
import {
  CampaignMobilePreview,
  processText,
} from '../../create-campaigns-drawer/views';
import dayjs from 'dayjs';
import { CampaignDataProps } from '../../create-campaigns-drawer/CreateCampaignsDrawer';
import _ from 'lodash';
import {
  globalStyles,
  SHARED_PNGS,
  SHARED_SVGS,
  TexWithTruncate,
  ThemeContext,
} from '@zonofi/shared';
import { CampaignFunnel } from './campaign-funnel';

interface AnalyticsProps {
  data: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  setSelectedTab?: React.Dispatch<React.SetStateAction<string>>;
  setSelectedStatusFilter?: React.Dispatch<React.SetStateAction<string>>;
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
export const Analytics: React.FC<AnalyticsProps> = ({
  data,
  setSelectedTab,
  setSelectedStatusFilter,
}) => {
  const [campaignData, setCampaignData] =
    useState<CampaignDataProps>(campaignInitialState);
  const ProgressBar: React.FC<{ percentage: string; bgColor: string }> = ({
    percentage,
    bgColor,
  }) => {
    return (
      <div className="campaign-analytics-card-progress-wrapper">
        <div
          className="campaign-analytics-card-progress-wrapper-progress"
          style={{
            width: `${Math.min(parseFloat(percentage), 100)}%`,
            backgroundColor: bgColor,
          }}
        >
          <GetString text={percentage + '%'} />
        </div>
      </div>
    );
  };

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
              ? value
              : CampaignMessage.CUSTOM_MESSAGE,
            value: value?.replace('{{', '')?.replace('}}', ''),
            msgId: `message${index + 1}`,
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
    <div className="campaign-analytics-card-wrapper">
      <div className="campaign-analytics-card">
        <div className="campaign-analytics-card-header">
          <GetString text={'Campaign Funnel'} fontStyle="semibold" />
          <GetString text={`${data?.data?.customerCount} Total Customers`} />
        </div>
        <CampaignFunnel
          data={[
            {
              name: 'Sent',
              value:
                funnel?.MESSAGE_SENT?.number ??
                funnel?.MESSAGE_DELIVERED?.number ??
                0,
            },
            { name: 'Impressions', value: funnel?.MESSAGE_SEEN?.number ?? 0 },
            { name: 'Engaged', value: funnel?.engaged?.number ?? 0 },
            { name: 'Ordered', value: funnel?.orderedCount?.number ?? 0 },
            { name: 'Error', value: funnel?.error?.number ?? 0 },
          ]}
          navigateToCampaignCustomers={(status: string) => {
            setSelectedTab && setSelectedTab('Customers');
            setSelectedStatusFilter && setSelectedStatusFilter(status);
          }}
          isDataLoading={data?.isLoading}
        />
        {/* <div
          className="campaign-analytics-card-content"
          style={{ whiteSpace: 'nowrap' }}
        >
          <div className="campaign-analytics-card-section">
            <GetString
              text="Total Sents"
              fontColor="#595959"
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
            <GetString
              text="Total Impressions"
              fontColor="#595959"
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
            <GetString
              text="Total Customers Engaged"
              fontColor="#595959"
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
            <GetString
              text="Total Customers Ordered"
              fontColor="#595959"
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
          </div>
          <div
            className="campaign-analytics-card-section"
            style={{ alignItems: 'center', flex: 1 }}
          >
            {ProgressBar({
              percentage: `${
                funnel?.sentCount?.percentage?.toFixed(2) ??
                funnel?.MESSAGE_SENT?.percentage?.toFixed(2) ??
                0
              }`,
              bgColor: '#F4ECFF',
            })}
            {ProgressBar({
              percentage: `${
                funnel?.MESSAGE_SEEN?.percentage?.toFixed(2) ?? 0
              }`,
              bgColor: '#E3D0FF',
            })}
            {ProgressBar({
              percentage: `${funnel?.engaged?.percentage?.toFixed(2) ?? 0}`,
              bgColor: '#CEABFF',
            })}
            {ProgressBar({
              percentage: `${
                funnel?.orderedCount?.percentage?.toFixed(2) ?? 0
              }`,
              bgColor: '#B784FF',
            })}
          </div>
          <div
            className="campaign-analytics-card-section"
            style={{ whiteSpace: 'nowrap' }}
          >
            <GetString
              text={`${
                funnel?.MESSAGE_SENT?.number ??
                funnel?.MESSAGE_DELIVERED?.number ??
                0
              }`}
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
            <GetString
              text={`${funnel?.MESSAGE_SEEN?.number ?? 0}`}
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
            <GetString
              text={`${funnel?.engaged?.number ?? 0}`}
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
            <GetString
              text={`${funnel?.orderedCount?.number ?? 0}`}
              style={{
                padding: '4px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
              }}
            />
          </div>
        </div> */}
      </div>
      {/* <div className="campaign-analytics-card">
        <div className="campaign-analytics-card-header">
          <GetString
            text={'Return on Investments (ROI)'}
            fontStyle="semibold"
          />
        </div>
        <div
          className="campaign-analytics-card-content"
          style={{ paddingRight: '16px', gap: '44px' }}
        >
          <img src={SHARED_SVGS.RoiIcon} />
          <div className="campaign-analytics-roi-content">
            <div className="campaign-analytics-roi-content-box">
              <GetString
                text="Campaign Budget"
                fontColor="#8C8C8C"
                fontSize="12px"
                fontStyle="semibold"
              />

              <GetString
                icon={SHARED_SVGS.ZoCoinIcon}
                text={
                  data?.data?.returnOnInvestments?.campaignBudget
                    ? getFormattedAmount(
                        data?.data?.returnOnInvestments?.campaignBudget
                      )
                    : '-'
                }
              />
            </div>
            <div
              className="campaign-analytics-roi-content-box"
              style={{ backgroundColor: '#EAF8F2' }}
            >
              <GetString
                text="Total Returns"
                fontColor="#8C8C8C"
                fontSize="12px"
                fontStyle="semibold"
              />
              <GetString
                text={getFormattedAmount(
                  data?.data?.returnOnInvestments?.totalReturn
                )}
                fontStyle="semibold"
              />
            </div>
          </div>
        </div>
      </div> */}
      <div className="analytics-mobile-preview">
        <div className="analytics-mobile-preview-header">
          <div className="analytics-mobile-preview-header-title primary-font-semibold">
            Template Preview
          </div>
          <div
            className="analytics-mobile-preview-header-chip primary-font-regular"
            style={{
              backgroundColor: data?.data?.productView
                ? data?.data?.productView === 'LIST'
                  ? '#8C3CFF'
                  : data?.data?.productView === 'CUSTOM'
                  ? '#0067FF'
                  : '#D99100'
                : '-',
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
        className="campaign-mobile-preview-msg-template"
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
    <div className="campaign-mobile-preview-msg-template">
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

      <div style={{ ...globalStyles.mL16, ...globalStyles.mR16 }}>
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
  ) : campaignData.productView === 'CUSTOM' ? (
    <div className="campaign-mobile-preview-msg-template">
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
                height: '100%',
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
                height: '100%',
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
                src={SHARED_SVGS?.DocIcon}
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
                  title={'document'}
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
            theme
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
